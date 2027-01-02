# Changelog

All notable changes to **BambuSpool** are documented in this file.

---

## [Unreleased] - 2027-01-02 ([#23](https://github.com/EvertJob/BambuSpool/issues/23))

### 🐛 Fixed
- 📜 **Custom AMS Tray Entities in `print_log` & Slot Sensors ([#23](https://github.com/EvertJob/BambuSpool/issues/23)):** Updated `discover_ams_slots()` and `_async_on_printers_config_updated()` in `manager.py` to also register manually selected `amsTrayEntities` (e.g. `sensor.eetkamer_ams_2_pro_tray_1`) into `known_ams_slots`, so prints are logged to history and deducted from Spoolman.

---

## [1.4.5] - 2027-01-02 ([#16](https://github.com/EvertJob/BambuSpool/issues/16), [#17](https://github.com/EvertJob/BambuSpool/issues/17), [#18](https://github.com/EvertJob/BambuSpool/issues/18), [#19](https://github.com/EvertJob/BambuSpool/issues/19), [#20](https://github.com/EvertJob/BambuSpool/issues/20), [#21](https://github.com/EvertJob/BambuSpool/issues/21), [#22](https://github.com/EvertJob/BambuSpool/issues/22))

### ✨ New
- 📷 **Primary + Extra External Camera Support per Printer ([#22](https://github.com/EvertJob/BambuSpool/issues/22)):** Added `cameraEntity` (auto-detects `camera.<prefix>_camera` when available) and `extraCameraEntity` (any external `camera.*`) under **Settings → Printers → Sensors**, plus a header camera button opening a live multi-camera popup (`ha-camera-stream` with snapshot fallback).
- 🌡️ **Read-Only Climate Sensors per Printer & Spool/Box ([#21](https://github.com/EvertJob/BambuSpool/issues/21)):** Added `ambientTempEntity` and `ambientHumidityEntity` to printer settings/cards, and persistent `spool_climate` storage (`manager.py`, `sensor.py`) with per-spool selectors + bulk **Apply to same location / prefix** actions in `spool-detail-popup.js` and live climate badges in `spoolman-library-card.js` (translated across all 12 languages).
- 🔧 **Opt-In Developer Mode (LAN-Only MQTT) Filament Sync ([#16](https://github.com/EvertJob/BambuSpool/issues/16)):** Added `devmode_sync.py`, `bambuspool.sync_spool_to_ams` service, `bambuspool/devmode_sync` WebSocket command, per-printer Developer Mode settings gated behind **Enable advanced options**, safety guards (`RUNNING`, `DRYING`, RFID `tag_uid`), and a manual **Sync → Printer (LAN)** button in the spool popup.

### 🛠️ Improved
- 🏷️ **More Prominent Loaded AMS Slot Badges ([#17](https://github.com/EvertJob/BambuSpool/issues/17)):** Upgraded `.ams-pill` contrast, border, dot indicator, and row accent styling in `spoolman-library-card.js` so loaded spools stand out clearly.
- 🌐 **12-Language Notification Parity & Cache-Busting:** Expanded `BambuSpoolManager._n()` to all 12 languages, and appended startup `boot_ts` to static frontend URLs in `__init__.py` so HA restarts always serve fresh JS modules.
- 🛡️ **Advanced Options & Visual Flows UX:** Moved **Enable advanced options** to **Connection & Status** with an explicit caution notice, gated the printer **Delete** button behind it, hid **Reset maintenance** when `maintenanceKg == 0`, and added 3-way confirmation dialogs (including **Cancel**) when toggling **Enable Visual Flows** or the **Flows** tab.

### 🐛 Fixed
- ⚖️ **Printer Total Grams & Maintenance Reset Logic:** Fixed `totalUsedG` and `.maint-reset-btn` in `spoolman-tabs-card.js` to sum actual logged print grams (`used_g` from `sensor.bambuspool_print_log`) instead of reading printer hours from `totaalgebruik`, and fixed `null`/`""` falsy defaults for `lowStockG` and `maintenanceKg`.
- 🔕 **Threshold, AMS Unit & Delayed Flow Guards:** Fixed `lowStockG == 0` to suppress low-stock alerts even at `0 g` (`manager.py`), fixed `amsUnits == []` falling back to `[1]` in `async_publish_ams_registry()`, and prevented `logic_delay` actions from firing after `flowsEnabled` is turned off (`flow_engine.py`).
- 🔒 **Diagnostics Redaction, Print Finalization, HMS Debounce & WS Registration:** Registered `bambuspool/devmode_sync`, removed duplicate `manager.py` block causing `NameError` on print finish, added `import time` for HMS debounce, redacted `devmode_access_code`/`devmode_host`/`devmode_serial`/`webhook_url` in `diagnostics.py`, cancelled pending HMS tasks on `async_stop()`, and added HTTP status logging on Spoolman weight deduction.
- 📱 **Printer Photo Visibility in Mobile Landscape ([#18](https://github.com/EvertJob/BambuSpool/issues/18)):** Updated `.hide-photo-mobile` / `.hide-photo-desktop` media queries in `spoolman-tabs-card.js` to use `(max-width: 960px), (hover: none) and (pointer: coarse)` so phones in landscape mode respect the `desktop` / `mobile` photo visibility setting.
- 🖼️ **Replaced Wrong X2D Image ([#19](https://github.com/EvertJob/BambuSpool/issues/19)):** Replaced `custom_components/bambuspool/www/models/x2d.jpg` (which previously showed an H2D label) with a dedicated Bambu Lab X2D + AMS 2 Pro render.
- 📋 **JSON Clipboard Copy on HTTP / iOS Safari ([#20](https://github.com/EvertJob/BambuSpool/issues/20)):** Added a `textarea` + `document.execCommand('copy')` fallback in `spoolman-tabs-card.js` when `navigator.clipboard.writeText` is unavailable.
- 🔌 **Missing Printer/Slot Badges & Slot Persistence Lookup:** Fixed `discoverAmsSlots` and slot state lookups across `spoolman-library-card.js`, `spool-detail-popup.js`, and `spoolman-tabs-card.js` to also match `sensor.bambuspool_<model>_ams_<n>_slot_<slot>_spool` and split badge labels on both `·` and `:`.

---

## [1.4.4] - 2027-01-02 ([#12](https://github.com/EvertJob/BambuSpool/issues/12), [#13](https://github.com/EvertJob/BambuSpool/issues/13), [#14](https://github.com/EvertJob/BambuSpool/issues/14), [#15](https://github.com/EvertJob/BambuSpool/issues/15))

### ✨ New
- 🖼️ **Bundled Studio Images for All 14 Printer Models ([#12](https://github.com/EvertJob/BambuSpool/issues/12)):** Added default 1:1 studio images for all 14 Bambu Lab models (`a1_mini`, `a1`, `a2l`, `p1p`, `p1s`, `p2s`, `x1`/`x1c`, `x1e`, `x2d`, `h2s`, `h2d`, `h2d_pro`, `h2c`) directly inside `custom_components/bambuspool/www/models/` (served via `/bambuspool_static/models/...`) with tuned nozzle/bed/chamber overlay coordinates.
- ⚖️ **Spool Weight Sufficiency Check in 3D Viewer ([#13](https://github.com/EvertJob/BambuSpool/issues/13)):** When selecting a Spoolman spool in `stl-viewer.js`, a live badge now indicates whether the remaining spool weight is enough for the model's estimated/slicer weight (translated across all 12 languages).
- 👁️ **View Help JSON Directly ([#15](https://github.com/EvertJob/BambuSpool/issues/15)):** Added a **View JSON / Hide JSON** button under **Settings → Help** to inspect the privacy-redacted diagnostics JSON directly on screen without copying or downloading.

### 🛠️ Improved
- 📊 **Detailed Privacy-Safe Sensor Diagnostics:** Updated `buildSafeDiagnostics()` (`spoolman-tabs-card.js`) to include `selected_sensors`, `selected_ams_prefixes`, and `selected_ams_trays` (`custom:...` / `auto:...` / `missing`) with automatic serial-number anonymization, and fixed `custom_sensors_count` counting.

### 🐛 Fixed
- 🔌 **AMS Slot Picker Missing for Custom/Standalone AMS Trays in Spool Popup ([#14](https://github.com/EvertJob/BambuSpool/issues/14)):** Updated `discoverAmsSlots()` in `spool-detail-popup.js` to match `spoolman-library-card.js` by reading manual `amsTrayEntities` overrides, standalone `sensor.ams*_tray_*` entities, and real AMS model labels (`AMS 2 Pro`, `AMS Lite`, `AMS HT`).

---

## [1.4.3] - 2027-01-02 ([#10](https://github.com/EvertJob/BambuSpool/issues/10), [#11](https://github.com/EvertJob/BambuSpool/issues/11))

### ✨ New
- 📜 **Clickable AMS Slot History (`spool-detail-popup.js`, `manager.py`, `sensor.py`):** Clicking the AMS slot badge (e.g. `Bambu Lab A1 · AMS Lite Slot 3`) in the spool popup opens the persistent history of all spools previously loaded into that specific AMS slot, complete with a 1-click **Load in AMS** button to reload any historical spool back into that slot (translated across all 12 languages).

### 🛠️ Improved
- 🏷️ **Instant Filament Name on Newly Assigned Spools:** AMS slot cards now display the filament name directly from slot sensor attributes immediately after creation/assignment, even before `sensor.spoolman_spool_<id>` is created by the `spoolman` integration.

### 🐛 Fixed
- 🔒 **Single Active Slot per Physical Spool:** Assigning a spool to an AMS slot in `_async_handle_ams_assign` now automatically clears any other AMS slot (including legacy `input_number` helpers and retained MQTT state) that previously held that same spool ID.

---

## [1.4.2] - 2027-01-02 ([#9](https://github.com/EvertJob/BambuSpool/issues/9))

### ✨ New
- 📖 **Comprehensive FAQ & Wiki Guide ([docs/FAQ.md](docs/FAQ.md)):** Added a thorough English FAQ covering setup, AMS 2 Pro / AMS HT sensor mapping, Spoolman filament creation, automatic deduction, MQTT-free operation, drying charts, Flow Builder, 3D Model Viewer, and troubleshooting.
- 🎛️ **AMS Device / Prefix Picker & Universal Entity Selectors:** Added a per-unit **AMS device / prefix** dropdown in **Settings → Printers → Sensors** that auto-fills all 4 tray slots even when an AMS unit (such as AMS 2 Pro or AMS HT) uses a separate device prefix. All sensor dropdowns now group *This printer*, *AMS / Tray sensors*, and *All other entities* so any entity can always be selected.

### 🛠️ Improved
- 🏷️ **Real AMS Model Labels Everywhere:** Replaced generic `AMS 1` / `AMS 2` labels with the actual AMS model name (`AMS Lite`, `AMS`, `AMS 2 Pro`, `AMS HT`) across printer settings, AMS slot pickers, and library dropdowns.
- 📥 **Default AMS Assignment:** Set **"Do not assign yet"** as the default in the **New filament / spool** modal (only pre-selecting an AMS slot when explicitly launched from a `+ Spoolman` quick button).

### 🐛 Fixed
- 🔍 **AMS Tray Discovery for Custom & Standalone AMS Units:** Updated `discoverAmsSlots` (`spoolman-library-card.js`) and `buildSafeDiagnostics()` (`spoolman-tabs-card.js`) to honor manual `amsTrayEntities` overrides and standalone `sensor.ams*_tray_*` entities.

---

## [1.4.1] - 2027-01-01 ([#8](https://github.com/EvertJob/BambuSpool/issues/8))

### 🛠️ Improved
- 📊 **Up-to-Date Diagnostics & Help JSON Export:** Updated `VERSION` (`1.4.1`), `buildSafeDiagnostics()`, `custom_elements_registered` (`spoolman-stl-viewer`, `bambu-flow-builder`), appearance/flow settings, flow node/edge counts, and per-printer custom sensor override counts (strictly privacy-safe).

### 🐛 Fixed
- 🔌 **Save Settings & AMS Actions Without an MQTT Broker:** Added the `bambuspool/sync` WebSocket command so saving settings (including Spoolman Server URL), assigning/clearing AMS slots, and updating drying/print logs persist directly to Home Assistant storage without failing if no MQTT broker is configured (MQTT publishing remains best-effort when available).

---

## [1.4.0] - 2027-01-01 ([#7](https://github.com/EvertJob/BambuSpool/issues/7))

### ✨ New
- 🧵 **Create Filaments & Spools in Spoolman:** Added a **New filament / spool** modal in the **Filaments** tab (`spoolman-library-card.js`) backed by new WebSocket commands (`bambuspool/spoolman_catalog`, `bambuspool/create_spool`) and the `bambuspool.create_spool` Home Assistant service.
- 📥 **Import Directly from AMS Slots:** Pre-fills material, filament name, hex color, nozzle/bed temperatures, weight/remaining %, and RFID tag ID directly from any loaded AMS tray sensor — plus a **`+ Spoolman`** quick button on unlinked AMS slots in the **Printers** tab.
- 🔎 **Spoolman External DB & Multi-Spool Creation:** Search Spoolman's built-in External Filament Database for 1-click autofill, pick an existing filament, or enter fields manually, create `1–10` spools at once, and optionally assign the first spool straight to an AMS slot.
- 🌍 **Fully Translated:** Added translations for all new filament/spool creation controls across all 12 supported languages.

---

## [1.3.0] - 2027-01-01 ([#5](https://github.com/EvertJob/BambuSpool/issues/5), [#6](https://github.com/EvertJob/BambuSpool/issues/6))

### ✨ New
- 🔀 **Visual Bambu Lab Flow Builder (`custom:bambu-flow-builder`):** Drag-and-drop automation builder powered by a built-in backend flow engine (`flow_engine.py`) with Bambu Lab triggers (Print Status, Progress & Layers, AMS/HMS Alerts), logic/filter nodes (RBE, If/Else, Delay/Cooldown), action nodes (HA Notify + Camera Snapshot, Discord/Telegram Webhooks, HA Service Call, Debug Console), an extensive template variable menu, and a live Bambu Event Simulator.
- 🌍 **8 New Languages (12 Total):** Added full frontend & Home Assistant config-flow translations for **Spanish (`es`)**, **Italian (`it`)**, **Polish (`pl`)**, **Portuguese (`pt`)**, **Czech (`cs`)**, **Simplified Chinese (`zh-Hans`)**, **Swedish (`sv`)**, and **Turkish (`tr`)** alongside `en`, `nl`, `de`, and `fr`.
- 🎨 **Appearance & Layout Settings:** Reorder or hide workspace tabs, switch between predefined Desktop/Mobile layout presets, adjust UI scaling, configure printer grid columns, stack or place printer cards side-by-side, and control printer image visibility per device (**Everywhere**, **Desktop only**, or **Mobile only**).
- 🧩 **Visual Card Editors Everywhere:** Added full Home Assistant UI visual editors for all standalone cards (`spoolman-tabs-card`, `spoolman-library-card`, `spoolman-drying-chart`, `spoolman-stl-viewer`, and `bambu-flow-builder`).
- 🎛️ **Manual Printer & AMS Sensor Overrides:** Automatically detects printer and AMS entities while allowing manual overrides for every printer and AMS sensor under **Settings → Printers → Sensors**.

### 🛠️ Improved
- ⏱️ **Total Print Hours Display:** Displays each printer's total print hours directly next to the printer name in the header.
- 🔔 **Flow Notifications Toggle:** Added an enable/disable eye toggle for Flow Builder notifications under **Settings → Notifications**.
- 💨 **Drying Tab Icon:** Updated the Drying tab icon to `mdi:air-humidifier`.

### 🐛 Fixed
- 🔧 **Total Usage & Sensor Detection:** Resolved cases where printer total usage could read `0.0` due to localized sensor entity names by making all printer & AMS sensors configurable with automatic fallback detection.
- ⚙️ **Settings Modal Stability:** Fixed an issue where the Settings modal could fail to open after configuration updates.

---

## [1.2.0] - 2027-01-01 ([#4](https://github.com/EvertJob/BambuSpool/issues/4))

### ✨ New
- 🧊 **Local 3D Model Viewer (`.STL` & `.3MF`):** Added a built-in WebGL 3D viewer (`custom:spoolman-stl-viewer` and **3D Viewer** tab) running 100% locally in your browser with drag/drop loading, 360° orbit, pan, zoom, wireframe, build plate grid, and auto-spin.
- 🎨 **Spoolman Color Preview & Search:** Preview any `.STL`/`.3MF` model directly in your Spoolman spool colors with live spool search (`#id`, brand, material, color).
- ⏱️ **Print Time, Weight & Cost Estimation:** Calculates model dimensions, solid volume, triangle count, estimated weight, filament cost, and estimated print time (or reads slicer print time from `.3MF` metadata).
- 📐 **Smart CAD Measurements & Auto-Circle Snap:** Distance (2 pts with `ΔX / ΔY / ΔZ`), 1-click/3-pt Circle Diameter with automatic circle/hole edge detection, Polygon Area (3+ pts), Angle (3 pts), Smart Snap (circle centers, vertices, edge midpoints), and custom measurement names persisted across 3D overlay, IndexedDB cache, and PDF export.
- 📄 **Technical Drawing PDF Export:** Generate a 1-click A4 landscape technical drawing PDF with Front, Right, Top, and Isometric views, overall dimensions, model stats, and custom measurements.
- 💾 **Recent Models Cache:** Loaded `.STL`/`.3MF` models and their measurements are cached locally in IndexedDB for instant reopening.
- 🧩 **Visual Card Editor:** Full Home Assistant Lovelace UI editor (`spoolman-stl-viewer-editor`) with full-width (`columns: full`) grid support.

### 🛠️ Improved
- 🖥️ **Full-Viewport 3D Layout:** Optimized the 3D viewer layout so both the canvas and side panel fit cleanly within the viewport without page scrolling.
- 🌍 **Multi-Language i18n:** Complete translations (`nl`, `en`, `de`, `fr`) for all 3D Viewer, Smart Snap, measurement, and PDF labels.

---

## [1.1.0] - 2027-01-01 ([#1](https://github.com/EvertJob/BambuSpool/issues/1), [#2](https://github.com/EvertJob/BambuSpool/issues/2), [#3](https://github.com/EvertJob/BambuSpool/issues/3))

### ✨ New
- 🎨 **Custom Printer Colors:** Pick a dedicated color per printer under **Settings → Printers**, automatically applied to printer badges across **History**, **Drying**, and **Filaments**.
- 🗑️ **Safe Printer Deletion (4-Step Confirmation & 48h Recovery):** Added a delete option per printer with 4 confirmation steps (typing both the exact printer name and a 6-character security code) plus a **48-hour recovery** trash section.
- 🙈 **Hide Archived Spools:** Added a setting under **Connection & Display** (*disabled by default*) to hide archived spools in the filament library.
- ✏️ **Rename Print Jobs:** Added a pencil icon next to the print title in the detail popup to rename any job inline and save it across all linked spools in `spool_log`.

### 🛠️ Improved
- 🌍 **Full Multi-Language Support (`nl`, `en`, `de`, `fr`):** All backend push notifications (`manager.py`) and remaining frontend UI labels, tooltips, status messages, print details, and nozzle/skipped-object chips now follow your selected language ([#1](https://github.com/EvertJob/BambuSpool/issues/1), thanks to `@CoatsyJnr`).
- 🛡️ **Workspace Hygiene:** Updated `.gitignore` to keep local agent rules out of the repository.

### 🐛 Fixed
- 🔧 **`this._renderDrying is not a function`:** Fixed an error when saving settings by calling `this._renderDrySessions()`.
- 🔍 **History Printer Filter:** The dynamically populated printer dropdown now uses the localized `all_printers` label.

---

## [1.0.2] - 2027-01-01

### 🛠️ Improved & Fixed
- 🌍 **Complete UI & Popup Translations ([#1](https://github.com/EvertJob/BambuSpool/issues/1)):** Translated all remaining status pills (`Connected`, `Installed`, `Unknown`, `Not installed`, `No printers`), printer settings fields, MQTT empty states, and the Spool/Print detail popup into English, German, French, and Dutch (thanks to `@CoatsyJnr`).

---

## [1.0.1] - 2027-01-01

### 🛠️ Improved & Fixed
- 🌍 **Full English / i18n UI Support ([#1](https://github.com/EvertJob/BambuSpool/issues/1)):** Translated all remaining UI strings (Settings modal, Print History, Drying Sessions, Printer cards, and Help tab) into English, German, French, and Dutch, and fixed instant UI refresh when changing language (thanks to `@CoatsyJnr`).
- 🆘 **Help & Support Tab:** Renamed Diagnostics to Help with direct links to GitHub and issue reporting (including Diagnostic JSON instructions).
- ⏱️ **HMS Error Debounce:** Added a 10s debounce + 5m cooldown for HMS/print error notifications to prevent transient sensor blips from spamming alerts.
- 🔄 **Automatic Frontend Cache-Busting:** Panel and card modules now append file `mtime` to `?v=`.

---

## [1.0.0] - 2027-01-01

### ✨ New
- 🚀 **Initial Public Release:** Complete Bambu Lab, Spoolman, AMS, Drying Chart, Print History, and optional ESP32 SpoolmanScale integration for Home Assistant & HACS.
