# Bambu Lab Developer Mode (LAN-Only MQTT) — Isolated Mock & Research

This isolated experiment researches direct filament syncing from **BambuSpool** (Spoolman) to Bambu Lab AMS / AMS 2 Pro slots via **Developer Mode (LAN-only MQTT)**, without touching any physical printer or production `BambuSpool` code.

## Protocol Sources
- **OpenBambuAPI (Community MQTT Protocol Docs):** `print.ams_filament_setting`, `pushing.command: "pushall"`, `device/<SERIAL>/request`, `device/<SERIAL>/report`
- **`greghesp/ha-bambulab` & `pybambu`:** Home Assistant Bambu Lab integration entity mapping and command payload formatting
- **Bambu Lab Developer Mode (LAN-Only):** Local MQTT over port `8883` (TLS, username `bblp`, password `<access_code>`)

## Quick Start
```bash
python -m pip install -r requirements.txt
python verify_parity.py
python test_filament_sync.py
```

Or run the interactive simulator standalone:
```bash
python mock_printer.py --embedded-broker
```
