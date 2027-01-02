"""Optional Bambu Lab Developer Mode (LAN-only MQTT) filament sync helper."""
from __future__ import annotations

import json
import logging
import re
import ssl
import threading
from typing import TYPE_CHECKING, Any

import paho.mqtt.client as mqtt

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)

HEX_6_OR_8_RE = re.compile(r"^#?([0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$")

# Material -> (Bambu tray_type, Bambu tray_info_idx, default_min_temp, default_max_temp)
MATERIAL_PROFILES: dict[str, tuple[str, str, int, int]] = {
    "PLA": ("PLA", "GFL99", 190, 230),
    "PLA+": ("PLA", "GFL99", 190, 230),
    "PLA-CF": ("PLA-CF", "GFL98", 210, 240),
    "MATTE PLA": ("PLA", "GFL99", 190, 230),
    "SILK PLA": ("PLA", "GFL99", 190, 230),
    "PETG": ("PETG", "GFG99", 220, 270),
    "PETG-CF": ("PETG-CF", "GFG98", 240, 270),
    "TPU": ("TPU", "GFU99", 200, 240),
    "ABS": ("ABS", "GFB99", 240, 280),
    "ASA": ("ASA", "GFB98", 240, 280),
    "PA": ("PA", "GFN99", 260, 290),
    "PA-CF": ("PA-CF", "GFN98", 260, 300),
    "PAHT-CF": ("PAHT-CF", "GFN98", 260, 300),
    "PC": ("PC", "GFC99", 260, 290),
    "PVA": ("PVA", "GFS99", 200, 230),
}


def normalize_rgba_hex(color_hex: str) -> str:
    """Normalize a 6- or 8-char hex color to 8-char uppercase RRGGBBAA without '#'."""
    match = HEX_6_OR_8_RE.match((color_hex or "").strip())
    if not match:
        raise ValueError(f"Invalid hex color: {color_hex!r}")
    raw = match.group(1).upper()
    return raw if len(raw) == 8 else f"{raw}FF"


def resolve_material_profile(material: str) -> tuple[str, str, int, int]:
    """Map a Spoolman material string to Bambu (tray_type, tray_info_idx, tmin, tmax)."""
    norm = (material or "PLA").strip().upper()
    if norm in MATERIAL_PROFILES:
        return MATERIAL_PROFILES[norm]
    for key, profile in MATERIAL_PROFILES.items():
        if key in norm:
            return profile
    return MATERIAL_PROFILES["PLA"]


def build_ams_filament_setting_payload(
    *,
    ams_unit: int,
    slot_num: int,
    material: str,
    color_hex: str,
    nozzle_temp: int | None = None,
    nozzle_temp_min: int | None = None,
    nozzle_temp_max: int | None = None,
    sequence_id: str = "1",
) -> dict[str, Any]:
    """Build a Bambu Lab print.ams_filament_setting MQTT request payload."""
    tray_type, tray_info_idx, def_min, def_max = resolve_material_profile(material)
    rgba = normalize_rgba_hex(color_hex or "808080FF")

    if nozzle_temp_min is not None and nozzle_temp_max is not None:
        tmin, tmax = int(nozzle_temp_min), int(nozzle_temp_max)
    elif nozzle_temp and int(nozzle_temp) > 0:
        t = int(nozzle_temp)
        tmin = max(150, t - 15)
        tmax = min(350, t + 15)
    else:
        tmin, tmax = def_min, def_max

    if tmin < 150 or tmax > 350 or tmin > tmax:
        raise ValueError(f"Invalid nozzle temperature range: {tmin}..{tmax}")

    if ams_unit <= 0 or slot_num <= 0:
        raise ValueError(f"Invalid AMS unit/slot: {ams_unit}/{slot_num}")

    return {
        "print": {
            "sequence_id": str(sequence_id),
            "command": "ams_filament_setting",
            "ams_id": ams_unit - 1,
            "tray_id": slot_num - 1,
            "tray_info_idx": tray_info_idx,
            "tray_color": rgba,
            "nozzle_temp_min": tmin,
            "nozzle_temp_max": tmax,
            "tray_type": tray_type,
        }
    }


def check_printer_safety(
    hass: HomeAssistant,
    printer_cfg: dict[str, Any],
    ams_unit: int,
    slot_num: int,
) -> tuple[bool, str]:
    """Verify printer is idle, AMS is not drying, and target slot has no RFID tag when guarded."""
    px = str(printer_cfg.get("prefix") or "").strip()
    if not px:
        return False, "Missing printer prefix"

    status_eid = printer_cfg.get("printStatusEntity")
    candidates = [status_eid] if status_eid else [f"sensor.{px}_printstatus", f"sensor.{px}_print_status"]
    for eid in candidates:
        st = hass.states.get(eid) if eid else None
        if st and str(st.state).strip().lower() == "running":
            return False, "Printer is currently RUNNING"

    ams_px = str((printer_cfg.get("amsPrefixes") or {}).get(str(ams_unit)) or "").strip()
    ams_status_candidates = []
    if ams_px:
        ams_status_candidates.append(f"sensor.{ams_px}_status")
    ams_status_candidates.append(f"sensor.{px}_ams_{ams_unit}_status")
    for eid in ams_status_candidates:
        st = hass.states.get(eid)
        if st and str(st.state).strip().lower() == "drying":
            return False, f"AMS {ams_unit} is currently DRYING"

    if printer_cfg.get("devmode_skip_rfid", True):
        tkey = f"{ams_unit}_{slot_num}"
        tray_eid = (printer_cfg.get("amsTrayEntities") or {}).get(tkey) or f"sensor.{px}_ams_{ams_unit}_tray_{slot_num}"
        tray_st = hass.states.get(tray_eid)
        if tray_st:
            tag_uid = str(tray_st.attributes.get("tag_uid") or "").strip()
            if tag_uid and tag_uid != "0000000000000000" and tag_uid != "<REDACTED>":
                return False, f"Slot {slot_num} contains an official Bambu RFID spool (tag_uid={tag_uid})"

    return True, ""


def _send_mqtt_command_sync(
    host: str,
    port: int,
    access_code: str,
    serial: str,
    payload: dict[str, Any],
    timeout_s: float = 5.0,
) -> dict[str, Any]:
    """Connect over LAN TLS MQTT, send ams_filament_setting, and await ack."""
    ack_event = threading.Event()
    ack_result: dict[str, Any] = {}
    connect_err: list[str] = []

    req_topic = f"device/{serial}/request"
    rep_topic = f"device/{serial}/report"
    seq = str(payload["print"]["sequence_id"])

    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=f"bambuspool-devmode-{serial[:8]}")
    client.username_pw_set("bblp", access_code)
    client.tls_set(cert_reqs=ssl.CERT_NONE)
    client.tls_insecure_set(True)

    def _on_connect(cl: Any, _ud: Any, _fl: Any, rc: Any, _props: Any = None) -> None:
        if getattr(rc, "value", rc) != 0:
            connect_err.append(f"MQTT connect failed (rc={rc})")
            ack_event.set()
            return
        cl.subscribe(rep_topic)
        cl.publish(req_topic, json.dumps(payload), qos=0)

    def _on_message(_cl: Any, _ud: Any, msg: Any) -> None:
        try:
            data = json.loads(msg.payload.decode("utf-8"))
        except Exception:
            return
        prn = data.get("print") or {}
        if prn.get("command") == "ams_filament_setting" and str(prn.get("sequence_id", "")) == seq:
            ack_result.update(prn)
            ack_event.set()

    client.on_connect = _on_connect
    client.on_message = _on_message
    try:
        client.connect(host, int(port), keepalive=15)
        client.loop_start()
        ack_event.wait(timeout=timeout_s)
    except Exception as err:
        return {"ok": False, "error": str(err)}
    finally:
        try:
            client.loop_stop()
            client.disconnect()
        except Exception:
            pass

    if connect_err:
        return {"ok": False, "error": connect_err[0]}
    if not ack_result:
        return {"ok": False, "error": "Timed out waiting for printer MQTT acknowledgment"}
    if ack_result.get("result") == "success":
        return {"ok": True, "payload": payload["print"], "ack": ack_result}
    return {"ok": False, "error": ack_result.get("reason") or "Printer rejected ams_filament_setting"}


async def async_sync_spool_to_printer(
    hass: HomeAssistant,
    printer_cfg: dict[str, Any],
    serial: str,
    ams_unit: int,
    slot_num: int,
    material: str,
    color_hex: str,
    nozzle_temp: int | None = None,
    nozzle_temp_min: int | None = None,
    nozzle_temp_max: int | None = None,
) -> dict[str, Any]:
    """Validate safety guards and send ams_filament_setting over LAN Developer Mode MQTT."""
    if not printer_cfg.get("devmode_enabled"):
        return {"ok": False, "error": "Developer Mode is not enabled for this printer"}

    host = str(printer_cfg.get("devmode_host") or "").strip()
    port = int(printer_cfg.get("devmode_port") or 8883)
    access_code = str(printer_cfg.get("devmode_access_code") or "").strip()
    if not host or not access_code or not serial:
        return {"ok": False, "error": "Missing Developer Mode host, access_code, or serial"}

    safe, reason = check_printer_safety(hass, printer_cfg, ams_unit, slot_num)
    if not safe:
        return {"ok": False, "error": reason}

    try:
        payload = build_ams_filament_setting_payload(
            ams_unit=ams_unit,
            slot_num=slot_num,
            material=material,
            color_hex=color_hex,
            nozzle_temp=nozzle_temp,
            nozzle_temp_min=nozzle_temp_min,
            nozzle_temp_max=nozzle_temp_max,
        )
    except ValueError as err:
        return {"ok": False, "error": str(err)}

    _LOGGER.debug("Sending Developer Mode ams_filament_setting to %s (%s:%s)", serial, host, port)
    return await hass.async_add_executor_job(
        _send_mqtt_command_sync,
        host,
        port,
        access_code,
        serial,
        payload,
    )
