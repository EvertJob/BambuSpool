<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.svg">
    <img alt="BambuSpool Logo" src="images/logo.svg" width="520">
  </picture>
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-16a34a?style=for-the-badge">
  <img alt="HACS" src="https://img.shields.io/badge/HACS-Ready-0ea5e9?style=for-the-badge">
  <img alt="Home Assistant" src="https://img.shields.io/badge/Home%20Assistant-2024.8%2B-41bdf5?style=for-the-badge&logo=homeassistant&logoColor=white">
  <img alt="Languages" src="https://img.shields.io/badge/i18n-NL%20%7C%20EN%20%7C%20DE%20%7C%20FR-f97316?style=for-the-badge">
  <img alt="License" src="https://img.shields.io/badge/license-GPLv3-64748b?style=for-the-badge">
</p>

<p align="center">
  <b>The complete filament, AMS, drying &amp; print-history hub connecting Bambu Lab printers, Spoolman, and optional ESP32 NFC/load-cell scales inside Home Assistant.</b><br>
  <i>Zero YAML required · Auto-registered sidebar panel · Multi-color &amp; runout failover deduction · Live AMS drying charts</i>
</p>

---

## Table of Contents / Inhoudsopgave
1. [Architecture — Who Does What?](#architecture--who-does-wat--wie-doet-wat)
2. [Nederlandse Uitleg — Wie doet wat?](#nederlands--wie-doet-wat-in-het-systeem)
3. [Key Features](#key-features)
4. [Supported Bambu Lab Printers & AMS Units](#supported-bambu-lab-printers--ams-units)
5. [Screenshots](#screenshots)
6. [Installation (HACS & Manual)](#installation)
7. [Configuration & First-Time Setup](#configuration--first-time-setup)
8. [Using Individual Lovelace Cards](#using-individual-lovelace-cards)
9. [MQTT Protocol (Optional ESP32 Scale)](#mqtt-protocol-optional-esp32-scale)
10. [Troubleshooting & Privacy-Safe Diagnostics Export](#troubleshooting--privacy-safe-diagnostics-export)

---

## Architecture — Who Does What? / Wie doet wat?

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

## Nederlands — Wie doet wat in het systeem?

BambuSpool verbindt vier losse werelden tot één naadloos geheel in Home Assistant, zonder dat je zelf YAML-automatiseringen, helpers of Lovelace-resources hoeft aan te maken:

1. **Bambu Lab Integratie (`ha-bambulab`) — *De ogen en oren op de printer***
   Leest realtime uit wat elke Bambu-printer doet: printstatus (`running`, `pause`, `finish`, `failed`), laagopbouw, nozzle-/bed-/kamertemperatuur (actueel én doel), welk AMS-slot op dit moment in de extruder zit, de 3D-coverafbeelding van het model, HMS-foutmeldingen en (op AMS 2 Pro / AMS HT) de live droogtemperatuur en luchtvochtigheid.
2. **Spoolman Server — *De centrale voorraadadministratie***
   Bewaart al je filamentrollen met ID, merk, materiaal, kleurcode, aanschafprijs, start-/tarragewicht en archiefstatus. BambuSpool praat rechtstreeks met de Spoolman REST API (`/api/v1/...`), waardoor een aparte Spoolman-integratie in Home Assistant niet eens verplicht is (maar wel ondersteund wordt als je die al hebt).
3. **BambuSpool (`custom_components/bambuspool`) — *Het brein én het dashboard***
   * **Tijdens het printen:** Controleert elke 30 seconden welk AMS-slot actief print en slaat direct een lokale kopie op van de 3D-printafbeelding (`/local/bambuspool_covers/...`), zodat oude prints in je geschiedenis altijd hun eigen afbeelding behouden.
   * **Multi-color & leegloop-failover:** Raakt rol #27 halverwege een print leeg en schakelt de AMS automatisch over naar rol #28 in Slot 2? Of print je met 3 kleuren tegelijk? BambuSpool verdeelt het verbruikte gewicht na afloop naar rato over alle gebruikte spoelen en boekt dit automatisch af in Spoolman.
   * **Mislukte prints:** Wordt een print op 42% afgebroken? Dan verschijnt hij netjes met badge `Mislukt 42%` in de printgeschiedenis en wordt (indien ingeschakeld) alleen 42% van het filamentgewicht afgeboekt.
   * **Droogsessies & langetermijn-grafieken:** Zodra een AMS-droogsessie start, slaat BambuSpool elke 2 minuten temperatuur (`°C`) en luchtvochtigheid (`%RH`) op bij de sessie en koppelt alle aanwezige spoelen. Daardoor kun je ook na 6+ maanden het volledige droogverloop terugzien, zowel in het tabblad **Droogsessies** als door op een spoel op **Laatst gedroogd** te klikken.
   * **Niet-destructief archiveren:** Is een rol onder de 5 gram gekomen? Dan kun je hem vanuit de spoelpopup archiveren. Hij wordt **nooit verwijderd**, zodat historische prints en kostenberekeningen intact blijven en de spoel met een `Archief`-badge herkenbaar blijft.
4. **MQTT & Optionele ESP32 Weegschaal (`SpoolmanScale`) — *Fysiek wegen & direct toewijzen***
   Heb je een ESP32-weegschaal met NFC-lezer? BambuSpool stuurt automatisch jouw ingestelde printernamen (*Naam op weegschaal*) en actieve AMS-sloten naar de weegschaal. Leg een rol op de weegschaal, kies het AMS-slot op het display en BambuSpool koppelt de rol direct in Home Assistant. Heb je géén weegschaal? Geen probleem: klik op een AMS-slot of spoel in BambuSpool en kies **Laad in AMS**.

---

## Key Features

* **1-Click Sidebar Dashboard (`/bambuspool`)** — Automatically adds a responsive full-width panel to the Home Assistant sidebar (optional; cards can also be placed on any existing Lovelace dashboard).
* **Built-in 14-Model Bambu Lab Database** — Automatic serial-prefix detection, capability awareness (enclosure door, heated/monitored chamber, dual nozzle), and positioned live temperature/progress/light overlays on printer visuals.
* **Smart Hardware & Safety Alerts** — Instant visual banners and mobile notifications for:
  * **HMS & Print Errors**
  * **Abrasive Filament (CF / GF / Glow) loaded on a Stainless Steel nozzle**
  * **Insufficient filament on active spool at print start**
  * **Low-stock threshold reached after print deduction**
  * **Enclosure door open & Per-printer maintenance interval (kg printed since last reset)**
* **Interactive Print History & Cost Tracking** — Grouped 1-row-per-print table with zoomable 3D model snapshots, automatic cost calculation using Home Assistant's native currency (`hass.config.currency`), and drill-down popups with back-stack navigation (`Print Details` -> `Used Spool` -> `Drying History`).
* **Reusable Live & Historical Drying Charts** — Dual-axis SVG chart (`°C` left axis, `%RH` right axis) with hover/touch tooltips, live updates during active drying, and persistent storage independent of Home Assistant's short-term `recorder` purge window.
* **Multi-Language UI** — Built-in translations for **English (`en`)**, **Nederlands (`nl`)**, **Deutsch (`de`)**, and **Français (`fr`)** (follows Home Assistant language automatically or manual override in Settings).
* **Local 3D Model Viewer (`.STL` & `.3MF`)** — Built-in WebGL 3D inspector (`custom:spoolman-stl-viewer` & **3D Viewer** tab) running 100% locally in your browser with Spoolman spool color preview & search, volume/weight/cost & print time estimation, IndexedDB recent models cache, Smart Snap CAD measurements (Distance with `ΔX/ΔY/ΔZ`, 1-click Circle Diameter & auto-center snap, Area, Angle, custom measurement names), and 1-click A4 Technical Drawing PDF export.
* **Privacy-Safe JSON Diagnostics Export** — Built-in 1-click **Copy JSON / Download JSON** in Settings (plus Home Assistant's native integration diagnostics) that automatically redacts URLs, IP addresses, serial numbers, and personal notify device names.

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

| Printers & Live AMS Highlighting | Spoolman Filament Library |
| :---: | :---: |
| ![Printers Overview](docs/screenshots/01-printers-overview.jpg) | ![Filament Library](docs/screenshots/02-filament-library.jpg) |

| Print History & Multi-Spool Details | Active & Historical Drying Charts |
| :---: | :---: |
| ![Print History](docs/screenshots/03-print-history.jpg) | ![Drying Sessions](docs/screenshots/04-drying-sessions.jpg) |

| Spool & Print Detail Popup | Tabbed Settings, Live MQTT & Diagnostics |
| :---: | :---: |
| ![Spool Detail Popup](docs/screenshots/05-spool-detail-popup.jpg) | ![Settings Modal](docs/screenshots/06-settings-modal.jpg) |

| Local 3D Model Viewer & Smart Measurements |
| :---: |
| ![3D Model Viewer](docs/screenshots/07-3d-model-viewer.jpg) |

---

## Installation

### Prerequisites
1. **Home Assistant** `2024.8.0` or newer.
2. **[ha-bambulab](https://github.com/greghesp/ha-bambulab)** installed and configured for at least one Bambu Lab printer.
3. **[Spoolman](https://github.com/Donkie/Spoolman)** running on your network or as a Home Assistant Add-on (default port `7912`).
4. **MQTT Integration** enabled in Home Assistant (used for instant UI settings sync and optional ESP32 scale communication).

### Option A: Install via HACS (Recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=EvertJob&repository=BambuSpool&category=integration)

1. Open **HACS** in Home Assistant.
2. Search for **BambuSpool** under **Integrations** (or click the **⋮** menu top-right -> **Custom repositories** -> add your GitHub URL with category **Integration**).
3. Click **Download** (`v1.0.0`).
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

All frontend web components are registered automatically when BambuSpool loads — no manual Lovelace resources required. If you prefer embedding them inside your own dashboard instead of (or in addition to) the sidebar panel:

```yaml
# Full 4-tab BambuSpool workspace card
type: custom:spoolman-tabs-card
filaments_cards:
  - type: custom:spoolman-library-card
```

```yaml
# Standalone searchable & filterable Spoolman inventory table
type: custom:spoolman-library-card
```

```yaml
# Standalone 3D .STL / .3MF model viewer with Spoolman spool colors, smart measurements & PDF drawing export
type: custom:spoolman-stl-viewer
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

Need help or opening a GitHub Issue?
1. Open **BambuSpool -> ⚙️ Settings -> Help**.
2. Click **Copy JSON** or **Download JSON** (or use **Settings -> Devices & Services -> BambuSpool -> ⋮ -> Download diagnostics**).
3. Attach the JSON to your GitHub issue. All private fields (Spoolman URLs, scale hostnames/IPs, printer serial prefixes, and notification targets) are automatically redacted (`[REDACTED]`).

---

## License

Released under the [GNU General Public License v3.0 (GPLv3)](LICENSE).
