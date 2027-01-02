"""Isolated Virtual Bambu Lab Printer (Developer Mode LAN-Only MQTT Simulator)."""
from __future__ import annotations

import argparse
import asyncio
import copy
import json
import logging
import re
import socket
import ssl
import struct
import threading
import time
from pathlib import Path
from typing import Any

import paho.mqtt.client as mqtt
import yaml

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s %(message)s")
LOG = logging.getLogger("mock_bambu")

HEX_RGBA_RE = re.compile(r"^[0-9A-Fa-f]{8}$")


def _detect_lan_ip() -> str:
    """Best-effort local LAN IPv4 address for SSDP Location header."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.168.0.1", 80))
            return str(s.getsockname()[0])
    except OSError:
        return "127.0.0.1"


class SsdpAnnouncer:
    """Broadcasts Bambu Lab SSDP NOTIFY packets on UDP port 2021 for Bambu Studio discovery."""

    def __init__(self, serial: str, location_ip: str, name: str = "Mock P1S", model: str = "C12") -> None:
        self.serial = serial
        self.location_ip = location_ip
        self.name = name
        self.model = model
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def start(self) -> None:
        self._thread = threading.Thread(target=self._run, daemon=True)
        self._thread.start()
        LOG.info("SSDP announcer broadcasting %s (%s) on UDP 2021", self.serial, self.location_ip)

    def stop(self) -> None:
        self._stop.set()

    def _run(self) -> None:
        payload = (
            "NOTIFY * HTTP/1.1\r\n"
            "Host: 239.255.255.250:1900\r\n"
            "Server: UPnP/1.0\r\n"
            "NT: urn:bambulab-com:device:3dprinter:1\r\n"
            "NTS: ssdp:alive\r\n"
            f"USN: {self.serial}\r\n"
            f"Location: {self.location_ip}\r\n"
            f"DevModel.bambu.com: {self.model}\r\n"
            f"DevName.bambu.com: {self.name}\r\n"
            "DevConnect.bambu.com: lan\r\n"
            "DevBind.bambu.com: free\r\n"
            "DevCap.bambu.com: 1\r\n"
            "DevVersion.bambu.com: 01.08.00.00\r\n\r\n"
        ).encode("utf-8")
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)
            while not self._stop.is_set():
                try:
                    sock.sendto(payload, ("255.255.255.255", 2021))
                except OSError as err:
                    LOG.debug("SSDP broadcast error: %s", err)
                self._stop.wait(5.0)


def _ensure_self_signed_cert(cert_dir: Path) -> tuple[Path, Path]:
    """Generate a local self-signed TLS cert/key pair for LAN-mode 8883 testing."""
    cert_path = cert_dir / ".mock_cert.pem"
    key_path = cert_dir / ".mock_key.pem"
    if cert_path.exists() and key_path.exists():
        return cert_path, key_path
    import datetime as _dt
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import NameOID

    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    subject = issuer = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "MOCK00000000001")])
    now = _dt.datetime.now(_dt.timezone.utc)
    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(issuer)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - _dt.timedelta(days=1))
        .not_valid_after(now + _dt.timedelta(days=365))
        .sign(key, hashes.SHA256())
    )
    key_path.write_bytes(
        key.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.TraditionalOpenSSL,
            serialization.NoEncryption(),
        )
    )
    cert_path.write_bytes(cert.public_bytes(serialization.Encoding.PEM))
    return cert_path, key_path


class MinimalMqttBroker:
    """Tiny self-contained MQTT 3.1.1 broker for isolated 127.0.0.1 / LAN testing."""

    def __init__(self, host: str = "127.0.0.1", port: int = 1883, ssl_context: ssl.SSLContext | None = None) -> None:
        self.host = host
        self.port = port
        self.ssl_context = ssl_context
        self._server: asyncio.AbstractServer | None = None
        self._loop: asyncio.AbstractEventLoop | None = None
        self._thread: threading.Thread | None = None
        self._subs: dict[asyncio.StreamWriter, list[str]] = {}
        self._ready = threading.Event()

    def start(self) -> None:
        self._thread = threading.Thread(target=self._run_loop, daemon=True)
        self._thread.start()
        if not self._ready.wait(timeout=5):
            raise RuntimeError("Embedded MQTT broker failed to start")

    def stop(self) -> None:
        if self._loop and self._server:
            self._loop.call_soon_threadsafe(self._server.close)
        if self._loop:
            self._loop.call_soon_threadsafe(self._loop.stop)

    def _run_loop(self) -> None:
        self._loop = asyncio.new_event_loop()
        asyncio.set_event_loop(self._loop)
        self._loop.run_until_complete(self._start_server())
        self._ready.set()
        try:
            self._loop.run_forever()
        finally:
            self._loop.close()

    async def _start_server(self) -> None:
        self._server = await asyncio.start_server(
            self._handle_client, self.host, self.port, ssl=self.ssl_context
        )
        LOG.info(
            "Embedded MQTT 3.1.1 broker listening on %s:%s%s",
            self.host,
            self.port,
            " (TLS)" if self.ssl_context else "",
        )

    @staticmethod
    def _encode_rem_len(n: int) -> bytes:
        out = bytearray()
        while True:
            b = n % 128
            n //= 128
            if n > 0:
                b |= 0x80
            out.append(b)
            if n == 0:
                break
        return bytes(out)

    @staticmethod
    def _topic_matches(sub: str, topic: str) -> bool:
        if sub == "#":
            return True
        s_parts = sub.split("/")
        t_parts = topic.split("/")
        for i, sp in enumerate(s_parts):
            if sp == "#":
                return True
            if i >= len(t_parts):
                return False
            if sp != "+" and sp != t_parts[i]:
                return False
        return len(s_parts) == len(t_parts)

    async def _read_packet(self, reader: asyncio.StreamReader) -> tuple[int, bytes] | None:
        hdr = await reader.read(1)
        if not hdr:
            return None
        pkt_type = hdr[0]
        mult = 1
        val = 0
        while True:
            b = await reader.readexactly(1)
            val += (b[0] & 0x7F) * mult
            if (b[0] & 0x80) == 0:
                break
            mult *= 128
        payload = await reader.readexactly(val) if val > 0 else b""
        return pkt_type, payload

    async def _handle_client(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        self._subs[writer] = []
        try:
            while True:
                pkt = await self._read_packet(reader)
                if pkt is None:
                    break
                ptype, body = pkt
                cmd = ptype >> 4
                if cmd == 1:  # CONNECT
                    writer.write(b"\x20\x02\x00\x00")
                    await writer.drain()
                elif cmd == 3:  # PUBLISH
                    qos = (ptype >> 1) & 0x03
                    tlen = struct.unpack("!H", body[:2])[0]
                    topic = body[2 : 2 + tlen].decode("utf-8", errors="replace")
                    pos = 2 + tlen
                    if qos > 0:
                        pid = body[pos : pos + 2]
                        pos += 2
                        if qos == 1:
                            writer.write(b"\x40\x02" + pid)
                            await writer.drain()
                    msg_payload = body[pos:]
                    t_bytes = topic.encode("utf-8")
                    out_pkt = b"\x30" + self._encode_rem_len(2 + len(t_bytes) + len(msg_payload)) + struct.pack("!H", len(t_bytes)) + t_bytes + msg_payload
                    for w, subs in list(self._subs.items()):
                        if any(self._topic_matches(s, topic) for s in subs):
                            try:
                                w.write(out_pkt)
                                await w.drain()
                            except OSError:
                                pass
                elif cmd == 8:  # SUBSCRIBE
                    pid = body[:2]
                    pos = 2
                    grants = bytearray()
                    while pos < len(body):
                        slen = struct.unpack("!H", body[pos : pos + 2])[0]
                        sub_topic = body[pos + 2 : pos + 2 + slen].decode("utf-8", errors="replace")
                        pos += 2 + slen + 1
                        self._subs[writer].append(sub_topic)
                        grants.append(0)
                    writer.write(b"\x90" + self._encode_rem_len(2 + len(grants)) + pid + bytes(grants))
                    await writer.drain()
                elif cmd == 12:  # PINGREQ
                    writer.write(b"\xD0\x00")
                    await writer.drain()
                elif cmd == 14:  # DISCONNECT
                    break
        except (asyncio.IncompleteReadError, ConnectionResetError, OSError):
            pass
        finally:
            self._subs.pop(writer, None)
            writer.close()


class VirtualBambuPrinter:
    """Simulates a Bambu Lab printer with 1 AMS (4 slots) + External Spool."""

    def __init__(self, config: dict[str, Any]) -> None:
        prn = config.get("printer", {})
        mq = config.get("mqtt", {})
        self.serial: str = prn.get("serial", "MOCK00000000001")
        self.host: str = mq.get("host", "127.0.0.1")
        self.port: int = int(mq.get("port", 1883))
        self.username: str = mq.get("username", "bblp")
        self.password: str = mq.get("password", "00000000")
        self.report_topic = f"device/{self.serial}/report"
        self.request_topic = f"device/{self.serial}/request"

        self.gcode_state: str = "IDLE"
        self.drying_state: str = "IDLE"
        self.mc_percent: int = 0
        self.layer_num: int = 0
        self.total_layer_num: int = 120
        self.mc_remaining_time: int = 0
        self.nozzle_temper: float = 25.0
        self.bed_temper: float = 24.0
        self.active_tray_id: int = 0

        self.trays: dict[int, dict[str, Any]] = {
            0: self._make_tray(0, "PLA", "Generic PLA", "AF7933FF", 190, 240, "GFL99", 85),
            1: self._make_tray(1, "PETG", "Generic PETG", "000000FF", 220, 270, "GFG99", 100),
            2: self._make_tray(2, "PLA", "Bambu PLA Basic", "FFFFFFFF", 190, 230, "GFA00", 72, tag_uid="MOCKRFID00000001"),
            3: self._make_tray(3, "", "", "00000000", 0, 0, "", -1, empty=True),
        }
        self.external_spool: dict[str, Any] = self._make_tray(254, "TPU", "Generic TPU", "00AE42FF", 200, 240, "GFU99", 60)

        self.client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=f"mock-{self.serial}")
        if self.username:
            self.client.username_pw_set(self.username, self.password)
        if mq.get("use_tls"):
            self.client.tls_set(cert_reqs=ssl.CERT_NONE)
            self.client.tls_insecure_set(True)
        self.client.on_connect = self._on_connect
        self.client.on_message = self._on_message
        self._running = False

    @staticmethod
    def _make_tray(
        tid: int,
        tray_type: str,
        sub_brands: str,
        color: str,
        tmin: int,
        tmax: int,
        info_idx: str,
        remain: int,
        tag_uid: str = "0000000000000000",
        empty: bool = False,
    ) -> dict[str, Any]:
        return {
            "id": str(tid),
            "tray_type": tray_type,
            "tray_sub_brands": sub_brands,
            "tray_color": color,
            "cols": [color] if not empty else [],
            "nozzle_temp_min": str(tmin),
            "nozzle_temp_max": str(tmax),
            "bed_temp": "0",
            "dry_temp": "0",
            "dry_time": "0",
            "tray_info_idx": info_idx,
            "tray_diameter": "1.75",
            "tray_weight": "1000" if not empty else "0",
            "remain": remain,
            "tag_uid": tag_uid,
            "tray_uuid": "00000000000000000000000000000000",
            "state": 0 if empty else 11,
            "empty": empty,
        }

    def build_full_report(self) -> dict[str, Any]:
        return {
            "print": {
                "command": "push_status",
                "msg": 0,
                "gcode_state": self.gcode_state,
                "mc_percent": self.mc_percent,
                "layer_num": self.layer_num,
                "total_layer_num": self.total_layer_num,
                "mc_remaining_time": self.mc_remaining_time,
                "nozzle_temper": self.nozzle_temper,
                "bed_temper": self.bed_temper,
                "vt_tray": copy.deepcopy(self.external_spool),
                "ams": {
                    "ams_exist_bits": "1",
                    "tray_now": str(self.active_tray_id),
                    "ams": [
                        {
                            "id": "0",
                            "humidity": "3",
                            "temp": "45.0" if self.drying_state == "DRYING" else "24.5",
                            "dry_time": 240 if self.drying_state == "DRYING" else 0,
                            "drying_state": self.drying_state,
                            "tray": [copy.deepcopy(self.trays[i]) for i in range(4)],
                        }
                    ],
                },
            }
        }

    def to_ha_tray_entity(self, tray: dict[str, Any], ams_num: int = 1) -> dict[str, Any]:
        """Project mock tray payload into exact ha-bambulab sensor attribute schema."""
        empty = bool(tray.get("empty")) or not tray.get("tray_type")
        slot_num = int(tray["id"]) + 1 if int(tray["id"]) < 4 else 1
        color = f"#{str(tray.get('tray_color') or '000000FF').upper()}"
        return {
            "entity_id_pattern": f"sensor.mock_<SERIAL>_ams_{ams_num}_tray_{slot_num}",
            "state": "Empty" if empty else (tray.get("tray_sub_brands") or f"Generic {tray.get('tray_type')}"),
            "attributes": {
                "slot": {"value": slot_num, "type": "int"},
                "filament_diameter": {"value": float(tray.get("tray_diameter") or 1.75), "type": "float"},
                "remaining_weight_g": {"value": None, "type": "none"},
                "active": {"value": (not empty and int(tray["id"]) == self.active_tray_id and self.gcode_state == "RUNNING"), "type": "bool"},
                "bed_temp": {"value": str(tray.get("bed_temp", "0")), "type": "str"},
                "color": {"value": color, "type": "str"},
                "color_name": {"value": None, "type": "none"},
                "cols": {"value": [color] if not empty else [], "type": "list"},
                "ctype": {"value": 2, "type": "int"},
                "dry_temp": {"value": str(tray.get("dry_temp", "0")), "type": "str"},
                "dry_time": {"value": str(tray.get("dry_time", "0")), "type": "str"},
                "empty": {"value": empty, "type": "bool"},
                "in_extruder": {"value": False, "type": "bool"},
                "unknown": {"value": False, "type": "bool"},
                "state": {"value": int(tray.get("state", 11)), "type": "int"},
                "filament_id": {"value": str(tray.get("tray_info_idx", "")), "type": "str"},
                "tray_weight": {"value": str(tray.get("tray_weight", "0")), "type": "str"},
                "name": {"value": "Empty" if empty else (tray.get("tray_sub_brands") or f"Generic {tray.get('tray_type')}"), "type": "str"},
                "nozzle_temp_min": {"value": str(tray.get("nozzle_temp_min", "0")), "type": "str"},
                "nozzle_temp_max": {"value": str(tray.get("nozzle_temp_max", "0")), "type": "str"},
                "remain": {"value": int(tray.get("remain", -1)), "type": "int"},
                "remain_enabled": {"value": True, "type": "bool"},
                "tag_uid": "<REDACTED>",
                "tray_uuid": "<REDACTED>",
                "type": {"value": str(tray.get("tray_type", "")), "type": "str"},
                "icon": {"value": "mdi:printer-3d-nozzle", "type": "str"},
                "friendly_name": {"value": f"Mock AMS {ams_num} Tray {slot_num}", "type": "str"},
            },
        }

    def start(self) -> None:
        self._running = True
        self.client.connect(self.host, self.port, keepalive=30)
        self.client.loop_start()

    def stop(self) -> None:
        self._running = False
        self.client.loop_stop()
        self.client.disconnect()

    def publish_report(self) -> None:
        self.client.publish(self.report_topic, json.dumps(self.build_full_report()), qos=0)

    def _publish_ack(self, cmd: str, seq: Any, ok: bool, reason: str = "") -> None:
        ack = {"print": {"command": cmd, "sequence_id": str(seq), "result": "success" if ok else "fail"}}
        if reason:
            ack["print"]["reason"] = reason
        self.client.publish(self.report_topic, json.dumps(ack), qos=0)

    def _on_connect(self, client: Any, _userdata: Any, _flags: Any, _rc: Any, _props: Any = None) -> None:
        LOG.info("Mock printer %s connected to %s:%s", self.serial, self.host, self.port)
        client.subscribe(self.request_topic)
        self.publish_report()

    def _on_message(self, _client: Any, _userdata: Any, msg: Any) -> None:
        try:
            payload = json.loads(msg.payload.decode("utf-8"))
        except json.JSONDecodeError as err:
            LOG.warning("Invalid JSON on %s: %s", msg.topic, err)
            return

        if payload.get("info", {}).get("command") == "get_version":
            seq = str(payload.get("info", {}).get("sequence_id", "0"))
            LOG.info("Received get_version -> publishing module info")
            version_resp = {
                "info": {
                    "command": "get_version",
                    "sequence_id": seq,
                    "module": [
                        {
                            "name": "ota",
                            "project_name": "C12",
                            "sw_ver": "01.08.00.00",
                            "hw_ver": "OTA",
                            "sn": self.serial,
                            "product_name": "Bambu Lab P1S",
                            "visible": True,
                            "flag": 0,
                        },
                        {
                            "name": "ams/0",
                            "sw_ver": "00.00.06.49",
                            "hw_ver": "AMS08",
                            "sn": "MOCKAMS00000001",
                        },
                    ],
                }
            }
            self.client.publish(self.report_topic, json.dumps(version_resp), qos=0)
            return

        if payload.get("pushing", {}).get("command") == "pushall":
            LOG.info("Received pushall -> publishing full report")
            self.publish_report()
            return

        prn = payload.get("print")
        if isinstance(prn, dict) and prn.get("command") == "ams_filament_setting":
            self._handle_filament_setting(prn)

    def _handle_filament_setting(self, prn: dict[str, Any]) -> None:
        seq = prn.get("sequence_id", "0")
        if self.gcode_state == "RUNNING":
            LOG.warning("Rejected ams_filament_setting: printer is RUNNING")
            self._publish_ack("ams_filament_setting", seq, False, "Printer is currently RUNNING")
            return
        if self.drying_state == "DRYING":
            LOG.warning("Rejected ams_filament_setting: AMS unit is DRYING")
            self._publish_ack("ams_filament_setting", seq, False, "AMS unit is currently DRYING")
            return

        ams_id = prn.get("ams_id")
        tray_id = prn.get("tray_id")
        tray_color = str(prn.get("tray_color") or "")
        tray_type = str(prn.get("tray_type") or "").strip()
        tmin = prn.get("nozzle_temp_min")
        tmax = prn.get("nozzle_temp_max")

        if ams_id not in (0, 255):
            self._publish_ack("ams_filament_setting", seq, False, f"Invalid ams_id: {ams_id}")
            return
        if ams_id == 0 and tray_id not in (0, 1, 2, 3):
            self._publish_ack("ams_filament_setting", seq, False, f"Invalid tray_id for AMS 0: {tray_id}")
            return
        if ams_id == 255 and tray_id not in (254, 255):
            self._publish_ack("ams_filament_setting", seq, False, f"Invalid tray_id for external spool: {tray_id}")
            return
        if not HEX_RGBA_RE.match(tray_color):
            self._publish_ack("ams_filament_setting", seq, False, f"Invalid RGBA hex tray_color: {tray_color}")
            return
        if not tray_type:
            self._publish_ack("ams_filament_setting", seq, False, "Missing tray_type")
            return
        if not isinstance(tmin, int) or not isinstance(tmax, int) or tmin < 150 or tmax > 350 or tmin > tmax:
            self._publish_ack("ams_filament_setting", seq, False, f"Invalid nozzle temps: {tmin}..{tmax}")
            return

        target = self.external_spool if ams_id == 255 else self.trays[tray_id]
        if target.get("tag_uid") not in ("", "0000000000000000"):
            LOG.warning("Slot %s has RFID tag (%s); firmware may overwrite manual setting", tray_id, target["tag_uid"])

        before = {"type": target["tray_type"], "color": target["tray_color"], "name": target["tray_sub_brands"]}
        target["tray_type"] = tray_type
        target["tray_sub_brands"] = str(prn.get("tray_sub_brands") or f"Generic {tray_type}")
        target["tray_color"] = tray_color.upper()
        target["cols"] = [tray_color.upper()]
        target["nozzle_temp_min"] = str(tmin)
        target["nozzle_temp_max"] = str(tmax)
        target["tray_info_idx"] = str(prn.get("tray_info_idx") or "")
        target["empty"] = False
        target["state"] = 11
        after = {"type": target["tray_type"], "color": target["tray_color"], "name": target["tray_sub_brands"]}
        LOG.info("Updated AMS %s slot %s: %s -> %s", ams_id, tray_id, before, after)

        self._publish_ack("ams_filament_setting", seq, True)
        self.publish_report()

    def simulate_print_cycle(self, steps: int = 5, delay: float = 0.5) -> None:
        self.gcode_state = "RUNNING"
        self.nozzle_temper = 220.0
        self.bed_temper = 60.0
        for i in range(1, steps + 1):
            self.mc_percent = int((i / steps) * 100)
            self.layer_num = int((i / steps) * self.total_layer_num)
            self.mc_remaining_time = max(0, (steps - i) * 5)
            self.publish_report()
            time.sleep(delay)
        self.gcode_state = "FINISH"
        self.mc_remaining_time = 0
        self.publish_report()


def load_config(path: Path) -> dict[str, Any]:
    if path.exists():
        return yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    return yaml.safe_load((Path(__file__).parent / "config.example.yaml").read_text(encoding="utf-8"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Virtual Bambu Lab Developer Mode Printer")
    parser.add_argument("--config", type=Path, default=Path(__file__).parent / "config.yaml")
    parser.add_argument("--embedded-broker", action="store_true", help="Run built-in MQTT 3.1.1 broker on 127.0.0.1")
    parser.add_argument("--simulate-print", action="store_true", help="Run a simulated print cycle after startup")
    parser.add_argument("--drying", action="store_true", help="Start with AMS in DRYING state")
    parser.add_argument("--ssdp", action="store_true", help="Broadcast Bambu SSDP discovery on UDP 2021")
    args = parser.parse_args()

    cfg = load_config(args.config)
    broker: MinimalMqttBroker | None = None
    if args.embedded_broker or cfg.get("mqtt", {}).get("embedded_broker"):
        mq = cfg["mqtt"]
        ssl_ctx: ssl.SSLContext | None = None
        if mq.get("use_tls"):
            cert_p, key_p = _ensure_self_signed_cert(Path(__file__).parent)
            ssl_ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            ssl_ctx.load_cert_chain(certfile=str(cert_p), keyfile=str(key_p))
        broker = MinimalMqttBroker(mq["host"], int(mq["port"]), ssl_context=ssl_ctx)
        broker.start()
        if mq["host"] == "0.0.0.0":
            cfg["mqtt"]["host"] = "127.0.0.1"

    printer = VirtualBambuPrinter(cfg)
    if args.drying:
        printer.drying_state = "DRYING"
    printer.start()
    ssdp_announcer: SsdpAnnouncer | None = None
    if args.ssdp or cfg.get("mqtt", {}).get("ssdp"):
        loc_ip = cfg.get("mqtt", {}).get("ssdp_ip") or _detect_lan_ip()
        ssdp_announcer = SsdpAnnouncer(printer.serial, loc_ip)
        ssdp_announcer.start()
    try:
        if args.simulate_print:
            time.sleep(0.5)
            printer.simulate_print_cycle()
        else:
            LOG.info("Commands: [print | dry | idle | quit]")
            while True:
                try:
                    cmd = input("> ").strip().lower()
                except EOFError:
                    LOG.info("No interactive stdin; running headless until stopped")
                    while True:
                        time.sleep(1)
                if cmd == "quit":
                    break
                if cmd == "print":
                    printer.simulate_print_cycle()
                elif cmd == "dry":
                    printer.drying_state = "DRYING"
                    printer.publish_report()
                elif cmd == "idle":
                    printer.gcode_state = "IDLE"
                    printer.drying_state = "IDLE"
                    printer.publish_report()
    except KeyboardInterrupt:
        pass
    finally:
        if ssdp_announcer:
            ssdp_announcer.stop()
        printer.stop()
        if broker:
            broker.stop()
