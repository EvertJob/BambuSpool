# Research Summary: Bambu Lab Developer Mode (LAN-Only MQTT) Filament Sync

## 1. Executive Summary & Recommendation: **CONDITIONAL GO**
Direct filament syncing from **BambuSpool** (Spoolman) to a Bambu Lab printer's AMS / AMS 2 Pro slot via `print.ams_filament_setting` is **technically viable and clean**, provided it is implemented as an **opt-in, per-printer Developer Mode feature** so Bambu Cloud / Bambu Handy users are never disrupted.

---

## 2. Protocol & Ecosystem Sources
- **OpenBambuAPI (Community MQTT Protocol Reference):** Documents `device/<SERIAL>/request`, `device/<SERIAL>/report`, `print.ams_filament_setting`, and `pushing.command: "pushall"`.
- **`greghesp/ha-bambulab` & `pybambu`:** Home Assistant Bambu Lab integration and underlying Python library that mirror `device/<SERIAL>/report` AMS tray JSON into `sensor.<prefix>_ams_<n>_tray_<slot>` attributes and format outbound `ams_filament_setting` payloads.
- **Bambu Lab Developer Mode (LAN-Only MQTT):** Local MQTT over TLS on port `8883`, username `bblp`, password `<access_code>`.

---

## 3. Verification Results (Isolated Mock Environment)
All tests ran 100% locally on `127.0.0.1:18883` against `MOCK00000000001` with zero contact with physical printers:

### A. Home Assistant Entity Parity (`verify_parity.py`)
- **Result:** **PASS** (`27 / 27` attributes matched against `ha_ams_schema_reference.json` exported from live `ha-bambulab`).

### B. End-to-End Filament Sync & Error Suite (`test_filament_sync.py`)
- **PASS 1:** Valid Spoolman spool (`Polymaker Panchroma Matte PLA`, `#2A3B4C`, `190–230 °C`) synced to AMS `0` slot `1` (`tray_color: 2A3B4CFF`) and verified in `report`.
- **PASS 2:** Invalid hex color (`#FFF`) rejected (`fail`).
- **PASS 3:** Invalid `tray_id` (`5`) rejected (`fail`).
- **PASS 4:** Inverted nozzle temps (`250..200`) rejected (`fail`).
- **PASS 5:** Write blocked while `gcode_state == "RUNNING"` (`fail`).
- **PASS 6:** Write blocked while AMS `drying_state == "DRYING"` (`fail`).
- **PASS 7:** `pushing.command: "pushall"` returned full 4-tray AMS report.
- **PASS 8:** Live print simulation (`RUNNING` `0% -> 100%` -> `FINISH`) verified.

### C. Live `ha-bambulab` LAN-Mode Verification
- Connected `MOCK00000000001` over TLS port `8883` (`get_version` + `push_status`) to a live Home Assistant `bambu_lab` integration instance (`78` entities created).
- Sending `ams_filament_setting` (`GFL99`, `#2A3B4CFF`, `190–230 °C`, `PLA`) immediately updated the live HA tray entity (`color: #2A3B4CFF`, `filament_id: GFL99`, `nozzle_temp_min: 190`, `nozzle_temp_max: 230`, `type: PLA`).
- **Key finding:** `ha-bambulab` resolves the displayed tray `state` / `name` from `tray_info_idx` (e.g. `GFL99` → `Generic PLA`) and ignores custom `tray_sub_brands` strings. Brand/spool-specific names therefore remain in Spoolman/BambuSpool while the printer receives the matching material profile, RGBA color, and nozzle temperatures.

---

## 4. Material Mapping (`BambuSpool` → `tray_info_idx`)
| BambuSpool Material | Bambu `tray_type` | `tray_info_idx` |
| :--- | :--- | :--- |
| `PLA` / `Matte PLA` | `PLA` | `GFL99` |
| `PETG` | `PETG` | `GFG99` |
| `TPU` | `TPU` | `GFU99` |
| `ABS` | `ABS` | `GFB99` |
| `ASA` | `ASA` | `GFB98` |
| `PA-CF` | `PA-CF` | `GFN98` |
| `PC` | `PC` | `GFC99` |

---

## 5. Cloud vs. LAN-Only (Developer Mode) Tradeoff & Limitations
- **Cloud / Bambu Handy impact:** Enabling LAN-only Developer Mode disables Bambu Cloud / Bambu Handy on that printer. Therefore, BambuSpool must **never** require Developer Mode globally — it should be an optional per-printer setting (or delegated via `ha-bambulab` if/when `ha-bambulab` exposes a service in Cloud/LAN mode).
- **Official Bambu RFID Spools:** If `tag_uid` is non-zero (`!= 0000000000000000`), the printer's RFID reader may overwrite manual `ams_filament_setting` changes. BambuSpool should warn or skip writing to RFID-tagged slots.
- **Active Print / Drying Lock:** Never send `ams_filament_setting` while `gcode_state == "RUNNING"` or AMS `drying_state == "DRYING"`.
- **Multi-color Spools:** `tray_color` expects a single 8-char `RRGGBBAA` hex string (`#` stripped + `FF` alpha).
