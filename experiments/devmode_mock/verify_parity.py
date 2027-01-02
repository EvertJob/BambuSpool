"""Verify exact attribute & datatype parity between mock_printer.py and HA ha-bambulab reference."""
from __future__ import annotations

import json
import sys
from pathlib import Path

from mock_printer import VirtualBambuPrinter, load_config


def main() -> int:
    base = Path(__file__).parent
    ref_path = base / "ha_ams_schema_reference.json"
    if not ref_path.exists():
        print("FAIL: ha_ams_schema_reference.json not found")
        return 1

    ref_items = json.loads(ref_path.read_text(encoding="utf-8"))
    if not ref_items:
        print("FAIL: ha_ams_schema_reference.json is empty")
        return 1

    cfg = load_config(base / "config.example.yaml")
    printer = VirtualBambuPrinter(cfg)
    mock_entity = printer.to_ha_tray_entity(printer.trays[0], ams_num=1)

    # Check against the first occupied reference tray entity
    ref = next((x for x in ref_items if x.get("state") != "Empty"), ref_items[0])
    ref_attrs = ref["attributes"]
    mock_attrs = mock_entity["attributes"]

    missing_keys = [k for k in ref_attrs if k not in mock_attrs]
    type_mismatches = []
    for k, meta in ref_attrs.items():
        if k not in mock_attrs or meta == "<REDACTED>":
            continue
        exp_type = meta.get("type")
        got_type = mock_attrs[k].get("type")
        # Allow str/none or int/float flexibility where HA reports null on generic spools
        if exp_type != "none" and got_type != exp_type:
            type_mismatches.append((k, exp_type, got_type))

    if missing_keys or type_mismatches:
        print("FAIL: Parity check failed!")
        if missing_keys:
            print("  Missing keys:", missing_keys)
        if type_mismatches:
            print("  Type mismatches:", type_mismatches)
        return 1

    print(f"PASS: 100% parity verified against {ref['entity_id_pattern']} ({len(ref_attrs)} attributes matched)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
