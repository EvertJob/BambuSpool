<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.svg">
    <img alt="BambuSpool Logo" src="images/logo.svg" width="520">
  </picture>
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.4.5-16a34a?style=for-the-badge">
  <img alt="HACS" src="https://img.shields.io/badge/HACS-Ready-0ea5e9?style=for-the-badge">
  <img alt="Home Assistant" src="https://img.shields.io/badge/Home%20Assistant-2024.8%2B-41bdf5?style=for-the-badge&logo=homeassistant&logoColor=white">
  <img alt="Languages" src="https://img.shields.io/badge/i18n-12%20Languages-f97316?style=for-the-badge">
  <img alt="License" src="https://img.shields.io/badge/license-GPLv3-64748b?style=for-the-badge">
</p>

<p align="center">
  <b>The complete filament, AMS, drying &amp; print-history hub connecting Bambu Lab printers, Spoolman, and optional ESP32 NFC/load-cell scales inside Home Assistant.</b><br>
  <i>Zero YAML required · Auto-registered sidebar panel · Multi-color &amp; runout failover deduction · Live AMS drying charts</i>
</p>

---

## Table of Contents
1. [Architecture — Who Does What?](#architecture--who-does-what)
2. [Key Features](#key-features)
3. [Local 3D Model Viewer (.STL & .3MF)](#local-3d-model-viewer-stl--3mf)
4. [Supported Bambu Lab Printers & AMS Units](#supported-bambu-lab-printers--ams-units)
5. [Screenshots](#screenshots)
6. [Installation (HACS & Manual)](#installation)
7. [Configuration & First-Time Setup](#configuration--first-time-setup)
8. [Using Individual Lovelace Cards](#using-individual-lovelace-cards)
9. [MQTT Protocol (Optional ESP32 Scale)](#mqtt-protocol-optional-esp32-scale)
10. [Troubleshooting & Privacy-Safe Diagnostics Export](#troubleshooting--privacy-safe-diagnostics-export)

---

## Architecture — Who Does What?

<p align="center">
  <img alt="BambuSpool System Architecture" src="images/architecture.svg" width="940">
</p>

**BambuSpool** acts as the central bridge in Home Assistant so each part of your 3D-printing setup stays clean, modular, and focused on a single job:

| Component | Required? | Role in the Ecosystem ("Who does what") |
| :--- | :---: | :--- |
| **1. Bambu Lab Integration (`ha-bambulab`)** | **Yes** | Connects to your Bambu Lab printer(s) over LAN or Bambu Cloud. Exposes live print status, progress, print weight, active AMS tray (`active` / `in_extruder`), nozzle/bed/chamber temperatures, 3D cover thumbnail, HMS/door sensors, and AMS 2 Pro / AMS HT drying telemetry. |
| **2. Spoolman Server (`:7912`)** | **Yes** | Your single source of truth for filament inventory: vendors, materials, color hex codes, purchase prices, spool tare weights, remaining grams, NFC tag UIDs, and archived spools. |
| **3. BambuSpool (`bambuspool` — this integration)** | **Yes** | **The brain & UI inside Home Assistant.** Auto-discovers your Bambu printers & AMS slots, links Spoolman spools to AMS trays, tracks active slots every 30s during multi-color or failover prints, deducts exact grams from Spoolman when a print finishes (or proportionally on failure), snapshots 3D print cover images, records AMS drying temperature/humidity curves, sends smart alerts, and renders the full **BambuSpool** sidebar app. |
| **4. MQTT Broker (e.g. Mosquitto)** | **Yes** | Real-time local message bus used to synchronize dashboard settings, instant AMS slot assignments, and live ESP32 scale telemetry (`spoolmanscale/#`). Includes a built-in nested **Live MQTT Monitor** in Settings. |
| **5. ESP32 Scale (`SpoolmanScale`)** | *Optional* | Physical load-cell + NFC reader scale. Weighs a spool, updates Spoolman, dynamically receives your custom printer names from BambuSpool (`ams/registry`), and lets you assign a weighed spool directly to an AMS slot from the scale's screen (`ams/assign`). *Without a scale, you simply assign spools to AMS slots with one click in the BambuSpool UI.* |

---

## Key Features

* **1-Click Sidebar Dashboard (`/bambuspool`)** — Automatically adds a responsive full-width panel to the Home Assistant sidebar (optional; cards can also be placed on any existing Lovelace dashboard).
* **Built-in 14-Model Bambu Lab Database & Bundled Visuals** — Automatic serial-prefix detection, capability awareness (enclosure door, heated/monitored chamber, dual nozzle), bundled default studio images for all 14 printer models (`custom_components/bambuspool/www/models/`), and positioned live temperature/progress/light overlays.
* **Smart Hardware & Safety Alerts** — Instant visual banners and mobile notifications for:
  * **HMS & Print Errors**
  * **Abrasive Filament (CF / GF / Glow) loaded on a Stainless Steel nozzle**
  * **Insufficient filament on active spool at print start**
  * **Low-stock threshold reached after print deduction**
  * **Enclosure door open & Per-printer maintenance interval (kg printed since last reset)**
* **Interactive Print History & Cost Tracking** — Grouped 1-row-per-print table with zoomable 3D model snapshots, automatic cost calculation using Home Assistant's native currency (`hass.config.currency`), and drill-down popups with back-stack navigation (`Print Details` -> `Used Spool` -> `Drying History` -> `AMS Slot History` with 1-click **Load in AMS**).
* **Reusable Live & Historical Drying Charts** — Dual-axis SVG chart (`°C` left axis, `%RH` right axis) with hover/touch tooltips, live updates during active drying, and persistent storage independent of Home Assistant's short-term `recorder` purge window.
* **Multi-Language UI (12 Languages)** — Built-in translations for **English (`en`)**, **Nederlands (`nl`)**, **Deutsch (`de`)**, **Français (`fr`)**, **Español (`es`)**, **Italiano (`it`)**, **Polski (`pl`)**, **Português (`pt`)**, **Čeština (`cs`)**, **简体中文 (`zh-Hans`)**, **Svenska (`sv`)**, and **Türkçe (`tr`)** (follows Home Assistant language automatically or manual override in Settings).
* **Visual Bambu Lab Flow Builder (`custom:bambu-flow-builder`)** — Built-in Node-RED-style visual automation editor with Bambu Lab triggers (Print Status, Progress & Layers, AMS/HMS alerts), logic/filter nodes (RBE, If/Else, Delay/Cooldown), action nodes (HA Notify with camera snapshot, Discord/Telegram webhooks, HA Service Call, Debug Console), a rich template variable menu, a live Bambu Event Simulator, and an optional enable/disable toggle under **Settings -> Notifications**.
* **Customizable Tabs, Appearance & Layout Presets** — Reorder or hide workspace tabs, switch between desktop/mobile presets, adjust UI scaling, configure printer column counts, stack or side-by-side printer cards, and toggle printer images per device (**Everywhere**, **Desktop only**, or **Mobile only**).
* **Manual Printer & AMS Sensor Overrides** — Automatically detects printer and AMS entities while allowing manual overrides for any printer or AMS sensor under **Settings -> Printers -> Sensors**, plus total print hours displayed next to each printer name.
* **Create Filaments & Spools Directly in Spoolman** — Add new brands, filaments, and `1–10` spools directly from the **Filaments** tab or via the **`+ Spoolman`** quick button on unlinked AMS slots. Supports importing live data from an **AMS slot** (material, color, temperatures, weight/remaining %, RFID tag), searching **Spoolman's External Database**, duplicating an existing filament, or manual entry — with optional 1-click assignment to an AMS slot (`bambuspool.create_spool`).
* **Local 3D Model Viewer (`.STL` & `.3MF`)** — Built-in WebGL 3D inspector (`custom:spoolman-stl-viewer` & **3D Viewer** tab) running 100% locally in your browser with Spoolman spool color preview & search, volume/weight/cost & print time estimation, **remaining spool weight sufficiency check**, IndexedDB recent models cache, Smart Snap CAD measurements (Distance with `ΔX/ΔY/ΔZ`, 1-click Circle Diameter & auto-center snap, Area, Angle, custom measurement names), and 1-click A4 Technical Drawing PDF export.
* **Privacy-Safe JSON Diagnostics Export** — Built-in 1-click **View JSON / Copy JSON / Download JSON** in Settings (plus Home Assistant's native integration diagnostics) that automatically redacts URLs, IP addresses, serial numbers, Developer Mode credentials, and personal notify device names.
* **Primary & External Camera Support** — Automatically links built-in printer cameras (`camera.<prefix>_camera`) and lets you assign an additional external Home Assistant `camera.*` entity per printer with a live multi-camera popup.
* **Read-Only Climate Sensors (Printer & Spool/Box)** — Assign optional temperature and humidity `sensor.*` entities per printer (displayed as a live chip) and per spool or airtight storage box (with bulk **Apply to same location / prefix** actions and library badges).
* **Opt-In Developer Mode (LAN-Only MQTT) Filament Sync** — Behind **Settings -> Connection & Status -> Advanced**, optionally sync Spoolman filament metadata (material profile, RGBA color, nozzle temperatures) directly to a LAN-mode printer's AMS slot (`bambuspool.sync_spool_to_ams`) with built-in safety guards for `RUNNING`, `DRYING`, and official Bambu RFID tags.

---

## Local 3D Model Viewer (`.STL` & `.3MF`)

BambuSpool includes a zero-dependency **WebGL 3D Model Viewer** (`custom:spoolman-stl-viewer` and the **3D Viewer** tab) that runs **100% locally inside your browser** — your `.stl` and `.3mf` files are never uploaded to any external server.

<p align="center">
  <img alt="BambuSpool 3D Model Viewer" src="docs/screenshots/07-3d-model-viewer.jpg" width="940">
</p>

### Highlights
* **Pure Local WebGL Rendering:** Drag-and-drop `.stl` (binary & ASCII) or `.3mf` files directly into Home Assistant with smooth 360° orbit, pan, zoom, wireframe toggle, build-plate grid fit check, and auto-spin.
* **Live Spoolman Color Preview:** Search your Spoolman inventory (`#id`, brand, material, or color name like `white`) and preview the 3D model in your actual filament color — or pick any custom color.
* **Print Estimates & `.3MF` Slicer Metadata:** Automatically computes model dimensions (`X × Y × Z mm`), solid volume, triangle count, estimated weight, filament cost (using your Spoolman spool price & density), and estimated print time (or extracts exact slicer print time & weight from `.3mf` metadata).
* **Smart CAD Measurements & Auto-Circle Snap:**
  * **Distance (2 pts):** Live preview line with total distance and `ΔX · ΔY · ΔZ` axis breakdown.
  * **Diameter (1-click / 3 pts):** Hovering near any circular hole or cylinder automatically detects the circle arc and calculates the circumcircle diameter (`Ø mm`) in a single click (with 3-point fallback).
  * **Smart Center / Vertex / Midpoint Snap:** Automatically snaps to circle centers (for effortless center-to-center hole measurements), sharp vertices, and edge midpoints with live visual indicators.
  * **Area (3+ pts) & Angle (3 pts):** Measure polygon surface areas (`mm²` / `cm²`) and angles (`°`).
  * **Custom Measurement Names:** Click the edit icon next to any measurement (`M1`, `M2`, ...) to give it a custom label.
* **1-Click Technical Drawing PDF Export:** Exports an A4 landscape technical drawing PDF containing **Front**, **Right**, **Top**, and **Isometric 3D** views, bounding dimensions, model stats, and all your custom measurements projected onto the drawing.
* **Recent Models Cache (IndexedDB):** Previously loaded models and their custom measurements are cached locally in your browser so you can reopen them in one click without re-selecting the file.

---

## Supported Bambu Lab Printers & AMS Units

| Series | Models Supported Out-of-the-Box | AMS Types Supported |
| :--- | :--- | :--- |
| **A-Series** | `A1 mini`, `A1`, `A2L` | `AMS Lite` (4 slots), External spool (`none`) |
| **P-Series** | `P1P`, `P1S`, `P2S` | `AMS` (4 slots), `AMS 2 Pro` (4 slots + drying), `AMS HT` (1 slot + drying), Multi-AMS (1–4 units) |
| **X-Series** | `X1`, `X1 Carbon (X1C)`, `X1E`, `X2D` | `AMS`, `AMS 2 Pro`, `AMS HT`, Multi-AMS (1–4 units) |
| **H-Series** | `H2S`, `H2D`, `H2D Pro`, `H2C` | `AMS 2 Pro`, `AMS HT`, Multi-AMS (1–4 units), Dual-nozzle indicator |

> **Tip:** Want to display real photos of your own printers instead of the built-in vector illustrations? Drop images into `/config/www/printers/` (e.g., `/config/www/printers/a1.jpg` or `/config/www/printers/models/<model_id>.jpg`) and BambuSpool will automatically render your live sensor overlays on top of them!

---

## Screenshots

| Printers & Live AMS Overview | Spool Detail & NFC / Print History |
| :---: | :---: |
| ![Printers Overview](docs/screenshots/01_bambuspool_overview.png) | ![Spool Detail Popup](docs/screenshots/02_spool_detail.png) |

| AMS Slot History (1-Click Reload) | Spoolman Filament Library |
| :---: | :---: |
| ![AMS Slot History](docs/screenshots/03_ams_slot_history.png) | ![Filament Library](docs/screenshots/04_tab_filaments.png) |

| Add Filament / Spool (AMS, External DB, Manual) | Print History & Cost Tracking |
| :---: | :---: |
| ![Add Filament](docs/screenshots/05_add_filament_modal.png) | ![Print History](docs/screenshots/06_tab_history.png) |

| Drying Sessions & Charts | Local 3D Model Viewer (.STL / .3MF) |
| :---: | :---: |
| ![Drying Sessions](docs/screenshots/07_tab_drying.png) | ![3D Model Viewer](docs/screenshots/08_tab_3d_viewer.png) |

| Visual Bambu Lab Flow Builder | Appearance & Layout Settings |
| :---: | :---: |
| ![Flow Builder](docs/screenshots/09_tab_flows.png) | ![Appearance Settings](docs/screenshots/11_settings_appearance.png) |

| Printers & Manual Sensor Mapping | Help & Direct Diagnostic JSON View |
| :---: | :---: |
| ![Sensor Mapping](docs/screenshots/13_settings_printers_sensors.png) | ![Help & View JSON](docs/screenshots/15_settings_help_json.png) |

---

## Installation

### Prerequisites
1. **[Home Assistant](https://www.home-assistant.io/)** `2024.8.0` or newer (with **[HACS](https://hacs.xyz/)** recommended for 1-click installation & updates).
2. **[Bambu Lab Integration (`ha-bambulab`)](https://github.com/greghesp/ha-bambulab)** — installed via HACS and configured for at least one Bambu Lab printer ([Documentation](https://docs.bambulab.ha.dev/) · [1-Click Open in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=greghesp&repository=ha-bambulab&category=integration)).
3. **[Spoolman](https://github.com/Donkie/Spoolman)** — running as a Docker container, standalone server, or as a Home Assistant App via **[Bytenoodle's Add-on Repository](https://github.com/bytenoodle/hassioaddon)** on default port `7912` ([1-Click Add App Repository](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbytenoodle%2Fhassioaddon)).
4. **[Home Assistant MQTT Integration](https://www.home-assistant.io/integrations/mqtt/)** ([1-Click Add MQTT](https://my.home-assistant.io/redirect/config_flow_start/?domain=mqtt)) + an MQTT broker such as the **[Mosquitto Broker Add-on](https://github.com/home-assistant/addons/tree/master/mosquitto)** ([1-Click Open Mosquitto App](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto)) — used for instant UI settings sync and optional ESP32 scale communication.
5. *(Optional)* **[SpoolmanScale (ESP32-S3 Scale)](https://github.com/Niko11111/SpoolmanScale)** — physical NFC + load-cell scale (see [ESP32 Scale Firmware](#esp32-scale-firmware-firmwarebin) below).

### Option A: Install via HACS (Recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=EvertJob&repository=BambuSpool&category=integration)

1. Open **HACS** in Home Assistant.
2. Search for **BambuSpool** under **Integrations** (or click the **⋮** menu top-right -> **Custom repositories** -> add your GitHub URL with category **Integration**).
3. Click **Download** (`v1.4.4`).
4. **Restart Home Assistant** once so the new Python domain `bambuspool` is registered.

### Option B: Manual Installation
1. Copy the `custom_components/bambuspool` folder into your Home Assistant `/config/custom_components/` directory.
2. Restart Home Assistant.

---

## Configuration & First-Time Setup

1. Go to **Settings -> Devices & Services -> + Add Integration**.
2. Search for **BambuSpool**.
3. Enter your **Spoolman Server URL** (e.g., `http://192.168.1.50:7912` or `http://localhost:7912`) — BambuSpool validates the `/api/v1/health` endpoint immediately.
4. Select your discovered **Bambu Lab Printers**, choose whether to display **BambuSpool** in the Home Assistant sidebar, and click **Submit**.
5. Open **BambuSpool** from the sidebar and click the **⚙️ Settings** icon (top-right):
   * **Connection & Status:** Verify green status pills (`Spoolman: Connected`, `Bambu Lab Integration: Installed`, and `Scale: Connected` if using an ESP32 scale).
   * **Printers:** Set each printer's dashboard name, short **Scale Name** (shown on the ESP32 scale screen), model, AMS type (`AMS Lite`, `AMS`, `AMS 2 Pro`, `AMS HT`, or `None`), and active AMS units.
   * **Notifications:** Pick one or more Home Assistant `notify.*` mobile devices from the multi-select dropdown and click **Test notification**.

---

## Using Individual Lovelace Cards

All frontend web components are registered automatically when BambuSpool loads — no manual Lovelace resources required — and **every card includes a full visual editor** in the Home Assistant dashboard UI. If you prefer embedding them inside your own dashboard instead of (or in addition to) the sidebar panel:

```yaml
# Full BambuSpool workspace card
type: custom:spoolman-tabs-card
filaments_cards:
  - type: custom:spoolman-library-card
```

```yaml
# Standalone searchable & filterable Spoolman inventory table
type: custom:spoolman-library-card
```

```yaml
# Standalone AMS live & historical drying chart
type: custom:spoolman-drying-chart
```

```yaml
# Standalone 3D .STL / .3MF model viewer with Spoolman spool colors, smart measurements & PDF drawing export
type: custom:spoolman-stl-viewer
```

```yaml
# Standalone visual Bambu Lab automation Flow Builder
type: custom:bambu-flow-builder
```

---

## ESP32 Scale Firmware (`firmware.bin`)

If you use the WT32-SC01 Plus ESP32-S3 filament scale with BambuSpool's AMS assignment & MQTT features:

1. **First install the official firmware:** Flash the official [SpoolmanScale](https://github.com/Niko11111/SpoolmanScale) firmware onto your ESP32-S3 scale first (via its web flasher) and connect it to your Wi-Fi network.
2. **Download [`firmware.bin`](firmware/firmware.bin):** Grab [`firmware/firmware.bin`](firmware/firmware.bin) from this repository (or from the [latest Release](https://github.com/EvertJob/BambuSpool/releases/latest)).
3. **Upload via the scale's web interface:** Open your scale's IP address in a browser, go to the **Firmware / OTA Update** section, and upload `firmware.bin`.
4. **Configure MQTT:** Enter your Home Assistant MQTT broker host, port (`1883`), username, and password in the scale's web interface.

---

## MQTT Protocol (Optional ESP32 Scale)

BambuSpool is 100% compatible with the `spoolmanscale` MQTT topic structure (customizable base prefix in Integration Options):

| Topic | Direction | Purpose |
| :--- | :---: | :--- |
| `spoolmanscale/scale/availability` | Scale -> HA | LWT online/offline status (`online` / `offline`). |
| `spoolmanscale/scale/telemetry` | Scale -> HA | JSON payload with live `weight_g`, `spool_id`, `ip`, `rssi`. |
| `spoolmanscale/scale/command` | HA -> Scale | Commands such as `{"cmd": "tare"}` from Settings. |
| `spoolmanscale/ams/registry` | HA -> Scale | Retained JSON list of enabled printers (`scaleName`), AMS units, and slot counts. |
| `spoolmanscale/ams/assign` | Scale/UI -> HA | Assigns `spool_id` to `printer` (`<prefix>_ams_<unit>`) and `ams_slot` (`1..4`). |
| `spoolmanscale/ams/state/<id>/<slot>` | HA -> Scale | Retained slot occupation state (`spool_id`, `weight_g`, `filament`, `color`). |

---

## Troubleshooting & Privacy-Safe Diagnostics Export

> 📖 Looking for answers? Check out the **[Complete FAQ & Wiki Guide](docs/FAQ.md)**!

Need help or opening a GitHub Issue?
1. Open **BambuSpool -> ⚙️ Settings -> Help**.
2. Click **Copy JSON** or **Download JSON** (or use **Settings -> Devices & Services -> BambuSpool -> ⋮ -> Download diagnostics**).
3. Attach the JSON to your GitHub issue. All private fields (Spoolman URLs, scale hostnames/IPs, printer serial prefixes, and notification targets) are automatically redacted (`[REDACTED]`).

---

## License

Released under the [GNU General Public License v3.0 (GPLv3)](LICENSE).
