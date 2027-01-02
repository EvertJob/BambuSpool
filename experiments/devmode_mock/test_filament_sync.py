"""End-to-end prototype test for BambuSpool -> Bambu Lab Developer Mode AMS filament sync."""
from __future__ import annotations

import json
import threading
import time
from pathlib import Path
from typing import Any

import paho.mqtt.client as mqtt

from mock_printer import MinimalMqttBroker, VirtualBambuPrinter, load_config

MATERIAL_TO_TRAY_INFO_IDX = {
    "PLA": "GFL99",
    "MATTE PLA": "GFL99",
    "PETG": "GFG99",
    "TPU": "GFU99",
    "ABS": "GFB99",
    "ASA": "GFB98",
    "PA-CF": "GFN98",
    "PC": "GFC99",
}


def spool_to_ams_payload(spool: dict[str, Any], ams_id: int, tray_id: int, seq: int) -> dict[str, Any]:
    mat = str(spool.get("filament_material") or "PLA").upper()
    raw_hex = str(spool.get("filament_color_hex") or "FFFFFF").strip().lstrip("#").upper()
    rgba = f"{raw_hex[:6]}FF" if len(raw_hex) >= 6 else raw_hex
    return {
        "print": {
            "sequence_id": str(seq),
            "command": "ams_filament_setting",
            "ams_id": ams_id,
            "tray_id": tray_id,
            "tray_info_idx": MATERIAL_TO_TRAY_INFO_IDX.get(mat, "GFL99"),
            "tray_color": rgba,
            "nozzle_temp_min": int(spool.get("nozzle_temp_min", 190)),
            "nozzle_temp_max": int(spool.get("nozzle_temp_max", 230)),
            "tray_type": "PLA" if "PLA" in mat else mat,
            "tray_sub_brands": f"{spool.get('filament_vendor_name', '')} {spool.get('filament_name', '')}".strip(),
        }
    }


def main() -> None:
    cfg = load_config(Path(__file__).parent / "config.example.yaml")
    host = cfg["mqtt"]["host"]
    port = int(cfg["mqtt"]["port"])
    serial = cfg["printer"]["serial"]

    broker = MinimalMqttBroker(host, port)
    broker.start()
    printer = VirtualBambuPrinter(cfg)
    printer.start()
    time.sleep(0.4)

    events: list[dict[str, Any]] = []
    ev_lock = threading.Lock()
    ev_signal = threading.Event()

    cli = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id="bambuspool-test-runner")

    def on_msg(_c: Any, _u: Any, msg: Any) -> None:
        data = json.loads(msg.payload.decode("utf-8"))
        with ev_lock:
            events.append(data)
        ev_signal.set()

    cli.on_message = on_msg
    cli.connect(host, port, 30)
    cli.subscribe(f"device/{serial}/report")
    cli.loop_start()
    time.sleep(0.2)

    def send_and_wait(payload: dict[str, Any], expect_cmd: str = "ams_filament_setting") -> dict[str, Any]:
        with ev_lock:
            events.clear()
        ev_signal.clear()
        cli.publish(f"device/{serial}/request", json.dumps(payload))
        deadline = time.time() + 3.0
        while time.time() < deadline:
            ev_signal.wait(0.2)
            with ev_lock:
                for e in events:
                    prn = e.get("print", {})
                    if expect_cmd == "pushall" and "ams" in prn:
                        return e
                    if prn.get("command") == expect_cmd and "result" in prn:
                        return e
            ev_signal.clear()
        raise TimeoutError(f"Timed out waiting for {expect_cmd}")

    try:
        # 1. Valid BambuSpool -> AMS slot sync
        sample_spool = {
            "filament_vendor_name": "Polymaker",
            "filament_name": "Panchroma Matte PLA",
            "filament_material": "PLA",
            "filament_color_hex": "#2A3B4C",
            "nozzle_temp_min": 190,
            "nozzle_temp_max": 230,
        }
        res1 = send_and_wait(spool_to_ams_payload(sample_spool, ams_id=0, tray_id=1, seq=1))
        assert res1["print"]["result"] == "success", res1
        assert printer.trays[1]["tray_color"] == "2A3B4CFF"
        assert printer.trays[1]["tray_sub_brands"] == "Polymaker Panchroma Matte PLA"
        print("PASS 1: Valid spool synced & verified in mock report")

        # 2. Invalid hex color
        bad_hex = spool_to_ams_payload({**sample_spool, "filament_color_hex": "#FFF"}, 0, 1, 2)
        res2 = send_and_wait(bad_hex)
        assert res2["print"]["result"] == "fail", res2
        print("PASS 2: Invalid hex color rejected ->", res2["print"]["reason"])

        # 3. Invalid tray_id
        res3 = send_and_wait(spool_to_ams_payload(sample_spool, 0, 5, 3))
        assert res3["print"]["result"] == "fail", res3
        print("PASS 3: Invalid tray_id rejected ->", res3["print"]["reason"])

        # 4. nozzle_temp_min > nozzle_temp_max
        res4 = send_and_wait(spool_to_ams_payload({**sample_spool, "nozzle_temp_min": 250, "nozzle_temp_max": 200}, 0, 1, 4))
        assert res4["print"]["result"] == "fail", res4
        print("PASS 4: Invalid temp range rejected ->", res4["print"]["reason"])

        # 5. Blocked while RUNNING
        printer.gcode_state = "RUNNING"
        res5 = send_and_wait(spool_to_ams_payload(sample_spool, 0, 1, 5))
        assert res5["print"]["result"] == "fail", res5
        printer.gcode_state = "IDLE"
        print("PASS 5: Blocked while RUNNING ->", res5["print"]["reason"])

        # 6. Blocked while DRYING (AMS 2 Pro)
        printer.drying_state = "DRYING"
        res6 = send_and_wait(spool_to_ams_payload(sample_spool, 0, 1, 6))
        assert res6["print"]["result"] == "fail", res6
        printer.drying_state = "IDLE"
        print("PASS 6: Blocked while DRYING ->", res6["print"]["reason"])

        # 7. pushall command
        res7 = send_and_wait({"pushing": {"sequence_id": "7", "command": "pushall"}}, expect_cmd="pushall")
        assert len(res7["print"]["ams"]["ams"][0]["tray"]) == 4
        print("PASS 7: pushall returned full 4-tray AMS report")

        # 8. Live print simulation cycle
        printer.simulate_print_cycle(steps=3, delay=0.1)
        assert printer.gcode_state == "FINISH" and printer.mc_percent == 100
        print("PASS 8: Live print simulation reached FINISH at 100%")
    finally:
        cli.loop_stop()
        cli.disconnect()
        printer.stop()
        broker.stop()


if __name__ == "__main__":
    main()
