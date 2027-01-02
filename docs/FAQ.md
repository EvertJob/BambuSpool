# BambuSpool — Complete FAQ & Wiki Guide

Welcome to the comprehensive **BambuSpool** FAQ & Troubleshooting Guide. Here you will find detailed answers to every common question about installation, Spoolman, Bambu Lab printers, AMS / AMS 2 Pro / AMS HT sensor mapping, filament creation, the 3D Viewer, the Flow Builder, optional ESP32 scales, and troubleshooting.

---

## Table of Contents
1. [Installation & Setup](#1-installation--setup)
2. [Printers, AMS Units & Sensor Mapping (AMS 2 Pro / Custom Names)](#2-printers-ams-units--sensor-mapping-ams-2-pro--custom-names)
3. [Spoolman Integration & Adding Filaments / Spools](#3-spoolman-integration--adding-filaments--spools)
4. [Automatic Filament Deduction & Print History](#4-automatic-filament-deduction--print-history)
5. [MQTT & Optional ESP32 Scale (SpoolmanScale)](#5-mqtt--optional-esp32-scale-spoolmanscale)
6. [Drying Sessions & Charts](#6-drying-sessions--charts)
7. [Visual Bambu Lab Flow Builder & Notifications](#7-visual-bambu-lab-flow-builder--notifications)
8. [Local 3D Model Viewer (.STL & .3MF)](#8-local-3d-model-viewer-stl--3mf)
9. [Dashboard Cards, Appearance & Languages](#9-dashboard-cards-appearance--languages)
10. [Troubleshooting & Privacy-Safe Diagnostics](#10-troubleshooting--privacy-safe-diagnostics)

---

## 1. Installation & Setup

### Q: What are the minimum requirements for BambuSpool?
- **Home Assistant:** `2024.8.0` or newer.
- **Bambu Lab Integration (`ha-bambulab`):** Installed via HACS and configured for at least one Bambu Lab printer (LAN Mode or Bambu Cloud).
- **Spoolman:** Running on your network (Docker, standalone, or Home Assistant App via Bytenoodle's Add-on Repository) on port `7912`.
- **MQTT Broker (Optional):** Only required if you use the physical **ESP32 SpoolmanScale**. Without MQTT, BambuSpool still saves all settings, AMS assignments, print logs, and drying logs directly in Home Assistant storage.

### Q: Do I need to add Lovelace resources manually?
**No.** When BambuSpool loads, it automatically registers all frontend modules and the `/bambuspool` sidebar panel. You only need to press **`Ctrl + F5`** (or clear the Companion App cache) after an update.

### Q: Why don't I see BambuSpool in the sidebar after installing?
1. Make sure you **restarted Home Assistant** after downloading BambuSpool in HACS.
2. Go to **Settings -> Devices & Services -> + Add Integration -> BambuSpool** and complete the setup wizard (make sure *"Show in sidebar"* is checked).
3. Hard-refresh your browser (`Ctrl + F5`).

---

## 2. Printers, AMS Units & Sensor Mapping (AMS 2 Pro / Custom Names)

### Q: My printer isn't showing up automatically. Why?
BambuSpool auto-discovers printers by looking for `ha-bambulab` entities ending in `_printstatus` / `_print_status` or `_printvoortgang` / `_print_progress`.
- Make sure `ha-bambulab` is installed, online, and not disabled.
- Check **Settings -> ⚙️ -> Printers** in BambuSpool to verify the printer is enabled.

### Q: My AMS 2 Pro / AMS HT slots show as `Empty` or `false` in diagnostics, or I can't see my AMS sensors in the dropdown!
In newer `ha-bambulab` versions—especially with **AMS 2 Pro**, **AMS HT**, or renamed devices—the AMS unit sometimes gets its **own device prefix** (e.g. `sensor.ams_2_pro_012345_tray_1`) instead of `sensor.<printer_prefix>_ams_1_tray_1`.

**How to fix it in 10 seconds:**
1. Open **BambuSpool -> ⚙️ Settings -> Printers**.
2. Expand **Sensors (auto / customize)** under your printer.
3. Use the **AMS 1 · AMS device / prefix** dropdown at the top of the AMS section to pick your AMS device (e.g. `ams_2_pro_...`) — BambuSpool will **automatically fill in all 4 tray slots** for that AMS!
4. Need to pick a completely custom sensor name? Every sensor dropdown now has **3 groups**: *This printer*, *AMS / Tray sensors*, and *All other entities* in Home Assistant, so **any entity can always be selected**.
5. Click **Save settings**.

### Q: My printer's total filament usage (`kg`) shows `0.0` even though I printed a lot!
`ha-bambulab` exposes this sensor in your Home Assistant language (e.g. `sensor.<prefix>_totaalgebruik` in Dutch or `sensor.<prefix>_total_usage` in English). If your entity has a slightly different name:
1. Open **Settings -> Printers -> Sensors (auto / customize)**.
2. Select your exact usage entity under **Total usage**.
3. Click **Save settings**.

### Q: Do I need to copy printer images into `/config/www/printers/` manually?
**No!** Since **v1.4.4**, all 14 Bambu Lab printer model images (`a1_mini`, `a1`, `a2l`, `p1p`, `p1s`, `p2s`, `x1`/`x1c`, `x1e`, `x2d`, `h2s`, `h2d`, `h2d_pro`, `h2c`) are bundled directly inside `custom_components/bambuspool/www/models/` and served automatically via `/bambuspool_static/models/`.

---

## 3. Spoolman Integration & Adding Filaments / Spools

### Q: How do I add a new filament or spool to Spoolman from BambuSpool?
Open the **Filaments** tab and click **+ New filament / spool**. You have **4 ways** to add spools (all saved directly in **Spoolman**):
1. **From AMS slot:** Reads any physically loaded tray in your printer's AMS (`material`, `name`, `hex color`, `nozzle/bed temp`, `weight` / `remaining %`, and `RFID tag_uid` if present) and pre-fills the form!
2. **Spoolman DB:** Search Spoolman's built-in External Filament Database (hundreds of brands like Bambu Lab, Polymaker, eSUN, Prusament) for 1-click autofill.
3. **Existing filament:** Pick a filament already in your Spoolman library and add `1–10` extra spools.
4. **Manual:** Enter brand (existing or new), material, color, weight, tare, density, price, temperatures, location, and comment.

### Q: Why does "From AMS slot" say "No loaded AMS slots found" even though there are spools in my AMS?
1. Make sure your AMS tray sensors are detected or manually mapped under **Settings -> Printers -> Sensors -> AMS 1 · AMS device / prefix** (see [Section 2](#2-printers-ams-units--sensor-mapping-ams-2-pro--custom-names)).
2. Check in Home Assistant **Developer Tools -> States** that the tray sensor's state is not `Empty` or `unavailable`.

### Q: Can I create multiple identical spools at once?
**Yes.** Set **Number of spools** (`1–10`) in the **New filament / spool** modal.

### Q: Will a newly created spool automatically be assigned to an AMS slot?
By default, **Assign directly to AMS slot** is set to **"Do not assign yet"**. You can optionally select a target AMS slot in the dropdown, or click the **`+ Spoolman`** quick button directly on an unlinked AMS slot on the **Printers** tab.

### Q: Spoolman shows "Offline" or `0` spools. What should I check?
1. Verify your **Spoolman Server URL** in **Settings -> Connection & Status** (must include `http://` and port `:7912`, e.g. `http://192.168.1.50:7912`).
2. Make sure Home Assistant can reach that IP/port on your local network (test `<Spoolman_URL>/api/v1/health` in a browser).
3. Click the **Refresh** icon in the **Filaments** tab.

---

## 4. Automatic Filament Deduction & Print History

### Q: How does BambuSpool know which AMS slot was used during a multi-color or runout print?
Every 30 seconds during an active print, BambuSpool checks which AMS tray has `active: true` or `in_extruder: true` and records the active spool(s). When the print finishes, it deducts the exact filament weight from the linked Spoolman spool(s).

### Q: What happens if a print fails or is cancelled?
- If **Deduct on failed/cancelled print** is enabled in **Settings -> Notifications**, BambuSpool deducts the **proportional weight** based on the print progress percentage at the moment of failure.
- If disabled, nothing is deducted on failed prints.

### Q: How is the print cost calculated?
BambuSpool uses the spool's purchase price and initial weight from Spoolman (`(used_grams / initial_grams) * spool_price`) and formats it in your Home Assistant currency (`hass.config.currency`, e.g., `EUR` or `USD`).

### Q: Can I see which spools were previously loaded in a specific AMS slot?
**Yes!** Open any AMS slot (or spool linked to an AMS slot) and click the **AMS slot badge** at the top-left of the popup (e.g. `Bambu Lab A1 · AMS Lite Slot 3`). You will see the complete history of spools that have been in that slot, and you can click **Load in AMS** on any row to reload a previous spool into that slot in 1 click.

### Q: Can the same physical spool be active in two AMS slots at once?
**No.** When you assign a spool to a new AMS slot, BambuSpool automatically removes it from any previous AMS slot so each physical spool can only occupy one slot at a time.

---

## 5. MQTT & Optional ESP32 Scale (SpoolmanScale)

### Q: Do I HAVE to set up an MQTT broker to use BambuSpool?
**No!** Since **v1.4.1**, saving settings, changing your Spoolman URL, assigning/clearing AMS slots, and updating logs all persist directly inside Home Assistant via `bambuspool/sync`. MQTT is only needed if you use an external **ESP32 SpoolmanScale**.

### Q: What is SpoolmanScale and how does it work with BambuSpool?
[SpoolmanScale](https://github.com/Niko11111/SpoolmanScale) is an optional ESP32-S3 + load-cell + NFC scale. When connected to the same MQTT broker:
- It weighs a spool, reads its NFC tag, and updates Spoolman.
- BambuSpool publishes your printer/AMS list to `spoolmanscale/ams/registry` so you can assign a weighed spool directly to an AMS slot from the scale's touchscreen.

---

## 6. Drying Sessions & Charts

### Q: How are drying charts recorded?
When an **AMS 2 Pro** or **AMS HT** starts a drying cycle, BambuSpool automatically logs temperature (`°C`) and humidity (`%RH`) data points into persistent storage (`dry_log`). Unlike Home Assistant's short-term `recorder`, your drying history is preserved long-term and can be viewed per session or per spool.

---

## 7. Visual Bambu Lab Flow Builder & Notifications

### Q: What can I automate with the Flow Builder?
The **Flows** tab (`custom:bambu-flow-builder`) provides a Node-RED-style visual editor tailored to Bambu Lab:
- **Triggers:** Print Status (`running`, `pause`, `finish`, `failed`), Progress & Layers, AMS & HMS Errors.
- **Logic:** Report by Exception (RBE — prevents duplicate alerts), Condition (`If/Else`), Delay / Cooldown.
- **Actions:** HA Companion App Notification **with live camera snapshot**, Discord / Telegram Webhook, Home Assistant Service Call, and Debug Console.
- **Variable Picker & Simulator:** Insert live variables like `{{print_name}}`, `{{progress}}`, `{{remaining_time}}`, `{{spool_name}}` and test flows immediately with **Simulate Bambu Event**.

### Q: How do I disable Flow Builder notifications temporarily?
Go to **Settings -> Notifications** and toggle the **eye icon** next to Flow notifications (or disable individual built-in alerts like HMS errors, Print done, Drying done, Low stock, Insufficient filament, and Abrasive on Stainless Steel nozzle checks).

---

## 8. Local 3D Model Viewer (.STL & .3MF)

### Q: Are my `.stl` or `.3mf` files uploaded anywhere?
**No.** The 3D Model Viewer (`custom:spoolman-stl-viewer`) runs **100% locally in your browser** using WebGL. Recent models and measurements are cached locally in your browser's `IndexedDB`.

### Q: What can the 3D Viewer calculate and export?
- **Dimensions, Solid Volume, Triangles, Estimated Weight & Cost** (linked to any Spoolman spool color/price/density, with live spool search).
- **Estimated Print Time** (or exact slicer print time & weight extracted from `.3mf` metadata).
- **Smart CAD Measurements:** 2-point Distance (`ΔX / ΔY / ΔZ`), 1-click Circle Diameter (`Ø mm`) with automatic circle-center snapping, Polygon Area (`mm² / cm²`), Angle (`°`), and custom measurement names.
- **1-Click Technical Drawing PDF:** Exports an A4 landscape PDF with Front, Right, Top, and Isometric views plus your dimensions and custom measurements.

---

## 9. Dashboard Cards, Appearance & Languages

### Q: Can I use individual cards on my own Home Assistant dashboards?
**Yes!** All 5 cards are registered automatically and come with full **Visual Editors** in Home Assistant:
- `custom:spoolman-tabs-card` (Full workspace)
- `custom:spoolman-library-card` (Filament table + Add Spool modal)
- `custom:spoolman-drying-chart` (Drying curves)
- `custom:spoolman-stl-viewer` (3D Model Viewer)
- `custom:bambu-flow-builder` (Automation Flow Builder)

### Q: Can I customize the look for mobile vs. desktop?
**Yes.** Under **Settings -> Appearance**, you can:
- Apply quick **Desktop** or **Mobile** layout presets.
- Reorder or hide any tab.
- Set printer layout (**Side-by-side** or **Stacked**), columns (`1–4`), UI scale, AMS slot columns, and printer image visibility (**Everywhere**, **Desktop only**, or **Mobile only**).

### Q: Which languages are supported?
BambuSpool supports **12 languages**: English (`en`), Dutch (`nl`), German (`de`), French (`fr`), Spanish (`es`), Italian (`it`), Polish (`pl`), Portuguese (`pt`), Czech (`cs`), Simplified Chinese (`zh-Hans`), Swedish (`sv`), and Turkish (`tr`).

---

## 10. Troubleshooting & Privacy-Safe Diagnostics

### Q: I mapped my AMS 2 Pro trays manually, but the Spool Popup still doesn't show the "Load in AMS" dropdown!
Make sure you are on **v1.4.4** or newer and hard-refresh (`Ctrl + F5`). In **v1.4.4**, `spool-detail-popup.js` was updated so `discoverAmsSlots()` reads your manual `amsTrayEntities` overrides and standalone `sensor.ams*_tray_*` entities too.

### Q: I updated BambuSpool and restarted Home Assistant, but I still see the old UI or missing languages!
Home Assistant restarts the backend, but your **browser or Companion App caches JavaScript**:
- **Browser (Windows/Linux):** Press **`Ctrl + F5`** (or `Ctrl + Shift + R`).
- **Mac:** Press **`Cmd + Shift + R`**.
- **HA Companion App:** **Settings -> Companion App -> Troubleshooting -> Clear frontend cache**.

### Q: How do I share diagnostics safely when opening a GitHub Issue?
1. Open **BambuSpool -> ⚙️ Settings -> Help**.
2. Click **Copy JSON** or **Download JSON** (or use **Settings -> Devices & Services -> BambuSpool -> ⋮ -> Download diagnostics**).
3. All sensitive fields (Spoolman URL, scale IP/host, printer serial prefixes, and notification targets) are automatically redacted (`[REDACTED]`).
