(() => {
  const I18N = {
    nl: {
      tab_printers: 'Printers',
      tab_filaments: 'Filamenten',
      tab_history: 'Geschiedenis',
      tab_drying: 'Droogsessies',
      tab_viewer: '3D Viewer',
      tab_flows: 'Flows',
      scale: 'Weegschaal',
      in_use: 'IN GEBRUIK',
      loaded: 'Geladen',
      empty: 'Leeg',
      printing: 'Printen',
      paused: 'Pauze',
      finished: 'Klaar',
      failed: 'Mislukt',
      offline: 'Offline',
      idle: 'Inactief',
      progress: 'Voortgang',
      layer: 'Laag',
      settings_title: 'Instellingen & Live MQTT',
      settings_sub: 'BambuSpool notificaties, printerbeheer en realtime broker-berichten',
      lang_label: 'Taal / Language',
      save_btn: 'Instellingen opslaan',
      test_btn: 'Test notificatie',
      tare_btn: 'Tarra weegschaal',
      saved: 'Opgeslagen!',
      loading: 'Laden...',
      hist_title: 'Printgeschiedenis',
      hist_search_ph: 'Zoek op taaknaam, spoel of #ID...',
      all_printers: 'Alle printers',
      th_photo: 'Foto',
      th_date: 'Datum',
      th_job: 'Taaknaam',
      th_printer: 'Printer',
      th_spool: 'Spoel',
      th_duration: 'Duur',
      th_layers: 'Lagen',
      th_used: 'Verbruikt',
      th_cost: 'Kosten',
      hist_empty: 'Nog geen prints gevonden in de geschiedenis.',
      dry_search_ph: 'Zoek op spoel #ID, filamentnaam of bron (AMS / Handmatig)...',
      th_source: 'Bron',
      th_temp: 'Temperatuur',
      th_spools: 'Spoelen',
      th_actions: 'Acties',
      no_active_drying: 'Er loopt momenteel geen actieve droogsessie.',
      dry_empty: 'Nog geen droogsessies geregistreerd.',
      tap_cover: 'Tik om printafbeelding te bekijken',
      hms_detected: 'HMS-fout gedetecteerd!',
      print_err_detected: 'Printfout gedetecteerd!',
      tap_details: 'Tik voor details',
      total_lbl: 'totaal',
      nav_connection: 'Verbinding & Status',
      nav_appearance: 'Grafische instellingen',
      sec_appearance: 'Weergave & Indeling',
      ams_cols_lbl: 'AMS-sloten naast elkaar',
      ams_cols_1: '1 (onder elkaar)',
      ams_cols_2: '2 naast elkaar',
      ams_cols_4: '4 naast elkaar',
      printer_layout_lbl: 'Printer indeling',
      printer_layout_grid: 'Naast elkaar (kolommen)',
      printer_layout_horiz: 'Boven elkaar (printer links, spoelen rechts)',
      printer_cols_lbl: 'Printers naast elkaar',
      printer_scale_lbl: 'Printer-afbeelding grootte',
      printer_photo_vis_lbl: 'Printer-afbeelding tonen',
      vis_all: 'Overal',
      vis_desktop: 'Alleen desktop',
      vis_mobile: 'Alleen mobiel',
      vis_none: 'Verbergen',
      sec_presets: 'Snelle presets',
      preset_desktop_compact: 'Desktop (Compact)',
      preset_desktop_grid4: 'Desktop (4 kolommen)',
      preset_mobile: 'Mobiel (Compact)',
      preset_applied: 'Preset ingevuld — klik op Opslaan om te bewaren.',
      sec_prn_sensors: 'Sensoren (auto / handmatig aanpassen)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Printuren-sensor',
      prn_sns_status: 'Printstatus-sensor',
      prn_sns_prog: 'Voortgang-sensor',
      prn_sns_weight: 'Printgewicht-sensor',
      prn_sns_light: 'Kamerverlichting',
      prn_sns_rem: 'Resterende tijd',
      prn_sns_end: 'Eindtijd',
      prn_sns_cl: 'Huidige laag',
      prn_sns_tl: 'Totaal lagen',
      prn_sns_phase: 'Huidige fase',
      prn_sns_nozt: 'Nozzle temperatuur',
      prn_sns_noz_tgt: 'Nozzle doeltemp',
      prn_sns_bedt: 'Bed temperatuur',
      prn_sns_bed_tgt: 'Bed doeltemp',
      prn_sns_chambt: 'Kamer temperatuur',
      prn_sns_chamb_tgt: 'Kamer doeltemp',
      prn_sns_hms: 'HMS fouten',
      prn_sns_perr: 'Printfout',
      prn_sns_door: 'Deur sensor',
      prn_sns_nozs: 'Nozzle grootte',
      prn_sns_noztp: 'Nozzle type',
      prn_sns_bedtp: 'Printbed type',
      prn_sns_job: 'Taaknaam',
      prn_sns_cover: 'Cover afbeelding',
      hours_short: 'u',
      nav_notifications: 'Notificaties',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Help',
      sec_printers_auto: 'Printers (Automatisch gedetecteerd)',
      sec_live_status: 'Live Verbindingsstatus',
      checking: 'Controleren...',
      bambu_integ: 'Bambu Lab Integratie',
      scale_action: 'Weegschaal actie',
      sec_conn_disp: 'Verbinding & Weergave',
      currency_via_ha: 'Valuta via HA',
      lang_auto: 'Automatisch (Home Assistant)',
      spoolman_url_lbl: 'Spoolman Server URL',
      scale_host_lbl: 'Weegschaal IP / Host (optioneel)',
      scale_host_ph: 'Automatisch via telemetry',
      default_tab_lbl: 'Standaard starttabblad',
      sec_tab_order: 'Tabbladen & Volgorde',
      tab_min_one: 'Minimaal één tabblad moet zichtbaar blijven.',
      default_tab_last: 'Laatst geopende onthouden',
      photo_overlays_lbl: 'Temperatuur- & statusoverlays op printerfoto',
      maint_kg_lbl: 'Onderhoudsdrempel per printer (kg, 0 = uit)',
      sec_notif_thresh: 'Notificaties & Drempelwaarden',
      low_on_lbl: 'Melding bij bijna lege spoel',
      low_g_lbl: 'Low-stock drempel (gram)',
      insuff_on_lbl: 'Waarschuwing te weinig filament bij start',
      fail_on_lbl: 'Verbruik afboeken bij mislukte print (voortgang%)',
      hms_on_lbl: 'Melding bij HMS-fout / printfout',
      done_on_lbl: 'Melding bij print klaar',
      dry_done_on_lbl: 'Melding bij droogsessie klaar',
      flows_enabled_lbl: 'Visuele Flows gebruiken (Flow Builder)',
      abrasive_on_lbl: 'Waarschuwing abrasief filament op RVS nozzle',
      notify_svcs_lbl: 'Notificatie-service(s)',
      select_lbl: 'Selecteer...',
      sec_help_github: 'Help & GitHub Support',
      help_intro: 'Loop je tegen een probleem aan of wil je een bug/verbetering melden? Open dan een issue op GitHub.',
      help_json_req: '<strong>Belangrijk:</strong> Stuur bij een GitHub-issue <strong>altijd de diagnose-JSON mee</strong> (plakken in het issue of het gedownloade bestand bijvoegen). Zonder deze JSON kunnen we niet zien welke printers, entiteiten en instellingen actief zijn.',
      gh_repo_btn: 'GitHub Repository',
      gh_issue_btn: 'Issue openen op GitHub',
      sec_diag_export: 'Diagnose-JSON exporteren (geen privédata)',
      diag_desc: 'Exporteert de configuratie, gedetecteerde printer-entiteiten, DB-versie en statuschecks als JSON voor support op GitHub. IP-adressen, serienummers en apparaatnamen worden automatisch geanonimiseerd.',
      copy_json_btn: 'Kopieer JSON',
      dl_json_btn: 'Download JSON',
      connected: 'Verbonden',
      unknown: 'Onbekend',
      installed: 'Geïnstalleerd',
      no_printers: 'Geen printers',
      not_installed: 'Niet geïnstalleerd',
      waiting_mqtt: 'Wachten op MQTT-berichten op',
      no_ams: 'Geen AMS',
      no_ams_ext: 'Geen AMS (extern)',
      active_ams_units: 'Actieve AMS-units:',
      dash_name: 'Dashboardnaam',
      scale_name: 'Naam op weegschaal',
      maint_reset: 'Onderhoud reset',
      maint_reset_tip: 'Reset onderhoudsteller naar huidig totaalverbruik',
      no_printers_detected: 'Geen Bambu Lab printers gedetecteerd in Home Assistant.',
      no_printers_sel: 'Geen printers geselecteerd',
      no_job: 'Geen taak',
      none_selected: 'Geen geselecteerd',
      spool_lbl: 'Spoel',
      no_assigned_spools: 'Geen toegewezen spoelen',
      no_assigned_ams: 'Geen toegewezen spoelen in AMS',
      no_cover: 'Geen printafbeelding',
      close_lbl: 'Sluiten',
      err_prefix: 'Fout',
      copy_failed: 'Kopiëren mislukt',
      json_copied: 'Diagnose-JSON gekopieerd naar klembord!',
      json_downloaded: 'Diagnose-JSON gedownload!',
      dry_sess: 'Droogsessie',
      active_dry_sess: 'Actieve droogsessie',
      del_dry_tip: 'Droogsessie verwijderen',
      maint_since: 'Verbruik sinds laatste onderhoud',
      maint_chip: 'Onderhoud',
      active_lbl: 'Actief',
      started_lbl: 'Gestart',
      humidity_lbl: 'Luchtvochtigheid',
      elapsed_lbl: 'Verstreken tijd',
      target_rem_lbl: 'Doel / Resterend',
      rem_prefix: 'nog',
      linked_spools: 'Gekoppelde spoelen:',
      click_zoom: 'Klik om te vergroten',
      print_img_alt: 'Printafbeelding',
      click_open: 'klik om te openen',
      scale_online: 'Weegschaal Online',
      scale_offline: 'Weegschaal Offline',
      bambu_found: 'Bambu Lab printer(s) gevonden',
      archive_badge: 'Archief',
      reset_saved: 'Gereset (sla op)',
      tare_sent: 'Tarra-commando verstuurd!',
      select_recipient: 'Selecteer eerst minimaal 1 ontvanger.',
      sending_test: 'Testmelding versturen...',
      test_title: 'BambuSpool Testmelding',
      test_body: 'Notificaties vanuit het BambuSpool dashboard werken!',
      test_sent: 'Testmelding verstuurd',
      color_lbl: 'Kleur',
      door_open: 'Deur van de behuizing staat open',
      del_btn: 'Verwijderen',
      del_sec_title: 'Recent verwijderd (48 uur te herstellen)',
      restore_btn: 'Terugzetten',
      rem_48h: 'resterend',
      del_step1_title: 'Printer verwijderen (Stap 1 van 4)',
      del_step1_msg: 'Weet je zeker dat je deze printer wilt verwijderen? Hij verdwijnt uit het dashboard en blijft nog 48 uur in de prullenbak om terug te zetten.',
      del_step1_btn: 'Doorgaan (1/4)',
      del_step2_title: 'Naam bevestigen (Stap 2 van 4)',
      del_step2_msg: 'Typ ter bevestiging de exacte printernaam over:',
      del_step2_btn: 'Bevestig naam (2/4)',
      del_step3_title: 'Beveiligingscode (Stap 3 van 4)',
      del_step3_msg: 'Typ onderstaande 6-tekencode exact over:',
      del_step3_btn: 'Bevestig code (3/4)',
      del_step4_title: 'Laatste bevestiging (Stap 4 van 4)',
      del_step4_msg: 'Laatste check: de printer wordt nu verwijderd en is daarna nog 48 uur terug te halen.',
      del_step4_btn: 'Definitief verwijderen (4/4)',
      cancel_btn: 'Annuleren',
      hide_archived_lbl: 'Gearchiveerde spoelen verbergen in bibliotheek',
      nozzle_lbl: 'Mondstuk',
      left_lbl: 'Links',
      right_lbl: 'Rechts',
      skipped_lbl: 'overgeslagen',
    },
    en: {
      tab_printers: 'Printers',
      tab_filaments: 'Filaments',
      tab_history: 'History',
      tab_drying: 'Drying',
      tab_viewer: '3D Viewer',
      tab_flows: 'Flows',
      scale: 'Scale',
      in_use: 'IN USE',
      loaded: 'Loaded',
      empty: 'Empty',
      printing: 'Printing',
      paused: 'Paused',
      finished: 'Finished',
      failed: 'Failed',
      offline: 'Offline',
      idle: 'Idle',
      progress: 'Progress',
      layer: 'Layer',
      settings_title: 'Settings & Live MQTT',
      settings_sub: 'BambuSpool notifications, printer setup, and live broker messages',
      lang_label: 'Language',
      save_btn: 'Save settings',
      test_btn: 'Test notification',
      tare_btn: 'Tare scale',
      saved: 'Saved!',
      loading: 'Loading...',
      hist_title: 'Print History',
      hist_search_ph: 'Search by job name, spool or #ID...',
      all_printers: 'All printers',
      th_photo: 'Photo',
      th_date: 'Date',
      th_job: 'Job',
      th_printer: 'Printer',
      th_spool: 'Spool',
      th_duration: 'Duration',
      th_layers: 'Layers',
      th_used: 'Used',
      th_cost: 'Cost',
      hist_empty: 'No prints found in history yet.',
      dry_search_ph: 'Search by spool #ID, filament name or source (AMS / Manual)...',
      th_source: 'Source',
      th_temp: 'Temperature',
      th_spools: 'Spools',
      th_actions: 'Actions',
      no_active_drying: 'No drying session is currently active.',
      dry_empty: 'No drying sessions recorded yet.',
      tap_cover: 'Tap to view print preview',
      hms_detected: 'HMS error detected!',
      print_err_detected: 'Print error detected!',
      tap_details: 'Tap for details',
      total_lbl: 'total',
      nav_connection: 'Connection & Status',
      nav_appearance: 'Appearance',
      sec_appearance: 'Display & Layout',
      ams_cols_lbl: 'AMS slots per row',
      ams_cols_1: '1 (stacked)',
      ams_cols_2: '2 side by side',
      ams_cols_4: '4 side by side',
      printer_layout_lbl: 'Printer layout',
      printer_layout_grid: 'Side by side (columns)',
      printer_layout_horiz: 'Stacked (printer left, spools right)',
      printer_cols_lbl: 'Printers per row',
      printer_scale_lbl: 'Printer image size',
      printer_photo_vis_lbl: 'Show printer image',
      vis_all: 'Everywhere',
      vis_desktop: 'Desktop only',
      vis_mobile: 'Mobile only',
      vis_none: 'Hide',
      sec_presets: 'Quick presets',
      preset_desktop_compact: 'Desktop (Compact)',
      preset_desktop_grid4: 'Desktop (4 columns)',
      preset_mobile: 'Mobile (Compact)',
      preset_applied: 'Preset applied — click Save to store.',
      sec_prn_sensors: 'Sensors (auto / customize)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Print hours sensor',
      prn_sns_status: 'Print status sensor',
      prn_sns_prog: 'Progress sensor',
      prn_sns_weight: 'Print weight sensor',
      prn_sns_light: 'Chamber light',
      prn_sns_rem: 'Remaining time',
      prn_sns_end: 'End time',
      prn_sns_cl: 'Current layer',
      prn_sns_tl: 'Total layers',
      prn_sns_phase: 'Current stage',
      prn_sns_nozt: 'Nozzle temperature',
      prn_sns_noz_tgt: 'Nozzle target temp',
      prn_sns_bedt: 'Bed temperature',
      prn_sns_bed_tgt: 'Bed target temp',
      prn_sns_chambt: 'Chamber temperature',
      prn_sns_chamb_tgt: 'Chamber target temp',
      prn_sns_hms: 'HMS errors',
      prn_sns_perr: 'Print error',
      prn_sns_door: 'Door sensor',
      prn_sns_nozs: 'Nozzle size',
      prn_sns_noztp: 'Nozzle type',
      prn_sns_bedtp: 'Bed type',
      prn_sns_job: 'Task name',
      prn_sns_cover: 'Cover image',
      hours_short: 'h',
      nav_notifications: 'Notifications',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Help',
      sec_printers_auto: 'Printers (Auto-detected)',
      sec_live_status: 'Live Connection Status',
      checking: 'Checking...',
      bambu_integ: 'Bambu Lab Integration',
      scale_action: 'Scale action',
      sec_conn_disp: 'Connection & Display',
      currency_via_ha: 'Currency via HA',
      lang_auto: 'Automatic (Home Assistant)',
      spoolman_url_lbl: 'Spoolman Server URL',
      scale_host_lbl: 'Scale IP / Host (optional)',
      scale_host_ph: 'Automatic via telemetry',
      default_tab_lbl: 'Default start tab',
      sec_tab_order: 'Tabs & Order',
      tab_min_one: 'At least one tab must remain visible.',
      default_tab_last: 'Remember last opened',
      photo_overlays_lbl: 'Temperature & status overlays on printer photo',
      maint_kg_lbl: 'Maintenance threshold per printer (kg, 0 = off)',
      sec_notif_thresh: 'Notifications & Thresholds',
      low_on_lbl: 'Notify on low spool stock',
      low_g_lbl: 'Low-stock threshold (grams)',
      insuff_on_lbl: 'Warn when insufficient filament at start',
      fail_on_lbl: 'Deduct filament on failed print (progress%)',
      hms_on_lbl: 'Notify on HMS / print error',
      done_on_lbl: 'Notify when print finishes',
      dry_done_on_lbl: 'Notify when drying finishes',
      flows_enabled_lbl: 'Enable Visual Flows (Flow Builder)',
      abrasive_on_lbl: 'Warn on abrasive filament with stainless nozzle',
      notify_svcs_lbl: 'Notification service(s)',
      select_lbl: 'Select...',
      sec_help_github: 'Help & GitHub Support',
      help_intro: 'Running into an issue or want to report a bug/feature? Open an issue on GitHub.',
      help_json_req: '<strong>Important:</strong> When opening a GitHub issue, <strong>always include the diagnostic JSON</strong> (paste it or attach the downloaded file). Without it we cannot see your active printers, entities, and settings.',
      gh_repo_btn: 'GitHub Repository',
      gh_issue_btn: 'Open Issue on GitHub',
      sec_diag_export: 'Export Diagnostic JSON (no private data)',
      diag_desc: 'Exports configuration, detected printer entities, DB version, and status checks as JSON for GitHub support. IP addresses, serial numbers, and device names are automatically anonymized.',
      copy_json_btn: 'Copy JSON',
      dl_json_btn: 'Download JSON',
      connected: 'Connected',
      unknown: 'Unknown',
      installed: 'Installed',
      no_printers: 'No printers',
      not_installed: 'Not installed',
      waiting_mqtt: 'Waiting for MQTT messages on',
      no_ams: 'No AMS',
      no_ams_ext: 'No AMS (external)',
      active_ams_units: 'Active AMS units:',
      dash_name: 'Dashboard name',
      scale_name: 'Scale name',
      maint_reset: 'Reset maintenance',
      maint_reset_tip: 'Reset maintenance counter to current total usage',
      no_printers_detected: 'No Bambu Lab printers detected in Home Assistant.',
      no_printers_sel: 'No printers selected',
      no_job: 'No job',
      none_selected: 'None selected',
      spool_lbl: 'Spool',
      no_assigned_spools: 'No assigned spools',
      no_assigned_ams: 'No assigned spools in AMS',
      no_cover: 'No print preview',
      close_lbl: 'Close',
      err_prefix: 'Error',
      copy_failed: 'Copy failed',
      json_copied: 'Diagnostic JSON copied to clipboard!',
      json_downloaded: 'Diagnostic JSON downloaded!',
      dry_sess: 'Drying session',
      active_dry_sess: 'Active drying session',
      del_dry_tip: 'Delete drying session',
      maint_since: 'Usage since last maintenance',
      maint_chip: 'Maintenance',
      active_lbl: 'Active',
      started_lbl: 'Started',
      humidity_lbl: 'Humidity',
      elapsed_lbl: 'Elapsed time',
      target_rem_lbl: 'Target / Remaining',
      rem_prefix: 'left:',
      linked_spools: 'Linked spools:',
      click_zoom: 'Click to enlarge',
      print_img_alt: 'Print preview',
      click_open: 'click to open',
      scale_online: 'Scale Online',
      scale_offline: 'Scale Offline',
      bambu_found: 'Bambu Lab printer(s) found',
      archive_badge: 'Archived',
      reset_saved: 'Reset (save)',
      tare_sent: 'Tare command sent!',
      select_recipient: 'Select at least 1 recipient first.',
      sending_test: 'Sending test notification...',
      test_title: 'BambuSpool Test Notification',
      test_body: 'Notifications from the BambuSpool dashboard work!',
      test_sent: 'Test notification sent',
      color_lbl: 'Color',
      door_open: 'Enclosure door is open',
      del_btn: 'Delete',
      del_sec_title: 'Recently deleted (48h recovery)',
      restore_btn: 'Restore',
      rem_48h: 'remaining',
      del_step1_title: 'Delete printer (Step 1 of 4)',
      del_step1_msg: 'Are you sure you want to delete this printer? It will be hidden from the dashboard and kept recoverable for 48 hours.',
      del_step1_btn: 'Continue (1/4)',
      del_step2_title: 'Confirm name (Step 2 of 4)',
      del_step2_msg: 'Type the exact printer name to confirm:',
      del_step2_btn: 'Confirm name (2/4)',
      del_step3_title: 'Security code (Step 3 of 4)',
      del_step3_msg: 'Type the 6-character code below:',
      del_step3_btn: 'Confirm code (3/4)',
      del_step4_title: 'Final confirmation (Step 4 of 4)',
      del_step4_msg: 'Final check: this printer will now be removed and remain recoverable for 48 hours.',
      del_step4_btn: 'Delete printer (4/4)',
      cancel_btn: 'Cancel',
      hide_archived_lbl: 'Hide archived spools in library',
      nozzle_lbl: 'Nozzle',
      left_lbl: 'Left',
      right_lbl: 'Right',
      skipped_lbl: 'skipped',
    },
    de: {
      tab_printers: 'Drucker',
      tab_filaments: 'Filamente',
      tab_history: 'Verlauf',
      tab_drying: 'Trocknung',
      tab_viewer: '3D-Viewer',
      tab_flows: 'Flows',
      scale: 'Waage',
      in_use: 'AKTIV',
      loaded: 'Geladen',
      empty: 'Leer',
      printing: 'Druckt',
      paused: 'Pausiert',
      finished: 'Fertig',
      failed: 'Fehlgeschlagen',
      offline: 'Offline',
      idle: 'Bereit',
      progress: 'Fortschritt',
      layer: 'Schicht',
      settings_title: 'Einstellungen & Live MQTT',
      settings_sub: 'BambuSpool-Benachrichtigungen und Live-Broker-Nachrichten',
      lang_label: 'Sprache',
      save_btn: 'Einstellungen speichern',
      test_btn: 'Testbenachrichtigung',
      tare_btn: 'Waage tarieren',
      saved: 'Gespeichert!',
      loading: 'Laden...',
      hist_title: 'Druckverlauf',
      hist_search_ph: 'Nach Auftragsname, Spule oder #ID suchen...',
      all_printers: 'Alle Drucker',
      th_photo: 'Foto',
      th_date: 'Datum',
      th_job: 'Auftrag',
      th_printer: 'Drucker',
      th_spool: 'Spule',
      th_duration: 'Dauer',
      th_layers: 'Schichten',
      th_used: 'Verbraucht',
      th_cost: 'Kosten',
      hist_empty: 'Noch keine Drucke im Verlauf gefunden.',
      dry_search_ph: 'Nach Spule #ID, Filamentname oder Quelle suchen...',
      th_source: 'Quelle',
      th_temp: 'Temperatur',
      th_spools: 'Spulen',
      th_actions: 'Aktionen',
      no_active_drying: 'Derzeit läuft kein Trocknungsvorgang.',
      dry_empty: 'Noch keine Trocknungsvorgänge erfasst.',
      tap_cover: 'Tippen für Druckvorschau',
      hms_detected: 'HMS-Fehler erkannt!',
      print_err_detected: 'Druckfehler erkannt!',
      tap_details: 'Für Details tippen',
      total_lbl: 'gesamt',
      nav_connection: 'Verbindung & Status',
      nav_appearance: 'Darstellung',
      sec_appearance: 'Anzeige & Layout',
      ams_cols_lbl: 'AMS-Slots pro Reihe',
      ams_cols_1: '1 (untereinander)',
      ams_cols_2: '2 nebeneinander',
      ams_cols_4: '4 nebeneinander',
      printer_layout_lbl: 'Drucker-Layout',
      printer_layout_grid: 'Nebeneinander (Spalten)',
      printer_layout_horiz: 'Untereinander (Drucker links, Spulen rechts)',
      printer_cols_lbl: 'Drucker pro Reihe',
      printer_scale_lbl: 'Druckerbild-Größe',
      printer_photo_vis_lbl: 'Druckerbild anzeigen',
      vis_all: 'Überall',
      vis_desktop: 'Nur Desktop',
      vis_mobile: 'Nur Mobil',
      vis_none: 'Ausblenden',
      sec_presets: 'Schnell-Presets',
      preset_desktop_compact: 'Desktop (Kompakt)',
      preset_desktop_grid4: 'Desktop (4 Spalten)',
      preset_mobile: 'Mobil (Kompakt)',
      preset_applied: 'Preset übernommen — zum Speichern auf Speichern klicken.',
      sec_prn_sensors: 'Sensoren (Auto / anpassen)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Druckstunden-Sensor',
      prn_sns_status: 'Druckstatus-Sensor',
      prn_sns_prog: 'Fortschritt-Sensor',
      prn_sns_weight: 'Druckgewicht-Sensor',
      prn_sns_light: 'Kammerlicht',
      prn_sns_rem: 'Restzeit',
      prn_sns_end: 'Endzeit',
      prn_sns_cl: 'Aktuelle Schicht',
      prn_sns_tl: 'Gesamtschichten',
      prn_sns_phase: 'Aktuelle Phase',
      prn_sns_nozt: 'Düsentemperatur',
      prn_sns_noz_tgt: 'Düsen-Zieltemp',
      prn_sns_bedt: 'Betttemperatur',
      prn_sns_bed_tgt: 'Bett-Zieltemp',
      prn_sns_chambt: 'Kammertemperatur',
      prn_sns_chamb_tgt: 'Kammer-Zieltemp',
      prn_sns_hms: 'HMS-Fehler',
      prn_sns_perr: 'Druckfehler',
      prn_sns_door: 'Türsensor',
      prn_sns_nozs: 'Düsengröße',
      prn_sns_noztp: 'Düsentyp',
      prn_sns_bedtp: 'Druckbetttyp',
      prn_sns_job: 'Auftragsname',
      prn_sns_cover: 'Cover-Bild',
      hours_short: 'Std',
      nav_notifications: 'Benachrichtigungen',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Hilfe',
      sec_printers_auto: 'Drucker (Automatisch erkannt)',
      sec_live_status: 'Live-Verbindungsstatus',
      checking: 'Prüfen...',
      bambu_integ: 'Bambu Lab Integration',
      scale_action: 'Waagen-Aktion',
      sec_conn_disp: 'Verbindung & Anzeige',
      currency_via_ha: 'Währung via HA',
      lang_auto: 'Automatisch (Home Assistant)',
      spoolman_url_lbl: 'Spoolman Server-URL',
      scale_host_lbl: 'Waage IP / Host (optional)',
      scale_host_ph: 'Automatisch via Telemetrie',
      default_tab_lbl: 'Standard-Starttab',
      sec_tab_order: 'Tabs & Reihenfolge',
      tab_min_one: 'Mindestens ein Tab muss sichtbar bleiben.',
      default_tab_last: 'Zuletzt geöffneten merken',
      photo_overlays_lbl: 'Temperatur- & Status-Overlays auf Druckerfoto',
      maint_kg_lbl: 'Wartungsschwelle pro Drucker (kg, 0 = aus)',
      sec_notif_thresh: 'Benachrichtigungen & Schwellenwerte',
      low_on_lbl: 'Bei fast leerer Spule benachrichtigen',
      low_g_lbl: 'Low-Stock-Schwelle (Gramm)',
      insuff_on_lbl: 'Warnung bei zu wenig Filament beim Start',
      fail_on_lbl: 'Verbrauch bei fehlgeschlagenem Druck abziehen (%)',
      hms_on_lbl: 'Bei HMS- / Druckfehler benachrichtigen',
      done_on_lbl: 'Bei Druckende benachrichtigen',
      dry_done_on_lbl: 'Bei Trocknungsende benachrichtigen',
      flows_enabled_lbl: 'Visuelle Flows aktivieren (Flow Builder)',
      abrasive_on_lbl: 'Warnung bei abrasivem Filament auf Edelstahldüse',
      notify_svcs_lbl: 'Benachrichtigungsdienst(e)',
      select_lbl: 'Auswählen...',
      sec_help_github: 'Hilfe & GitHub Support',
      help_intro: 'Problem gefunden oder Verbesserungsvorschlag? Öffne ein Issue auf GitHub.',
      help_json_req: '<strong>Wichtig:</strong> Bitte bei einem GitHub-Issue <strong>immer das Diagnose-JSON anhängen</strong>.',
      gh_repo_btn: 'GitHub Repository',
      gh_issue_btn: 'Issue auf GitHub öffnen',
      sec_diag_export: 'Diagnose-JSON exportieren (keine privaten Daten)',
      diag_desc: 'Exportiert Konfiguration, erkannte Drucker-Entitäten, DB-Version und Statusprüfungen als JSON (automatisch anonymisiert).',
      copy_json_btn: 'JSON kopieren',
      dl_json_btn: 'JSON herunterladen',
      connected: 'Verbunden',
      unknown: 'Unbekannt',
      installed: 'Installiert',
      no_printers: 'Keine Drucker',
      not_installed: 'Nicht installiert',
      waiting_mqtt: 'Warte auf MQTT-Nachrichten auf',
      no_ams: 'Kein AMS',
      no_ams_ext: 'Kein AMS (extern)',
      active_ams_units: 'Aktive AMS-Einheiten:',
      dash_name: 'Dashboard-Name',
      scale_name: 'Name auf Waage',
      maint_reset: 'Wartung zurücksetzen',
      maint_reset_tip: 'Wartungszähler auf aktuellen Gesamtverbrauch zurücksetzen',
      no_printers_detected: 'Keine Bambu Lab Drucker in Home Assistant erkannt.',
      no_printers_sel: 'Keine Drucker ausgewählt',
      no_job: 'Kein Auftrag',
      none_selected: 'Keine ausgewählt',
      spool_lbl: 'Spule',
      no_assigned_spools: 'Keine zugewiesenen Spulen',
      no_assigned_ams: 'Keine zugewiesenen Spulen im AMS',
      no_cover: 'Keine Druckvorschau',
      close_lbl: 'Schließen',
      err_prefix: 'Fehler',
      copy_failed: 'Kopieren fehlgeschlagen',
      json_copied: 'Diagnose-JSON in Zwischenablage kopiert!',
      json_downloaded: 'Diagnose-JSON heruntergeladen!',
      dry_sess: 'Trocknungsvorgang',
      active_dry_sess: 'Aktiver Trocknungsvorgang',
      del_dry_tip: 'Trocknungsvorgang löschen',
      maint_since: 'Verbrauch seit letzter Wartung',
      maint_chip: 'Wartung',
      active_lbl: 'Aktiv',
      started_lbl: 'Gestartet',
      humidity_lbl: 'Luftfeuchtigkeit',
      elapsed_lbl: 'Verstrichene Zeit',
      target_rem_lbl: 'Ziel / Verbleibend',
      rem_prefix: 'noch',
      linked_spools: 'Verknüpfte Spulen:',
      click_zoom: 'Zum Vergrößern klicken',
      print_img_alt: 'Druckvorschau',
      click_open: 'zum Öffnen klicken',
      scale_online: 'Waage Online',
      scale_offline: 'Waage Offline',
      bambu_found: 'Bambu Lab Drucker gefunden',
      archive_badge: 'Archiv',
      reset_saved: 'Zurückgesetzt (speichern)',
      tare_sent: 'Tara-Befehl gesendet!',
      select_recipient: 'Bitte zuerst mindestens 1 Empfänger wählen.',
      sending_test: 'Testbenachrichtigung wird gesendet...',
      test_title: 'BambuSpool Testbenachrichtigung',
      test_body: 'Benachrichtigungen aus dem BambuSpool-Dashboard funktionieren!',
      test_sent: 'Testbenachrichtigung gesendet',
      color_lbl: 'Farbe',
      door_open: 'Gehäusetür ist geöffnet',
      del_btn: 'Löschen',
      del_sec_title: 'Kürzlich gelöscht (48 Std. wiederherstellbar)',
      restore_btn: 'Wiederherstellen',
      rem_48h: 'verbleibend',
      del_step1_title: 'Drucker löschen (Schritt 1 von 4)',
      del_step1_msg: 'Möchtest du diesen Drucker wirklich löschen? Er bleibt 48 Stunden lang wiederherstellbar.',
      del_step1_btn: 'Weiter (1/4)',
      del_step2_title: 'Namen bestätigen (Schritt 2 von 4)',
      del_step2_msg: 'Gib den genauen Druckernamen ein:',
      del_step2_btn: 'Namen bestätigen (2/4)',
      del_step3_title: 'Sicherheitscode (Schritt 3 von 4)',
      del_step3_msg: 'Gib den untenstehenden 6-stelligen Code ein:',
      del_step3_btn: 'Code bestätigen (3/4)',
      del_step4_title: 'Letzte Bestätigung (Schritt 4 von 4)',
      del_step4_msg: 'Letzte Prüfung: Der Drucker wird entfernt und bleibt 48 Stunden wiederherstellbar.',
      del_step4_btn: 'Drucker löschen (4/4)',
      cancel_btn: 'Abbrechen',
      hide_archived_lbl: 'Archivierte Spulen in Bibliothek ausblenden',
      nozzle_lbl: 'Düse',
      left_lbl: 'Links',
      right_lbl: 'Rechts',
      skipped_lbl: 'übersprungen',
    },
    fr: {
      tab_printers: 'Imprimantes',
      tab_filaments: 'Filaments',
      tab_history: 'Historique',
      tab_drying: 'Séchage',
      tab_viewer: 'Vue 3D',
      tab_flows: 'Flux',
      scale: 'Balance',
      in_use: 'EN COURS',
      loaded: 'Chargé',
      empty: 'Vide',
      printing: 'Impression',
      paused: 'Pause',
      finished: 'Terminé',
      failed: 'Échoué',
      offline: 'Hors ligne',
      idle: 'Inactif',
      progress: 'Progrès',
      layer: 'Couche',
      settings_title: 'Paramètres & Live MQTT',
      settings_sub: 'Notifications BambuSpool et messages MQTT en direct',
      lang_label: 'Langue',
      save_btn: 'Enregistrer',
      test_btn: 'Tester notification',
      tare_btn: 'Tarer balance',
      saved: 'Enregistré !',
      loading: 'Chargement...',
      hist_title: 'Historique des impressions',
      hist_search_ph: 'Rechercher par nom, bobine ou #ID...',
      all_printers: 'Toutes les imprimantes',
      th_photo: 'Photo',
      th_date: 'Date',
      th_job: 'Tâche',
      th_printer: 'Imprimante',
      th_spool: 'Bobine',
      th_duration: 'Durée',
      th_layers: 'Couches',
      th_used: 'Utilisé',
      th_cost: 'Coût',
      hist_empty: 'Aucune impression trouvée dans l’historique.',
      dry_search_ph: 'Rechercher par #ID, filament ou source...',
      th_source: 'Source',
      th_temp: 'Température',
      th_spools: 'Bobines',
      th_actions: 'Actions',
      no_active_drying: 'Aucune session de séchage active.',
      dry_empty: 'Aucune session de séchage enregistrée.',
      tap_cover: 'Appuyer pour voir l’aperçu',
      hms_detected: 'Erreur HMS détectée !',
      print_err_detected: 'Erreur d’impression détectée !',
      tap_details: 'Appuyer pour détails',
      total_lbl: 'total',
      nav_connection: 'Connexion & Statut',
      nav_appearance: 'Apparence',
      sec_appearance: 'Affichage & Disposition',
      ams_cols_lbl: 'Emplacements AMS par ligne',
      ams_cols_1: '1 (empilés)',
      ams_cols_2: '2 côte à côte',
      ams_cols_4: '4 côte à côte',
      printer_layout_lbl: 'Disposition des imprimantes',
      printer_layout_grid: 'Côte à côte (colonnes)',
      printer_layout_horiz: 'Empilées (imprimante à gauche, bobines à droite)',
      printer_cols_lbl: 'Imprimantes par ligne',
      printer_scale_lbl: 'Taille de l’image imprimante',
      printer_photo_vis_lbl: 'Afficher l’image imprimante',
      vis_all: 'Partout',
      vis_desktop: 'Bureau uniquement',
      vis_mobile: 'Mobile uniquement',
      vis_none: 'Masquer',
      sec_presets: 'Préréglages rapides',
      preset_desktop_compact: 'Bureau (Compact)',
      preset_desktop_grid4: 'Bureau (4 colonnes)',
      preset_mobile: 'Mobile (Compact)',
      preset_applied: 'Préréglage appliqué — cliquez sur Enregistrer.',
      sec_prn_sensors: 'Capteurs (auto / personnaliser)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Capteur heures d’impression',
      prn_sns_status: 'Capteur statut',
      prn_sns_prog: 'Capteur progression',
      prn_sns_weight: 'Capteur poids',
      prn_sns_light: 'Éclairage chambre',
      prn_sns_rem: 'Temps restant',
      prn_sns_end: 'Heure de fin',
      prn_sns_cl: 'Couche actuelle',
      prn_sns_tl: 'Total couches',
      prn_sns_phase: 'Étape actuelle',
      prn_sns_nozt: 'Température buse',
      prn_sns_noz_tgt: 'Cible buse',
      prn_sns_bedt: 'Température plateau',
      prn_sns_bed_tgt: 'Cible plateau',
      prn_sns_chambt: 'Température chambre',
      prn_sns_chamb_tgt: 'Cible chambre',
      prn_sns_hms: 'Erreurs HMS',
      prn_sns_perr: 'Erreur d’impression',
      prn_sns_door: 'Capteur porte',
      prn_sns_nozs: 'Taille buse',
      prn_sns_noztp: 'Type buse',
      prn_sns_bedtp: 'Type plateau',
      prn_sns_job: 'Nom tâche',
      prn_sns_cover: 'Image couverture',
      hours_short: 'h',
      nav_notifications: 'Notifications',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Aide',
      sec_printers_auto: 'Imprimantes (Détection auto)',
      sec_live_status: 'Statut de connexion en direct',
      checking: 'Vérification...',
      bambu_integ: 'Intégration Bambu Lab',
      scale_action: 'Action balance',
      sec_conn_disp: 'Connexion & Affichage',
      currency_via_ha: 'Devise via HA',
      lang_auto: 'Automatique (Home Assistant)',
      spoolman_url_lbl: 'URL du serveur Spoolman',
      scale_host_lbl: 'IP / Hôte balance (optionnel)',
      scale_host_ph: 'Automatique via télémétrie',
      default_tab_lbl: 'Onglet par défaut',
      sec_tab_order: 'Onglets & Ordre',
      tab_min_one: 'Au moins un onglet doit rester visible.',
      default_tab_last: 'Mémoriser le dernier ouvert',
      photo_overlays_lbl: 'Superpositions température & statut sur photo',
      maint_kg_lbl: 'Seuil de maintenance par imprimante (kg, 0 = désactivé)',
      sec_notif_thresh: 'Notifications & Seuils',
      low_on_lbl: 'Notifier si bobine presque vide',
      low_g_lbl: 'Seuil stock faible (grammes)',
      insuff_on_lbl: 'Alerter si filament insuffisant au démarrage',
      fail_on_lbl: 'Déduire le filament en cas d’échec (%)',
      hms_on_lbl: 'Notifier en cas d’erreur HMS / impression',
      done_on_lbl: 'Notifier à la fin de l’impression',
      dry_done_on_lbl: 'Notifier à la fin du séchage',
      flows_enabled_lbl: 'Activer les flux visuels (Flow Builder)',
      abrasive_on_lbl: 'Alerter si filament abrasif sur buse inox',
      notify_svcs_lbl: 'Service(s) de notification',
      select_lbl: 'Sélectionner...',
      sec_help_github: 'Aide & Support GitHub',
      help_intro: 'Un problème ou une suggestion ? Ouvrez un ticket sur GitHub.',
      help_json_req: '<strong>Important :</strong> Veuillez <strong>toujours joindre le JSON de diagnostic</strong> à votre ticket GitHub.',
      gh_repo_btn: 'Dépôt GitHub',
      gh_issue_btn: 'Ouvrir un ticket GitHub',
      sec_diag_export: 'Exporter le JSON de diagnostic (sans données privées)',
      diag_desc: 'Exporte la configuration, les entités détectées et les vérifications de statut au format JSON (anonymisé).',
      copy_json_btn: 'Copier JSON',
      dl_json_btn: 'Télécharger JSON',
      connected: 'Connecté',
      unknown: 'Inconnu',
      installed: 'Installé',
      no_printers: 'Aucune imprimante',
      not_installed: 'Non installé',
      waiting_mqtt: 'En attente de messages MQTT sur',
      no_ams: 'Pas d’AMS',
      no_ams_ext: 'Pas d’AMS (externe)',
      active_ams_units: 'Unités AMS actives :',
      dash_name: 'Nom du tableau de bord',
      scale_name: 'Nom sur balance',
      maint_reset: 'Réinitialiser maintenance',
      maint_reset_tip: 'Réinitialiser le compteur de maintenance',
      no_printers_detected: 'Aucune imprimante Bambu Lab détectée dans Home Assistant.',
      no_printers_sel: 'Aucune imprimante sélectionnée',
      no_job: 'Aucune tâche',
      none_selected: 'Aucune sélection',
      spool_lbl: 'Bobine',
      no_assigned_spools: 'Aucune bobine assignée',
      no_assigned_ams: 'Aucune bobine assignée dans l’AMS',
      no_cover: 'Aucun aperçu',
      close_lbl: 'Fermer',
      err_prefix: 'Erreur',
      copy_failed: 'Échec de la copie',
      json_copied: 'JSON de diagnostic copié dans le presse-papiers !',
      json_downloaded: 'JSON de diagnostic téléchargé !',
      dry_sess: 'Session de séchage',
      active_dry_sess: 'Session de séchage active',
      del_dry_tip: 'Supprimer la session de séchage',
      maint_since: 'Consommation depuis la dernière maintenance',
      maint_chip: 'Maintenance',
      active_lbl: 'Actif',
      started_lbl: 'Démarré',
      humidity_lbl: 'Humidité',
      elapsed_lbl: 'Temps écoulé',
      target_rem_lbl: 'Objectif / Restant',
      rem_prefix: 'reste',
      linked_spools: 'Bobines liées :',
      click_zoom: 'Cliquer pour agrandir',
      print_img_alt: 'Aperçu',
      click_open: 'cliquer pour ouvrir',
      scale_online: 'Balance en ligne',
      scale_offline: 'Balance hors ligne',
      bambu_found: 'Imprimante(s) Bambu Lab trouvée(s)',
      archive_badge: 'Archivé',
      reset_saved: 'Réinitialisé (enregistrer)',
      tare_sent: 'Commande de tare envoyée !',
      select_recipient: 'Sélectionnez d’abord au moins 1 destinataire.',
      sending_test: 'Envoi de la notification de test...',
      test_title: 'Notification de test BambuSpool',
      test_body: 'Les notifications du tableau de bord BambuSpool fonctionnent !',
      test_sent: 'Notification de test envoyée',
      color_lbl: 'Couleur',
      door_open: 'Porte du caisson ouverte',
      del_btn: 'Supprimer',
      del_sec_title: 'Récemment supprimées (récupérable 48h)',
      restore_btn: 'Restaurer',
      rem_48h: 'restant',
      del_step1_title: 'Supprimer l’imprimante (Étape 1/4)',
      del_step1_msg: 'Voulez-vous vraiment supprimer cette imprimante ? Elle restera récupérable pendant 48 heures.',
      del_step1_btn: 'Continuer (1/4)',
      del_step2_title: 'Confirmer le nom (Étape 2/4)',
      del_step2_msg: 'Saisissez le nom exact de l’imprimante :',
      del_step2_btn: 'Confirmer le nom (2/4)',
      del_step3_title: 'Code de sécurité (Étape 3/4)',
      del_step3_msg: 'Saisissez le code à 6 caractères ci-dessous :',
      del_step3_btn: 'Confirmer le code (3/4)',
      del_step4_title: 'Dernière confirmation (Étape 4/4)',
      del_step4_msg: 'Dernière vérification : l’imprimante sera supprimée et restera récupérable 48 heures.',
      del_step4_btn: 'Supprimer (4/4)',
      cancel_btn: 'Annuler',
      hide_archived_lbl: 'Masquer les bobines archivées dans la bibliothèque',
      nozzle_lbl: 'Buse',
      left_lbl: 'Gauche',
      right_lbl: 'Droite',
      skipped_lbl: 'ignorés',
    },
    es: {
      tab_printers: 'Impresoras',
      tab_filaments: 'Filamentos',
      tab_history: 'Historial',
      tab_drying: 'Secado',
      tab_viewer: 'Visor 3D',
      tab_flows: 'Flujos',
      scale: 'Báscula',
      in_use: 'EN USO',
      loaded: 'Cargado',
      empty: 'Vacío',
      printing: 'Imprimiendo',
      paused: 'Pausado',
      finished: 'Finalizado',
      failed: 'Fallido',
      offline: 'Desconectado',
      idle: 'Inactivo',
      progress: 'Progreso',
      layer: 'Capa',
      settings_title: 'Ajustes y Live MQTT',
      settings_sub: 'Notificaciones BambuSpool, impresoras y mensajes MQTT en vivo',
      lang_label: 'Idioma',
      save_btn: 'Guardar ajustes',
      test_btn: 'Probar notificación',
      tare_btn: 'Tarar báscula',
      saved: '¡Guardado!',
      loading: 'Cargando...',
      hist_title: 'Historial de Impresión',
      hist_search_ph: 'Buscar por trabajo, bobina o #ID...',
      all_printers: 'Todas las impresoras',
      th_photo: 'Foto',
      th_date: 'Fecha',
      th_job: 'Trabajo',
      th_printer: 'Impresora',
      th_spool: 'Bobina',
      th_duration: 'Duración',
      th_layers: 'Capas',
      th_used: 'Usado',
      th_cost: 'Coste',
      hist_empty: 'Aún no hay impresiones en el historial.',
      dry_search_ph: 'Buscar por #ID, filamento u origen (AMS / Manual)...',
      th_source: 'Origen',
      th_temp: 'Temperatura',
      th_spools: 'Bobinas',
      th_actions: 'Acciones',
      no_active_drying: 'No hay ninguna sesión de secado activa.',
      dry_empty: 'Aún no hay sesiones de secado registradas.',
      tap_cover: 'Toca para ver la vista previa',
      hms_detected: '¡Error HMS detectado!',
      print_err_detected: '¡Error de impresión detectado!',
      tap_details: 'Toca para detalles',
      total_lbl: 'total',
      nav_connection: 'Conexión y Estado',
      nav_appearance: 'Apariencia',
      sec_appearance: 'Visualización y Diseño',
      ams_cols_lbl: 'Ranuras AMS por fila',
      ams_cols_1: '1 (apiladas)',
      ams_cols_2: '2 lado a lado',
      ams_cols_4: '4 lado a lado',
      printer_layout_lbl: 'Diseño de impresoras',
      printer_layout_grid: 'Lado a lado (columnas)',
      printer_layout_horiz: 'Apiladas (impresora izq., bobinas der.)',
      printer_cols_lbl: 'Impresoras por fila',
      printer_scale_lbl: 'Tamaño de imagen de impresora',
      printer_photo_vis_lbl: 'Mostrar imagen de impresora',
      vis_all: 'En todas partes',
      vis_desktop: 'Solo escritorio',
      vis_mobile: 'Solo móvil',
      vis_none: 'Ocultar',
      sec_presets: 'Preajustes rápidos',
      preset_desktop_compact: 'Escritorio (Compacto)',
      preset_desktop_grid4: 'Escritorio (4 columnas)',
      preset_mobile: 'Móvil (Compacto)',
      preset_applied: 'Preajuste aplicado — pulsa Guardar.',
      sec_prn_sensors: 'Sensores (auto / personalizar)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Sensor de horas',
      prn_sns_status: 'Sensor de estado',
      prn_sns_prog: 'Sensor de progreso',
      prn_sns_weight: 'Sensor de peso',
      prn_sns_light: 'Luz de cámara',
      prn_sns_rem: 'Tiempo restante',
      prn_sns_end: 'Hora de fin',
      prn_sns_cl: 'Capa actual',
      prn_sns_tl: 'Capas totales',
      prn_sns_phase: 'Etapa actual',
      prn_sns_nozt: 'Temp. boquilla',
      prn_sns_noz_tgt: 'Temp. objetivo boquilla',
      prn_sns_bedt: 'Temp. cama',
      prn_sns_bed_tgt: 'Temp. objetivo cama',
      prn_sns_chambt: 'Temp. cámara',
      prn_sns_chamb_tgt: 'Temp. objetivo cámara',
      prn_sns_hms: 'Errores HMS',
      prn_sns_perr: 'Error de impresión',
      prn_sns_door: 'Sensor de puerta',
      prn_sns_nozs: 'Tamaño de boquilla',
      prn_sns_noztp: 'Tipo de boquilla',
      prn_sns_bedtp: 'Tipo de cama',
      prn_sns_job: 'Nombre de tarea',
      prn_sns_cover: 'Imagen de portada',
      hours_short: 'h',
      nav_notifications: 'Notificaciones',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Ayuda',
      sec_printers_auto: 'Impresoras (Auto-detectadas)',
      sec_live_status: 'Estado de Conexión en Vivo',
      checking: 'Comprobando...',
      bambu_integ: 'Integración Bambu Lab',
      scale_action: 'Acción de báscula',
      sec_conn_disp: 'Conexión y Pantalla',
      currency_via_ha: 'Moneda vía HA',
      lang_auto: 'Automático (Home Assistant)',
      spoolman_url_lbl: 'URL del servidor Spoolman',
      scale_host_lbl: 'IP / Host de báscula (opcional)',
      scale_host_ph: 'Automático vía telemetría',
      default_tab_lbl: 'Pestaña inicial',
      sec_tab_order: 'Pestañas y Orden',
      tab_min_one: 'Debe permanecer visible al menos una pestaña.',
      default_tab_last: 'Recordar la última abierta',
      photo_overlays_lbl: 'Superposiciones de temperatura y estado en la foto',
      maint_kg_lbl: 'Umbral de mantenimiento por impresora (kg, 0 = desactivado)',
      sec_notif_thresh: 'Notificaciones y Umbrales',
      low_on_lbl: 'Avisar cuando quede poco filamento',
      low_g_lbl: 'Umbral de stock bajo (gramos)',
      insuff_on_lbl: 'Avisar si falta filamento al iniciar',
      fail_on_lbl: 'Descontar filamento en fallo (progreso%)',
      hms_on_lbl: 'Avisar en error HMS / impresión',
      done_on_lbl: 'Avisar al finalizar la impresión',
      dry_done_on_lbl: 'Avisar al finalizar el secado',
      flows_enabled_lbl: 'Activar Flujos Visuales (Flow Builder)',
      abrasive_on_lbl: 'Advertir filamento abrasivo en boquilla de acero inox.',
      notify_svcs_lbl: 'Servicio(s) de notificación',
      select_lbl: 'Seleccionar...',
      sec_help_github: 'Ayuda y Soporte GitHub',
      help_intro: '¿Tienes algún problema o quieres reportar un error/mejora? Abre un issue en GitHub.',
      help_json_req: '<strong>Importante:</strong> Al abrir un issue en GitHub, <strong>adjunta siempre el JSON de diagnóstico</strong>.',
      gh_repo_btn: 'Repositorio GitHub',
      gh_issue_btn: 'Abrir Issue en GitHub',
      sec_diag_export: 'Exportar JSON de Diagnóstico (sin datos privados)',
      diag_desc: 'Exporta configuración, entidades detectadas, versión de BD y estado como JSON para soporte. IP, números de serie y dispositivos se anonimizan.',
      copy_json_btn: 'Copiar JSON',
      dl_json_btn: 'Descargar JSON',
      connected: 'Conectado',
      unknown: 'Desconocido',
      installed: 'Instalado',
      no_printers: 'Sin impresoras',
      not_installed: 'No instalado',
      waiting_mqtt: 'Esperando mensajes MQTT en',
      no_ams: 'Sin AMS',
      no_ams_ext: 'Sin AMS (externo)',
      active_ams_units: 'Unidades AMS activas:',
      dash_name: 'Nombre en panel',
      scale_name: 'Nombre en báscula',
      maint_reset: 'Reiniciar mant.',
      maint_reset_tip: 'Reiniciar contador de mantenimiento al total actual',
      no_printers_detected: 'No se detectaron impresoras Bambu Lab en Home Assistant.',
      no_printers_sel: 'Ninguna impresora seleccionada',
      no_job: 'Sin trabajo',
      none_selected: 'Ninguno seleccionado',
      spool_lbl: 'Bobina',
      no_assigned_spools: 'Sin bobinas asignadas',
      no_assigned_ams: 'Sin bobinas asignadas en AMS',
      no_cover: 'Sin vista previa',
      close_lbl: 'Cerrar',
      err_prefix: 'Error',
      copy_failed: 'Error al copiar',
      json_copied: '¡JSON de diagnóstico copiado al portapapeles!',
      json_downloaded: '¡JSON de diagnóstico descargado!',
      dry_sess: 'Sesión de secado',
      active_dry_sess: 'Sesión de secado activa',
      del_dry_tip: 'Eliminar sesión de secado',
      maint_since: 'Uso desde el último mantenimiento',
      maint_chip: 'Mantenimiento',
      active_lbl: 'Activo',
      started_lbl: 'Iniciado',
      humidity_lbl: 'Humedad',
      elapsed_lbl: 'Tiempo transcurrido',
      target_rem_lbl: 'Objetivo / Restante',
      rem_prefix: 'restante:',
      linked_spools: 'Bobinas vinculadas:',
      click_zoom: 'Clic para ampliar',
      print_img_alt: 'Vista previa',
      click_open: 'clic para abrir',
      scale_online: 'Báscula en línea',
      scale_offline: 'Báscula desconectada',
      bambu_found: 'impresora(s) Bambu Lab encontrada(s)',
      archive_badge: 'Archivada',
      reset_saved: 'Reiniciado (guardar)',
      tare_sent: '¡Comando de tara enviado!',
      select_recipient: 'Selecciona al menos 1 destinatario primero.',
      sending_test: 'Enviando notificación de prueba...',
      test_title: 'Notificación de prueba BambuSpool',
      test_body: '¡Las notificaciones del panel BambuSpool funcionan!',
      test_sent: 'Notificación de prueba enviada',
      color_lbl: 'Color',
      door_open: 'La puerta de la cámara está abierta',
      del_btn: 'Eliminar',
      del_sec_title: 'Eliminadas recientemente (recuperación 48h)',
      restore_btn: 'Restaurar',
      rem_48h: 'restante',
      del_step1_title: 'Eliminar impresora (Paso 1 de 4)',
      del_step1_msg: '¿Seguro que quieres eliminar esta impresora? Se ocultará y podrá recuperarse durante 48 horas.',
      del_step1_btn: 'Continuar (1/4)',
      del_step2_title: 'Confirmar nombre (Paso 2 de 4)',
      del_step2_msg: 'Escribe el nombre exacto de la impresora para confirmar:',
      del_step2_btn: 'Confirmar nombre (2/4)',
      del_step3_title: 'Código de seguridad (Paso 3 de 4)',
      del_step3_msg: 'Escribe el código de 6 caracteres:',
      del_step3_btn: 'Confirmar código (3/4)',
      del_step4_title: 'Confirmación final (Paso 4 de 4)',
      del_step4_msg: 'Última comprobación: la impresora se eliminará y podrá recuperarse durante 48 horas.',
      del_step4_btn: 'Eliminar impresora (4/4)',
      cancel_btn: 'Cancelar',
      hide_archived_lbl: 'Ocultar bobinas archivadas en la biblioteca',
      nozzle_lbl: 'Boquilla',
      left_lbl: 'Izquierda',
      right_lbl: 'Derecha',
      skipped_lbl: 'omitidos',
    },
    it: {
      tab_printers: 'Stampanti',
      tab_filaments: 'Filamenti',
      tab_history: 'Cronologia',
      tab_drying: 'Essiccazione',
      tab_viewer: 'Visore 3D',
      tab_flows: 'Flussi',
      scale: 'Bilancia',
      in_use: 'IN USO',
      loaded: 'Caricato',
      empty: 'Vuoto',
      printing: 'In stampa',
      paused: 'In pausa',
      finished: 'Terminata',
      failed: 'Fallita',
      offline: 'Offline',
      idle: 'Inattiva',
      progress: 'Avanzamento',
      layer: 'Layer',
      settings_title: 'Impostazioni & Live MQTT',
      settings_sub: 'Notifiche BambuSpool, stampanti e messaggi broker dal vivo',
      lang_label: 'Lingua',
      save_btn: 'Salva impostazioni',
      test_btn: 'Test notifica',
      tare_btn: 'Tara bilancia',
      saved: 'Salvato!',
      loading: 'Caricamento...',
      hist_title: 'Cronologia Stampe',
      hist_search_ph: 'Cerca per lavoro, bobina o #ID...',
      all_printers: 'Tutte le stampanti',
      th_photo: 'Foto',
      th_date: 'Data',
      th_job: 'Lavoro',
      th_printer: 'Stampante',
      th_spool: 'Bobina',
      th_duration: 'Durata',
      th_layers: 'Layer',
      th_used: 'Usato',
      th_cost: 'Costo',
      hist_empty: 'Nessuna stampa trovata nella cronologia.',
      dry_search_ph: 'Cerca per #ID, filamento o origine (AMS / Manuale)...',
      th_source: 'Origine',
      th_temp: 'Temperatura',
      th_spools: 'Bobine',
      th_actions: 'Azioni',
      no_active_drying: 'Nessuna sessione di essiccazione attiva.',
      dry_empty: 'Nessuna sessione di essiccazione registrata.',
      tap_cover: 'Tocca per anteprima',
      hms_detected: 'Errore HMS rilevato!',
      print_err_detected: 'Errore di stampa rilevato!',
      tap_details: 'Tocca per dettagli',
      total_lbl: 'totale',
      nav_connection: 'Connessione e Stato',
      nav_appearance: 'Aspetto',
      sec_appearance: 'Schermo e Layout',
      ams_cols_lbl: 'Slot AMS per riga',
      ams_cols_1: '1 (impilati)',
      ams_cols_2: '2 affiancati',
      ams_cols_4: '4 affiancati',
      printer_layout_lbl: 'Layout stampanti',
      printer_layout_grid: 'Affiancate (colonne)',
      printer_layout_horiz: 'Impilate (stampante a sin., bobine a des.)',
      printer_cols_lbl: 'Stampanti per riga',
      printer_scale_lbl: 'Dimensione immagine stampante',
      printer_photo_vis_lbl: 'Mostra immagine stampante',
      vis_all: 'Ovunque',
      vis_desktop: 'Solo desktop',
      vis_mobile: 'Solo mobile',
      vis_none: 'Nascondi',
      sec_presets: 'Preset rapidi',
      preset_desktop_compact: 'Desktop (Compatto)',
      preset_desktop_grid4: 'Desktop (4 colonne)',
      preset_mobile: 'Mobile (Compatto)',
      preset_applied: 'Preset applicato — clicca Salva.',
      sec_prn_sensors: 'Sensori (auto / personalizza)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Sensore ore stampa',
      prn_sns_status: 'Sensore stato',
      prn_sns_prog: 'Sensore avanzamento',
      prn_sns_weight: 'Sensore peso',
      prn_sns_light: 'Luce camera',
      prn_sns_rem: 'Tempo rimanente',
      prn_sns_end: 'Ora fine',
      prn_sns_cl: 'Layer attuale',
      prn_sns_tl: 'Layer totali',
      prn_sns_phase: 'Fase attuale',
      prn_sns_nozt: 'Temp. ugello',
      prn_sns_noz_tgt: 'Temp. target ugello',
      prn_sns_bedt: 'Temp. piatto',
      prn_sns_bed_tgt: 'Temp. target piatto',
      prn_sns_chambt: 'Temp. camera',
      prn_sns_chamb_tgt: 'Temp. target camera',
      prn_sns_hms: 'Errori HMS',
      prn_sns_perr: 'Errore stampa',
      prn_sns_door: 'Sensore sportello',
      prn_sns_nozs: 'Diametro ugello',
      prn_sns_noztp: 'Tipo ugello',
      prn_sns_bedtp: 'Tipo piatto',
      prn_sns_job: 'Nome attività',
      prn_sns_cover: 'Immagine copertina',
      hours_short: 'h',
      nav_notifications: 'Notifiche',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Aiuto',
      sec_printers_auto: 'Stampanti (Rilevate automaticamente)',
      sec_live_status: 'Stato Connessione Live',
      checking: 'Verifica...',
      bambu_integ: 'Integrazione Bambu Lab',
      scale_action: 'Azione bilancia',
      sec_conn_disp: 'Connessione e Schermo',
      currency_via_ha: 'Valuta via HA',
      lang_auto: 'Automatico (Home Assistant)',
      spoolman_url_lbl: 'URL Server Spoolman',
      scale_host_lbl: 'IP / Host bilancia (opzionale)',
      scale_host_ph: 'Automatico via telemetria',
      default_tab_lbl: 'Scheda iniziale',
      sec_tab_order: 'Schede e Ordine',
      tab_min_one: 'Almeno una scheda deve rimanere visibile.',
      default_tab_last: 'Ricorda l’ultima aperta',
      photo_overlays_lbl: 'Overlay temperatura e stato sulla foto',
      maint_kg_lbl: 'Soglia manutenzione per stampante (kg, 0 = off)',
      sec_notif_thresh: 'Notifiche e Soglie',
      low_on_lbl: 'Avvisa per scorta bobina bassa',
      low_g_lbl: 'Soglia scorta bassa (grammi)',
      insuff_on_lbl: 'Avvisa se filamento insufficiente all’avvio',
      fail_on_lbl: 'Scala filamento su stampa fallita (avanzamento%)',
      hms_on_lbl: 'Avvisa su errore HMS / stampa',
      done_on_lbl: 'Avvisa al termine della stampa',
      dry_done_on_lbl: 'Avvisa al termine dell’essiccazione',
      flows_enabled_lbl: 'Abilita Flussi Visivi (Flow Builder)',
      abrasive_on_lbl: 'Avvisa filamento abrasivo su ugello inox',
      notify_svcs_lbl: 'Servizi di notifica',
      select_lbl: 'Seleziona...',
      sec_help_github: 'Aiuto e Supporto GitHub',
      help_intro: 'Hai un problema o vuoi segnalare un bug? Apri una issue su GitHub.',
      help_json_req: '<strong>Importante:</strong> Quando apri una issue su GitHub, <strong>includi sempre il JSON diagnostico</strong>.',
      gh_repo_btn: 'Repository GitHub',
      gh_issue_btn: 'Apri Issue su GitHub',
      sec_diag_export: 'Esporta JSON Diagnostico (nessun dato privato)',
      diag_desc: 'Esporta configurazione, entità rilevate e stato in JSON. IP, seriali e nomi dispositivi vengono anonimizzati.',
      copy_json_btn: 'Copia JSON',
      dl_json_btn: 'Scarica JSON',
      connected: 'Connesso',
      unknown: 'Sconosciuto',
      installed: 'Installato',
      no_printers: 'Nessuna stampante',
      not_installed: 'Non installato',
      waiting_mqtt: 'In attesa di messaggi MQTT su',
      no_ams: 'Nessun AMS',
      no_ams_ext: 'Nessun AMS (esterno)',
      active_ams_units: 'Unità AMS attive:',
      dash_name: 'Nome dashboard',
      scale_name: 'Nome bilancia',
      maint_reset: 'Reset manut.',
      maint_reset_tip: 'Azzera contatore manutenzione al totale attuale',
      no_printers_detected: 'Nessuna stampante Bambu Lab rilevata in Home Assistant.',
      no_printers_sel: 'Nessuna stampante selezionata',
      no_job: 'Nessun lavoro',
      none_selected: 'Nessuna selezione',
      spool_lbl: 'Bobina',
      no_assigned_spools: 'Nessuna bobina assegnata',
      no_assigned_ams: 'Nessuna bobina assegnata in AMS',
      no_cover: 'Nessuna anteprima',
      close_lbl: 'Chiudi',
      err_prefix: 'Errore',
      copy_failed: 'Copia fallita',
      json_copied: 'JSON diagnostico copiato negli appunti!',
      json_downloaded: 'JSON diagnostico scaricato!',
      dry_sess: 'Sessione essiccazione',
      active_dry_sess: 'Sessione essiccazione attiva',
      del_dry_tip: 'Elimina sessione essiccazione',
      maint_since: 'Uso dall’ultima manutenzione',
      maint_chip: 'Manutenzione',
      active_lbl: 'Attivo',
      started_lbl: 'Avviato',
      humidity_lbl: 'Umidità',
      elapsed_lbl: 'Tempo trascorso',
      target_rem_lbl: 'Obiettivo / Rimanente',
      rem_prefix: 'rimanente:',
      linked_spools: 'Bobine collegate:',
      click_zoom: 'Clicca per ingrandire',
      print_img_alt: 'Anteprima stampa',
      click_open: 'clicca per aprire',
      scale_online: 'Bilancia Online',
      scale_offline: 'Bilancia Offline',
      bambu_found: 'stampante/i Bambu Lab trovata/e',
      archive_badge: 'Archiviata',
      reset_saved: 'Azzerato (salva)',
      tare_sent: 'Comando tara inviato!',
      select_recipient: 'Seleziona almeno 1 destinatario.',
      sending_test: 'Invio notifica di test...',
      test_title: 'Notifica di Test BambuSpool',
      test_body: 'Le notifiche della dashboard BambuSpool funzionano!',
      test_sent: 'Notifica di test inviata',
      color_lbl: 'Colore',
      door_open: 'Lo sportello della camera è aperto',
      del_btn: 'Elimina',
      del_sec_title: 'Eliminate di recente (recupero 48h)',
      restore_btn: 'Ripristina',
      rem_48h: 'rimanente',
      del_step1_title: 'Elimina stampante (Passo 1 di 4)',
      del_step1_msg: 'Vuoi davvero eliminare questa stampante? Rimarrà recuperabile per 48 ore.',
      del_step1_btn: 'Continua (1/4)',
      del_step2_title: 'Conferma nome (Passo 2 di 4)',
      del_step2_msg: 'Digita il nome esatto della stampante per confermare:',
      del_step2_btn: 'Conferma nome (2/4)',
      del_step3_title: 'Codice di sicurezza (Passo 3 di 4)',
      del_step3_msg: 'Digita il codice di 6 caratteri qui sotto:',
      del_step3_btn: 'Conferma codice (3/4)',
      del_step4_title: 'Conferma finale (Passo 4 di 4)',
      del_step4_msg: 'Controllo finale: la stampante verrà rimossa e sarà recuperabile per 48 ore.',
      del_step4_btn: 'Elimina stampante (4/4)',
      cancel_btn: 'Annulla',
      hide_archived_lbl: 'Nascondi bobine archiviate nella libreria',
      nozzle_lbl: 'Ugello',
      left_lbl: 'Sinistra',
      right_lbl: 'Destra',
      skipped_lbl: 'saltati',
    },
    pl: {
      tab_printers: 'Drukarki',
      tab_filaments: 'Filamenty',
      tab_history: 'Historia',
      tab_drying: 'Suszenie',
      tab_viewer: 'Podgląd 3D',
      tab_flows: 'Przepływy',
      scale: 'Waga',
      in_use: 'W UŻYCIU',
      loaded: 'Załadowano',
      empty: 'Puste',
      printing: 'Drukowanie',
      paused: 'Wstrzymano',
      finished: 'Zakończono',
      failed: 'Błąd',
      offline: 'Offline',
      idle: 'Bezczynna',
      progress: 'Postęp',
      layer: 'Warstwa',
      settings_title: 'Ustawienia i Live MQTT',
      settings_sub: 'Powiadomienia BambuSpool, konfiguracja drukarek i komunikaty MQTT',
      lang_label: 'Język',
      save_btn: 'Zapisz ustawienia',
      test_btn: 'Testuj powiadomienie',
      tare_btn: 'Taruj wagę',
      saved: 'Zapisano!',
      loading: 'Ładowanie...',
      hist_title: 'Historia Wydruków',
      hist_search_ph: 'Szukaj po nazwie, szpuli lub #ID...',
      all_printers: 'Wszystkie drukarki',
      th_photo: 'Zdjęcie',
      th_date: 'Data',
      th_job: 'Zadanie',
      th_printer: 'Drukarka',
      th_spool: 'Szpula',
      th_duration: 'Czas',
      th_layers: 'Warstwy',
      th_used: 'Zużyto',
      th_cost: 'Koszt',
      hist_empty: 'Brak wydruków w historii.',
      dry_search_ph: 'Szukaj po #ID szpuli, filamencie lub źródle (AMS / Ręcznie)...',
      th_source: 'Źródło',
      th_temp: 'Temperatura',
      th_spools: 'Szpule',
      th_actions: 'Akcje',
      no_active_drying: 'Brak aktywnej sesji suszenia.',
      dry_empty: 'Brak zapisanych sesji suszenia.',
      tap_cover: 'Kliknij, aby powiększyć podgląd',
      hms_detected: 'Wykryto błąd HMS!',
      print_err_detected: 'Wykryto błąd druku!',
      tap_details: 'Kliknij po szczegóły',
      total_lbl: 'łącznie',
      nav_connection: 'Połączenie i Status',
      nav_appearance: 'Wygląd',
      sec_appearance: 'Wyświetlanie i Układ',
      ams_cols_lbl: 'Sloty AMS w rzędzie',
      ams_cols_1: '1 (pionowo)',
      ams_cols_2: '2 obok siebie',
      ams_cols_4: '4 obok siebie',
      printer_layout_lbl: 'Układ drukarek',
      printer_layout_grid: 'Obok siebie (kolumny)',
      printer_layout_horiz: 'Pionowo (drukarka po lewej, szpule po prawej)',
      printer_cols_lbl: 'Drukarki w rzędzie',
      printer_scale_lbl: 'Rozmiar obrazu drukarki',
      printer_photo_vis_lbl: 'Pokaż obraz drukarki',
      vis_all: 'Wszędzie',
      vis_desktop: 'Tylko komputer',
      vis_mobile: 'Tylko telefon',
      vis_none: 'Ukryj',
      sec_presets: 'Szybkie presety',
      preset_desktop_compact: 'Komputer (Kompaktowy)',
      preset_desktop_grid4: 'Komputer (4 kolumny)',
      preset_mobile: 'Telefon (Kompaktowy)',
      preset_applied: 'Preset zastosowany — kliknij Zapisz.',
      sec_prn_sensors: 'Czujniki (auto / własne)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Czujnik godzin druku',
      prn_sns_status: 'Czujnik statusu',
      prn_sns_prog: 'Czujnik postępu',
      prn_sns_weight: 'Czujnik wagi druku',
      prn_sns_light: 'Oświetlenie komory',
      prn_sns_rem: 'Pozostały czas',
      prn_sns_end: 'Czas zakończenia',
      prn_sns_cl: 'Bieżąca warstwa',
      prn_sns_tl: 'Wszystkie warstwy',
      prn_sns_phase: 'Bieżący etap',
      prn_sns_nozt: 'Temp. dyszy',
      prn_sns_noz_tgt: 'Docelowa temp. dyszy',
      prn_sns_bedt: 'Temp. stołu',
      prn_sns_bed_tgt: 'Docelowa temp. stołu',
      prn_sns_chambt: 'Temp. komory',
      prn_sns_chamb_tgt: 'Docelowa temp. komory',
      prn_sns_hms: 'Błędy HMS',
      prn_sns_perr: 'Błąd druku',
      prn_sns_door: 'Czujnik drzwi',
      prn_sns_nozs: 'Rozmiar dyszy',
      prn_sns_noztp: 'Typ dyszy',
      prn_sns_bedtp: 'Typ stołu',
      prn_sns_job: 'Nazwa zadania',
      prn_sns_cover: 'Okładka wydruku',
      hours_short: 'godz',
      nav_notifications: 'Powiadomienia',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Pomoc',
      sec_printers_auto: 'Drukarki (Wykryte automatycznie)',
      sec_live_status: 'Status Połączenia na Żywo',
      checking: 'Sprawdzanie...',
      bambu_integ: 'Integracja Bambu Lab',
      scale_action: 'Akcja wagi',
      sec_conn_disp: 'Połączenie i Wyświetlanie',
      currency_via_ha: 'Waluta z HA',
      lang_auto: 'Automatyczny (Home Assistant)',
      spoolman_url_lbl: 'URL serwera Spoolman',
      scale_host_lbl: 'IP / Host wagi (opcjonalnie)',
      scale_host_ph: 'Automatycznie przez telemetrię',
      default_tab_lbl: 'Domyślna zakładka startowa',
      sec_tab_order: 'Zakładki i Kolejność',
      tab_min_one: 'Przynajmniej jedna zakładka musi pozostać widoczna.',
      default_tab_last: 'Zapamiętaj ostatnio otwartą',
      photo_overlays_lbl: 'Nakładki temperatur i statusu na zdjęciu drukarki',
      maint_kg_lbl: 'Próg konserwacji na drukarkę (kg, 0 = wył.)',
      sec_notif_thresh: 'Powiadomienia i Progi',
      low_on_lbl: 'Powiadamiaj o niskim stanie szpuli',
      low_g_lbl: 'Próg niskiego stanu (gramy)',
      insuff_on_lbl: 'Ostrzegaj o za małej ilości filamentu na starcie',
      fail_on_lbl: 'Odejmij filament przy nieudanym druku (postęp%)',
      hms_on_lbl: 'Powiadamiaj o błędach HMS / druku',
      done_on_lbl: 'Powiadamiaj po zakończeniu druku',
      dry_done_on_lbl: 'Powiadamiaj po zakończeniu suszenia',
      flows_enabled_lbl: 'Włącz Przepływy Wizualne (Flow Builder)',
      abrasive_on_lbl: 'Ostrzegaj o ściernym filamencie na stalowej dyszy',
      notify_svcs_lbl: 'Usługi powiadomień',
      select_lbl: 'Wybierz...',
      sec_help_github: 'Pomoc i Wsparcie GitHub',
      help_intro: 'Masz problem lub chcesz zgłosić błąd/pomysł? Otwórz zgłoszenie na GitHub.',
      help_json_req: '<strong>Ważne:</strong> Zgłaszając problem na GitHub, <strong>zawsze dołączaj plik JSON diagnostyki</strong>.',
      gh_repo_btn: 'Repozytorium GitHub',
      gh_issue_btn: 'Otwórz Issue na GitHub',
      sec_diag_export: 'Eksportuj JSON Diagnostyczny (bez danych prywatnych)',
      diag_desc: 'Eksportuje konfigurację, wykryte encje i status do JSON. Adresy IP, numery seryjne i nazwy urządzeń są anonimizowane.',
      copy_json_btn: 'Kopiuj JSON',
      dl_json_btn: 'Pobierz JSON',
      connected: 'Połączono',
      unknown: 'Nieznany',
      installed: 'Zainstalowano',
      no_printers: 'Brak drukarek',
      not_installed: 'Nie zainstalowano',
      waiting_mqtt: 'Oczekiwanie na wiadomości MQTT na',
      no_ams: 'Brak AMS',
      no_ams_ext: 'Brak AMS (zewnętrzna)',
      active_ams_units: 'Aktywne jednostki AMS:',
      dash_name: 'Nazwa w panelu',
      scale_name: 'Nazwa na wadze',
      maint_reset: 'Resetuj kons.',
      maint_reset_tip: 'Resetuj licznik konserwacji do bieżącego zużycia',
      no_printers_detected: 'Nie wykryto drukarek Bambu Lab w Home Assistant.',
      no_printers_sel: 'Nie wybrano drukarek',
      no_job: 'Brak zadania',
      none_selected: 'Nic nie wybrano',
      spool_lbl: 'Szpula',
      no_assigned_spools: 'Brak przypisanych szpul',
      no_assigned_ams: 'Brak przypisanych szpul w AMS',
      no_cover: 'Brak podglądu',
      close_lbl: 'Zamknij',
      err_prefix: 'Błąd',
      copy_failed: 'Kopiowanie nie powiodło się',
      json_copied: 'JSON diagnostyczny skopiowany do schowka!',
      json_downloaded: 'JSON diagnostyczny pobrany!',
      dry_sess: 'Sesja suszenia',
      active_dry_sess: 'Aktywna sesja suszenia',
      del_dry_tip: 'Usuń sesję suszenia',
      maint_since: 'Zużycie od ostatniej konserwacji',
      maint_chip: 'Konserwacja',
      active_lbl: 'Aktywne',
      started_lbl: 'Rozpoczęto',
      humidity_lbl: 'Wilgotność',
      elapsed_lbl: 'Czas trwania',
      target_rem_lbl: 'Cel / Pozostało',
      rem_prefix: 'pozostało:',
      linked_spools: 'Powiązane szpule:',
      click_zoom: 'Kliknij, aby powiększyć',
      print_img_alt: 'Podgląd wydruku',
      click_open: 'kliknij, aby otworzyć',
      scale_online: 'Waga Online',
      scale_offline: 'Waga Offline',
      bambu_found: 'wykryte drukarki Bambu Lab',
      archive_badge: 'Archiwum',
      reset_saved: 'Zresetowano (zapisz)',
      tare_sent: 'Wysłano polecenie tarowania!',
      select_recipient: 'Wybierz najpierw co najmniej 1 odbiorcę.',
      sending_test: 'Wysyłanie testowego powiadomienia...',
      test_title: 'Powiadomienie testowe BambuSpool',
      test_body: 'Powiadomienia z panelu BambuSpool działają!',
      test_sent: 'Wysłano powiadomienie testowe',
      color_lbl: 'Kolor',
      door_open: 'Drzwi komory są otwarte',
      del_btn: 'Usuń',
      del_sec_title: 'Ostatnio usunięte (odzyskiwanie 48h)',
      restore_btn: 'Przywróć',
      rem_48h: 'pozostało',
      del_step1_title: 'Usuń drukarkę (Krok 1 z 4)',
      del_step1_msg: 'Czy na pewno chcesz usunąć tę drukarkę? Pozostanie w koszu przez 48 godzin.',
      del_step1_btn: 'Dalej (1/4)',
      del_step2_title: 'Potwierdź nazwę (Krok 2 z 4)',
      del_step2_msg: 'Wpisz dokładną nazwę drukarki, aby potwierdzić:',
      del_step2_btn: 'Potwierdź nazwę (2/4)',
      del_step3_title: 'Kod zabezpieczający (Krok 3 z 4)',
      del_step3_msg: 'Wpisz 6-znakowy kod poniżej:',
      del_step3_btn: 'Potwierdź kod (3/4)',
      del_step4_title: 'Ostateczne potwierdzenie (Krok 4 z 4)',
      del_step4_msg: 'Ostatnie sprawdzenie: drukarka zostanie usunięta i będzie możliwa do odzyskania przez 48 godzin.',
      del_step4_btn: 'Usuń drukarkę (4/4)',
      cancel_btn: 'Anuluj',
      hide_archived_lbl: 'Ukryj zarchiwizowane szpule w bibliotece',
      nozzle_lbl: 'Dysza',
      left_lbl: 'Lewo',
      right_lbl: 'Prawo',
      skipped_lbl: 'pominięte',
    },
    pt: {
      tab_printers: 'Impressoras',
      tab_filaments: 'Filamentos',
      tab_history: 'Histórico',
      tab_drying: 'Secagem',
      tab_viewer: 'Visor 3D',
      tab_flows: 'Fluxos',
      scale: 'Balança',
      in_use: 'EM USO',
      loaded: 'Carregado',
      empty: 'Vazio',
      printing: 'Imprimindo',
      paused: 'Pausado',
      finished: 'Concluído',
      failed: 'Falhou',
      offline: 'Offline',
      idle: 'Ocioso',
      progress: 'Progresso',
      layer: 'Camada',
      settings_title: 'Configurações e Live MQTT',
      settings_sub: 'Notificações BambuSpool, impressoras e mensagens ao vivo',
      lang_label: 'Idioma',
      save_btn: 'Salvar configurações',
      test_btn: 'Testar notificação',
      tare_btn: 'Tarar balança',
      saved: 'Salvo!',
      loading: 'Carregando...',
      hist_title: 'Histórico de Impressão',
      hist_search_ph: 'Buscar por trabalho, bobina ou #ID...',
      all_printers: 'Todas as impressoras',
      th_photo: 'Foto',
      th_date: 'Data',
      th_job: 'Trabalho',
      th_printer: 'Impressora',
      th_spool: 'Bobina',
      th_duration: 'Duração',
      th_layers: 'Camadas',
      th_used: 'Usado',
      th_cost: 'Custo',
      hist_empty: 'Nenhuma impressão no histórico ainda.',
      dry_search_ph: 'Buscar por #ID, filamento ou origem (AMS / Manual)...',
      th_source: 'Origem',
      th_temp: 'Temperatura',
      th_spools: 'Bobinas',
      th_actions: 'Ações',
      no_active_drying: 'Nenhuma sessão de secagem ativa.',
      dry_empty: 'Nenhuma sessão de secagem registrada.',
      tap_cover: 'Toque para visualizar',
      hms_detected: 'Erro HMS detectado!',
      print_err_detected: 'Erro de impressão detectado!',
      tap_details: 'Toque para detalhes',
      total_lbl: 'total',
      nav_connection: 'Conexão e Status',
      nav_appearance: 'Aparência',
      sec_appearance: 'Exibição e Layout',
      ams_cols_lbl: 'Slots AMS por linha',
      ams_cols_1: '1 (empilhados)',
      ams_cols_2: '2 lado a lado',
      ams_cols_4: '4 lado a lado',
      printer_layout_lbl: 'Layout de impressoras',
      printer_layout_grid: 'Lado a lado (colunas)',
      printer_layout_horiz: 'Empilhadas (impressora esq., bobinas dir.)',
      printer_cols_lbl: 'Impressoras por linha',
      printer_scale_lbl: 'Tamanho da imagem',
      printer_photo_vis_lbl: 'Mostrar imagem da impressora',
      vis_all: 'Em todo lugar',
      vis_desktop: 'Somente desktop',
      vis_mobile: 'Somente celular',
      vis_none: 'Ocultar',
      sec_presets: 'Predefinições rápidas',
      preset_desktop_compact: 'Desktop (Compacto)',
      preset_desktop_grid4: 'Desktop (4 colunas)',
      preset_mobile: 'Celular (Compacto)',
      preset_applied: 'Predefinição aplicada — clique em Salvar.',
      sec_prn_sensors: 'Sensores (auto / personalizar)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Sensor de horas',
      prn_sns_status: 'Sensor de status',
      prn_sns_prog: 'Sensor de progresso',
      prn_sns_weight: 'Sensor de peso',
      prn_sns_light: 'Luz da câmara',
      prn_sns_rem: 'Tempo restante',
      prn_sns_end: 'Hora de término',
      prn_sns_cl: 'Camada atual',
      prn_sns_tl: 'Total de camadas',
      prn_sns_phase: 'Etapa atual',
      prn_sns_nozt: 'Temp. do bico',
      prn_sns_noz_tgt: 'Temp. alvo do bico',
      prn_sns_bedt: 'Temp. da mesa',
      prn_sns_bed_tgt: 'Temp. alvo da mesa',
      prn_sns_chambt: 'Temp. da câmara',
      prn_sns_chamb_tgt: 'Temp. alvo da câmara',
      prn_sns_hms: 'Erros HMS',
      prn_sns_perr: 'Erro de impressão',
      prn_sns_door: 'Sensor da porta',
      prn_sns_nozs: 'Tamanho do bico',
      prn_sns_noztp: 'Tipo do bico',
      prn_sns_bedtp: 'Tipo de mesa',
      prn_sns_job: 'Nome da tarefa',
      prn_sns_cover: 'Imagem de capa',
      hours_short: 'h',
      nav_notifications: 'Notificações',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Ajuda',
      sec_printers_auto: 'Impressoras (Detectadas automaticamente)',
      sec_live_status: 'Status de Conexão ao Vivo',
      checking: 'Verificando...',
      bambu_integ: 'Integração Bambu Lab',
      scale_action: 'Ação da balança',
      sec_conn_disp: 'Conexão e Exibição',
      currency_via_ha: 'Moeda via HA',
      lang_auto: 'Automático (Home Assistant)',
      spoolman_url_lbl: 'URL do Servidor Spoolman',
      scale_host_lbl: 'IP / Host da balança (opcional)',
      scale_host_ph: 'Automático via telemetria',
      default_tab_lbl: 'Aba inicial padrão',
      sec_tab_order: 'Abas e Ordem',
      tab_min_one: 'Pelo menos uma aba deve permanecer visível.',
      default_tab_last: 'Lembrar última aberta',
      photo_overlays_lbl: 'Sobreposições de temperatura e status na foto',
      maint_kg_lbl: 'Limite de manutenção por impressora (kg, 0 = off)',
      sec_notif_thresh: 'Notificações e Limites',
      low_on_lbl: 'Notificar estoque baixo de bobina',
      low_g_lbl: 'Limite de estoque baixo (gramas)',
      insuff_on_lbl: 'Avisar se filamento insuficiente ao iniciar',
      fail_on_lbl: 'Deduzir filamento em falha (progresso%)',
      hms_on_lbl: 'Notificar em erro HMS / impressão',
      done_on_lbl: 'Notificar quando a impressão terminar',
      dry_done_on_lbl: 'Notificar quando a secagem terminar',
      flows_enabled_lbl: 'Ativar Fluxos Visuais (Flow Builder)',
      abrasive_on_lbl: 'Avisar filamento abrasivo em bico de aço inox',
      notify_svcs_lbl: 'Serviço(s) de notificação',
      select_lbl: 'Selecionar...',
      sec_help_github: 'Ajuda e Suporte GitHub',
      help_intro: 'Encontrou algum problema ou quer sugerir algo? Abra uma issue no GitHub.',
      help_json_req: '<strong>Importante:</strong> Ao abrir uma issue no GitHub, <strong>inclua sempre o JSON de diagnóstico</strong>.',
      gh_repo_btn: 'Repositório GitHub',
      gh_issue_btn: 'Abrir Issue no GitHub',
      sec_diag_export: 'Exportar JSON de Diagnóstico (sem dados privados)',
      diag_desc: 'Exporta configurações, entidades detectadas e status em JSON. IPs, números de série e dispositivos são anonimizados.',
      copy_json_btn: 'Copiar JSON',
      dl_json_btn: 'Baixar JSON',
      connected: 'Conectado',
      unknown: 'Desconhecido',
      installed: 'Instalado',
      no_printers: 'Sem impressoras',
      not_installed: 'Não instalado',
      waiting_mqtt: 'Aguardando mensagens MQTT em',
      no_ams: 'Sem AMS',
      no_ams_ext: 'Sem AMS (externo)',
      active_ams_units: 'Unidades AMS ativas:',
      dash_name: 'Nome no painel',
      scale_name: 'Nome na balança',
      maint_reset: 'Zerar manut.',
      maint_reset_tip: 'Zerar contador de manutenção para o total atual',
      no_printers_detected: 'Nenhuma impressora Bambu Lab detectada no Home Assistant.',
      no_printers_sel: 'Nenhuma impressora selecionada',
      no_job: 'Sem trabalho',
      none_selected: 'Nenhum selecionado',
      spool_lbl: 'Bobina',
      no_assigned_spools: 'Sem bobinas atribuídas',
      no_assigned_ams: 'Sem bobinas atribuídas no AMS',
      no_cover: 'Sem pré-visualização',
      close_lbl: 'Fechar',
      err_prefix: 'Erro',
      copy_failed: 'Falha ao copiar',
      json_copied: 'JSON de diagnóstico copiado!',
      json_downloaded: 'JSON de diagnóstico baixado!',
      dry_sess: 'Sessão de secagem',
      active_dry_sess: 'Sessão de secagem ativa',
      del_dry_tip: 'Excluir sessão de secagem',
      maint_since: 'Uso desde a última manutenção',
      maint_chip: 'Manutenção',
      active_lbl: 'Ativo',
      started_lbl: 'Iniciado',
      humidity_lbl: 'Umidade',
      elapsed_lbl: 'Tempo decorrido',
      target_rem_lbl: 'Alvo / Restante',
      rem_prefix: 'restante:',
      linked_spools: 'Bobinas vinculadas:',
      click_zoom: 'Clique para ampliar',
      print_img_alt: 'Pré-visualização',
      click_open: 'clique para abrir',
      scale_online: 'Balança Online',
      scale_offline: 'Balança Offline',
      bambu_found: 'impressora(s) Bambu Lab encontrada(s)',
      archive_badge: 'Arquivada',
      reset_saved: 'Zerado (salvar)',
      tare_sent: 'Comando de tara enviado!',
      select_recipient: 'Selecione pelo menos 1 destinatário.',
      sending_test: 'Enviando notificação de teste...',
      test_title: 'Notificação de Teste BambuSpool',
      test_body: 'As notificações do painel BambuSpool estão funcionando!',
      test_sent: 'Notificação de teste enviada',
      color_lbl: 'Cor',
      door_open: 'A porta da câmara está aberta',
      del_btn: 'Excluir',
      del_sec_title: 'Excluídas recentemente (recuperação 48h)',
      restore_btn: 'Restaurar',
      rem_48h: 'restante',
      del_step1_title: 'Excluir impressora (Passo 1 de 4)',
      del_step1_msg: 'Tem certeza de que deseja excluir esta impressora? Ela ficará recuperável por 48 horas.',
      del_step1_btn: 'Continuar (1/4)',
      del_step2_title: 'Confirmar nome (Passo 2 de 4)',
      del_step2_msg: 'Digite o nome exato da impressora para confirmar:',
      del_step2_btn: 'Confirmar nome (2/4)',
      del_step3_title: 'Código de segurança (Passo 3 de 4)',
      del_step3_msg: 'Digite o código de 6 caracteres abaixo:',
      del_step3_btn: 'Confirmar código (3/4)',
      del_step4_title: 'Confirmação final (Passo 4 de 4)',
      del_step4_msg: 'Verificação final: a impressora será removida e poderá ser recuperada por 48 horas.',
      del_step4_btn: 'Excluir impressora (4/4)',
      cancel_btn: 'Cancelar',
      hide_archived_lbl: 'Ocultar bobinas arquivadas na biblioteca',
      nozzle_lbl: 'Bico',
      left_lbl: 'Esquerda',
      right_lbl: 'Direita',
      skipped_lbl: 'ignorados',
    },
    cs: {
      tab_printers: 'Tiskárny',
      tab_filaments: 'Filamenty',
      tab_history: 'Historie',
      tab_drying: 'Sušení',
      tab_viewer: '3D Prohlížeč',
      tab_flows: 'Toky',
      scale: 'Váha',
      in_use: 'POUŽÍVÁ SE',
      loaded: 'Načteno',
      empty: 'Prázdný',
      printing: 'Tiskne',
      paused: 'Pozastaveno',
      finished: 'Dokončeno',
      failed: 'Selhalo',
      offline: 'Offline',
      idle: 'Nečinná',
      progress: 'Průběh',
      layer: 'Vrstva',
      settings_title: 'Nastavení a Live MQTT',
      settings_sub: 'Oznámení BambuSpool, nastavení tiskáren a živé MQTT zprávy',
      lang_label: 'Jazyk',
      save_btn: 'Uložit nastavení',
      test_btn: 'Test oznámení',
      tare_btn: 'Tárovat váhu',
      saved: 'Uloženo!',
      loading: 'Načítání...',
      hist_title: 'Historie Tisku',
      hist_search_ph: 'Hledat podle úlohy, cívky nebo #ID...',
      all_printers: 'Všechny tiskárny',
      th_photo: 'Foto',
      th_date: 'Datum',
      th_job: 'Úloha',
      th_printer: 'Tiskárna',
      th_spool: 'Cívka',
      th_duration: 'Trvání',
      th_layers: 'Vrstvy',
      th_used: 'Spotřeba',
      th_cost: 'Cena',
      hist_empty: 'V historii zatím nejsou žádné tisky.',
      dry_search_ph: 'Hledat podle #ID cívky, filamentu nebo zdroje (AMS / Ručně)...',
      th_source: 'Zdroj',
      th_temp: 'Teplota',
      th_spools: 'Cívky',
      th_actions: 'Akce',
      no_active_drying: 'Aktuálně neběží žádná sušicí relace.',
      dry_empty: 'Zatím nejsou zaznamenány žádné sušicí relace.',
      tap_cover: 'Klepněte pro náhled',
      hms_detected: 'Zjištěna chyba HMS!',
      print_err_detected: 'Zjištěna chyba tisku!',
      tap_details: 'Klepněte pro detaily',
      total_lbl: 'celkem',
      nav_connection: 'Připojení a Stav',
      nav_appearance: 'Vzhled',
      sec_appearance: 'Zobrazení a Rozvržení',
      ams_cols_lbl: 'AMS slotů v řadě',
      ams_cols_1: '1 (pod sebou)',
      ams_cols_2: '2 vedle sebe',
      ams_cols_4: '4 vedle sebe',
      printer_layout_lbl: 'Rozvržení tiskáren',
      printer_layout_grid: 'Vedle sebe (sloupce)',
      printer_layout_horiz: 'Pod sebou (tiskárna vlevo, cívky vpravo)',
      printer_cols_lbl: 'Tiskáren v řadě',
      printer_scale_lbl: 'Velikost obrázku tiskárny',
      printer_photo_vis_lbl: 'Zobrazit obrázek tiskárny',
      vis_all: 'Všude',
      vis_desktop: 'Pouze počítač',
      vis_mobile: 'Pouze mobil',
      vis_none: 'Skrýt',
      sec_presets: 'Rychlé předvolby',
      preset_desktop_compact: 'Počítač (Kompaktní)',
      preset_desktop_grid4: 'Počítač (4 sloupce)',
      preset_mobile: 'Mobil (Kompaktní)',
      preset_applied: 'Předvolba použita — klikněte na Uložit.',
      sec_prn_sensors: 'Senzory (auto / vlastní)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Senzor hodin tisku',
      prn_sns_status: 'Senzor stavu',
      prn_sns_prog: 'Senzor průběhu',
      prn_sns_weight: 'Senzor hmotnosti',
      prn_sns_light: 'Osvětlení komory',
      prn_sns_rem: 'Zbývající čas',
      prn_sns_end: 'Čas dokončení',
      prn_sns_cl: 'Aktuální vrstva',
      prn_sns_tl: 'Celkem vrstev',
      prn_sns_phase: 'Aktuální fáze',
      prn_sns_nozt: 'Teplota trysky',
      prn_sns_noz_tgt: 'Cílová tepl. trysky',
      prn_sns_bedt: 'Teplota podložky',
      prn_sns_bed_tgt: 'Cílová tepl. podložky',
      prn_sns_chambt: 'Teplota komory',
      prn_sns_chamb_tgt: 'Cílová tepl. komory',
      prn_sns_hms: 'Chyby HMS',
      prn_sns_perr: 'Chyba tisku',
      prn_sns_door: 'Senzor dvířek',
      prn_sns_nozs: 'Velikost trysky',
      prn_sns_noztp: 'Typ trysky',
      prn_sns_bedtp: 'Typ podložky',
      prn_sns_job: 'Název úlohy',
      prn_sns_cover: 'Náhled tisku',
      hours_short: 'h',
      nav_notifications: 'Oznámení',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Nápověda',
      sec_printers_auto: 'Tiskárny (Automaticky nalezené)',
      sec_live_status: 'Živý stav připojení',
      checking: 'Kontrola...',
      bambu_integ: 'Integrace Bambu Lab',
      scale_action: 'Akce váhy',
      sec_conn_disp: 'Připojení a Zobrazení',
      currency_via_ha: 'Měna přes HA',
      lang_auto: 'Automaticky (Home Assistant)',
      spoolman_url_lbl: 'URL serveru Spoolman',
      scale_host_lbl: 'IP / Host váhy (volitelné)',
      scale_host_ph: 'Automaticky přes telemetrii',
      default_tab_lbl: 'Výchozí karta',
      sec_tab_order: 'Karty a Pořadí',
      tab_min_one: 'Alespoň jedna karta musí zůstat viditelná.',
      default_tab_last: 'Zapamatovat poslední otevřenou',
      photo_overlays_lbl: 'Zobrazit teploty a stav na fotce tiskárny',
      maint_kg_lbl: 'Limit údržby na tiskárnu (kg, 0 = vyp.)',
      sec_notif_thresh: 'Oznámení a Limity',
      low_on_lbl: 'Upozornit při nízké zásobě cívky',
      low_g_lbl: 'Limit nízké zásoby (gramy)',
      insuff_on_lbl: 'Varovat při nedostatku filamentu na začátku',
      fail_on_lbl: 'Odečíst filament při selhání tisku (průběh%)',
      hms_on_lbl: 'Upozornit na chybu HMS / tisku',
      done_on_lbl: 'Upozornit po dokončení tisku',
      dry_done_on_lbl: 'Upozornit po dokončení sušení',
      flows_enabled_lbl: 'Povolit Vizuální Toky (Flow Builder)',
      abrasive_on_lbl: 'Varovat při abrazivním filamentu na ocelové trysce',
      notify_svcs_lbl: 'Služba oznámení',
      select_lbl: 'Vybrat...',
      sec_help_github: 'Nápověda a Podpora GitHub',
      help_intro: 'Máte problém nebo chcete nahlásit chybu? Otevřete issue na GitHubu.',
      help_json_req: '<strong>Důležité:</strong> Při vytváření issue na GitHubu <strong>vždy přiložte diagnostický JSON</strong>.',
      gh_repo_btn: 'GitHub Repozitář',
      gh_issue_btn: 'Otevřít Issue na GitHubu',
      sec_diag_export: 'Export diagnostického JSON (bez soukromých dat)',
      diag_desc: 'Exportuje konfiguraci, entity a stav jako JSON. IP adresy, sériová čísla a názvy zařízení jsou anonymizovány.',
      copy_json_btn: 'Kopírovat JSON',
      dl_json_btn: 'Stáhnout JSON',
      connected: 'Připojeno',
      unknown: 'Neznámý',
      installed: 'Nainstalováno',
      no_printers: 'Žádné tiskárny',
      not_installed: 'Nenainstalováno',
      waiting_mqtt: 'Čekání na MQTT zprávy na',
      no_ams: 'Bez AMS',
      no_ams_ext: 'Bez AMS (externí)',
      active_ams_units: 'Aktivní jednotky AMS:',
      dash_name: 'Název na panelu',
      scale_name: 'Název na váze',
      maint_reset: 'Reset údržby',
      maint_reset_tip: 'Vynulovat počitadlo údržby na aktuální součet',
      no_printers_detected: 'V Home Assistant nebyly nalezeny žádné tiskárny Bambu Lab.',
      no_printers_sel: 'Nevybrána žádná tiskárna',
      no_job: 'Žádná úloha',
      none_selected: 'Nic nevybráno',
      spool_lbl: 'Cívka',
      no_assigned_spools: 'Žádné přiřazené cívky',
      no_assigned_ams: 'Žádné přiřazené cívky v AMS',
      no_cover: 'Bez náhledu',
      close_lbl: 'Zavřít',
      err_prefix: 'Chyba',
      copy_failed: 'Kopírování selhalo',
      json_copied: 'Diagnostický JSON zkopírován!',
      json_downloaded: 'Diagnostický JSON stažen!',
      dry_sess: 'Sušicí relace',
      active_dry_sess: 'Aktivní sušicí relace',
      del_dry_tip: 'Smazat sušicí relaci',
      maint_since: 'Spotřeba od poslední údržby',
      maint_chip: 'Údržba',
      active_lbl: 'Aktivní',
      started_lbl: 'Spuštěno',
      humidity_lbl: 'Vlhkost',
      elapsed_lbl: 'Uplynulý čas',
      target_rem_lbl: 'Cíl / Zbývá',
      rem_prefix: 'zbývá:',
      linked_spools: 'Propojené cívky:',
      click_zoom: 'Klikněte pro zvětšení',
      print_img_alt: 'Náhled tisku',
      click_open: 'klikněte pro otevření',
      scale_online: 'Váha Online',
      scale_offline: 'Váha Offline',
      bambu_found: 'nalezených tiskáren Bambu Lab',
      archive_badge: 'Archiv',
      reset_saved: 'Vynulováno (uložte)',
      tare_sent: 'Příkaz tárování odeslán!',
      select_recipient: 'Nejprve vyberte alespoň 1 příjemce.',
      sending_test: 'Odesílání testovacího oznámení...',
      test_title: 'Testovací oznámení BambuSpool',
      test_body: 'Oznámení z panelu BambuSpool fungují!',
      test_sent: 'Testovací oznámení odesláno',
      color_lbl: 'Barva',
      door_open: 'Dvířka komory jsou otevřená',
      del_btn: 'Smazat',
      del_sec_title: 'Nedávno smazané (obnova 48h)',
      restore_btn: 'Obnovit',
      rem_48h: 'zbývá',
      del_step1_title: 'Smazat tiskárnu (Krok 1 ze 4)',
      del_step1_msg: 'Opravdu chcete smazat tuto tiskárnu? Bude možné ji obnovit po dobu 48 hodin.',
      del_step1_btn: 'Pokračovat (1/4)',
      del_step2_title: 'Potvrdit název (Krok 2 ze 4)',
      del_step2_msg: 'Pro potvrzení zadejte přesný název tiskárny:',
      del_step2_btn: 'Potvrdit název (2/4)',
      del_step3_title: 'Bezpečnostní kód (Krok 3 ze 4)',
      del_step3_msg: 'Zadejte níže uvedený 6místný kód:',
      del_step3_btn: 'Potvrdit kód (3/4)',
      del_step4_title: 'Závěrečné potvrzení (Krok 4 ze 4)',
      del_step4_msg: 'Poslední kontrola: tiskárna bude odstraněna a půjde obnovit po dobu 48 hodin.',
      del_step4_btn: 'Smazat tiskárnu (4/4)',
      cancel_btn: 'Zrušit',
      hide_archived_lbl: 'Skrýt archivované cívky v knihovně',
      nozzle_lbl: 'Tryska',
      left_lbl: 'Vlevo',
      right_lbl: 'Vpravo',
      skipped_lbl: 'přeskočeno',
    },
    zh: {
      tab_printers: '打印机',
      tab_filaments: '耗材库',
      tab_history: '打印历史',
      tab_drying: '烘干记录',
      tab_viewer: '3D 查看器',
      tab_flows: '流程编排',
      scale: '料盘秤',
      in_use: '使用中',
      loaded: '已装载',
      empty: '空',
      printing: '打印中',
      paused: '已暂停',
      finished: '已完成',
      failed: '失败',
      offline: '离线',
      idle: '空闲',
      progress: '进度',
      layer: '层数',
      settings_title: '设置与实时 MQTT',
      settings_sub: 'BambuSpool 通知、打印机配置及实时 MQTT 消息',
      lang_label: '语言',
      save_btn: '保存设置',
      test_btn: '测试通知',
      tare_btn: '去皮归零',
      saved: '已保存！',
      loading: '加载中...',
      hist_title: '打印历史',
      hist_search_ph: '按任务名称、料盘或 #ID 搜索...',
      all_printers: '所有打印机',
      th_photo: '预览图',
      th_date: '日期',
      th_job: '任务',
      th_printer: '打印机',
      th_spool: '料盘',
      th_duration: '时长',
      th_layers: '层数',
      th_used: '消耗',
      th_cost: '成本',
      hist_empty: '暂无打印历史记录。',
      dry_search_ph: '按料盘 #ID、耗材名称或来源 (AMS / 手动) 搜索...',
      th_source: '来源',
      th_temp: '温度',
      th_spools: '料盘',
      th_actions: '操作',
      no_active_drying: '当前没有正在进行的烘干任务。',
      dry_empty: '暂无烘干记录。',
      tap_cover: '点击查看大图',
      hms_detected: '检测到 HMS 错误！',
      print_err_detected: '检测到打印错误！',
      tap_details: '点击查看详情',
      total_lbl: '总计',
      nav_connection: '连接与状态',
      nav_appearance: '外观与布局',
      sec_appearance: '显示与排版',
      ams_cols_lbl: '每行 AMS 槽位数',
      ams_cols_1: '1（纵向排列）',
      ams_cols_2: '2 列并排',
      ams_cols_4: '4 列并排',
      printer_layout_lbl: '打印机布局',
      printer_layout_grid: '并排（多列）',
      printer_layout_horiz: '堆叠（左图右料盘）',
      printer_cols_lbl: '每行打印机数',
      printer_scale_lbl: '打印机图片缩放',
      printer_photo_vis_lbl: '显示打印机图片',
      vis_all: '全部显示',
      vis_desktop: '仅桌面端',
      vis_mobile: '仅移动端',
      vis_none: '隐藏',
      sec_presets: '快速预设',
      preset_desktop_compact: '桌面端（紧凑）',
      preset_desktop_grid4: '桌面端（4 列）',
      preset_mobile: '移动端（紧凑）',
      preset_applied: '已应用预设 — 请点击保存。',
      sec_prn_sensors: '传感器（自动 / 自定义）',
      prn_sns_auto: '自动',
      prn_sns_usage: '打印总时长传感器',
      prn_sns_status: '打印状态传感器',
      prn_sns_prog: '打印进度传感器',
      prn_sns_weight: '打印重量传感器',
      prn_sns_light: '仓灯实体',
      prn_sns_rem: '剩余时间',
      prn_sns_end: '预计完成时间',
      prn_sns_cl: '当前层数',
      prn_sns_tl: '总层数',
      prn_sns_phase: '当前阶段',
      prn_sns_nozt: '喷嘴温度',
      prn_sns_noz_tgt: '喷嘴目标温度',
      prn_sns_bedt: '热床温度',
      prn_sns_bed_tgt: '热床目标温度',
      prn_sns_chambt: '腔体温度',
      prn_sns_chamb_tgt: '腔体目标温度',
      prn_sns_hms: 'HMS 错误',
      prn_sns_perr: '打印错误',
      prn_sns_door: '仓门传感器',
      prn_sns_nozs: '喷嘴口径',
      prn_sns_noztp: '喷嘴材质',
      prn_sns_bedtp: '热床类型',
      prn_sns_job: '任务名称',
      prn_sns_cover: '封面图片',
      hours_short: '小时',
      nav_notifications: '通知',
      nav_mqtt: '实时 MQTT',
      nav_help: '帮助',
      sec_printers_auto: '打印机（自动发现）',
      sec_live_status: '实时连接状态',
      checking: '检查中...',
      bambu_integ: 'Bambu Lab 集成',
      scale_action: '料盘秤操作',
      sec_conn_disp: '连接与显示',
      currency_via_ha: '货币单位来自 HA',
      lang_auto: '自动 (Home Assistant)',
      spoolman_url_lbl: 'Spoolman 服务器地址',
      scale_host_lbl: '料盘秤 IP / 主机名（可选）',
      scale_host_ph: '通过遥测自动获取',
      default_tab_lbl: '默认启动标签页',
      sec_tab_order: '标签页与顺序',
      tab_min_one: '至少保留一个可见的标签页。',
      default_tab_last: '记住上次打开的页面',
      photo_overlays_lbl: '在打印机图片上显示温度和状态悬浮窗',
      maint_kg_lbl: '每台打印机保养阈值（kg，0 = 关闭）',
      sec_notif_thresh: '通知与阈值',
      low_on_lbl: '耗材余量不足时通知',
      low_g_lbl: '低余量阈值（克）',
      insuff_on_lbl: '开始打印时耗材不足警告',
      fail_on_lbl: '打印失败时按进度比例扣减耗材',
      hms_on_lbl: 'HMS / 打印错误时通知',
      done_on_lbl: '打印完成时通知',
      dry_done_on_lbl: '烘干完成时通知',
      flows_enabled_lbl: '启用可视化流程 (Flow Builder)',
      abrasive_on_lbl: '不锈钢喷嘴使用研磨性耗材时警告',
      notify_svcs_lbl: '通知服务',
      select_lbl: '选择...',
      sec_help_github: '帮助与 GitHub 支持',
      help_intro: '遇到问题或想反馈 Bug / 建议？欢迎在 GitHub 提交 Issue。',
      help_json_req: '<strong>重要提示：</strong> 提交 GitHub Issue 时请<strong>务必附上诊断 JSON</strong>。',
      gh_repo_btn: 'GitHub 仓库',
      gh_issue_btn: '在 GitHub 提交 Issue',
      sec_diag_export: '导出诊断 JSON（不含隐私数据）',
      diag_desc: '导出配置、已发现的实体和状态为 JSON。IP 地址、序列号和设备名称会自动脱敏。',
      copy_json_btn: '复制 JSON',
      dl_json_btn: '下载 JSON',
      connected: '已连接',
      unknown: '未知',
      installed: '已安装',
      no_printers: '无打印机',
      not_installed: '未安装',
      waiting_mqtt: '正在等待 MQTT 消息：',
      no_ams: '无 AMS',
      no_ams_ext: '无 AMS（外挂料盘）',
      active_ams_units: '启用的 AMS 单元：',
      dash_name: '面板名称',
      scale_name: '料盘秤名称',
      maint_reset: '重置保养',
      maint_reset_tip: '将保养计数器重置为当前总消耗',
      no_printers_detected: '未在 Home Assistant 中检测到 Bambu Lab 打印机。',
      no_printers_sel: '未选择打印机',
      no_job: '无任务',
      none_selected: '未选择',
      spool_lbl: '料盘',
      no_assigned_spools: '未分配料盘',
      no_assigned_ams: 'AMS 中未分配料盘',
      no_cover: '无打印预览',
      close_lbl: '关闭',
      err_prefix: '错误',
      copy_failed: '复制失败',
      json_copied: '诊断 JSON 已复制到剪贴板！',
      json_downloaded: '诊断 JSON 已下载！',
      dry_sess: '烘干记录',
      active_dry_sess: '正在烘干',
      del_dry_tip: '删除烘干记录',
      maint_since: '上次保养后用量',
      maint_chip: '保养',
      active_lbl: '进行中',
      started_lbl: '开始时间',
      humidity_lbl: '湿度',
      elapsed_lbl: '已用时间',
      target_rem_lbl: '目标 / 剩余',
      rem_prefix: '剩余:',
      linked_spools: '关联料盘：',
      click_zoom: '点击放大',
      print_img_alt: '打印预览',
      click_open: '点击打开',
      scale_online: '料盘秤在线',
      scale_offline: '料盘秤离线',
      bambu_found: '台 Bambu Lab 打印机已发现',
      archive_badge: '已归档',
      reset_saved: '已重置（请保存）',
      tare_sent: '已发送去皮指令！',
      select_recipient: '请先选择至少 1 个接收设备。',
      sending_test: '正在发送测试通知...',
      test_title: 'BambuSpool 测试通知',
      test_body: '来自 BambuSpool 面板的通知工作正常！',
      test_sent: '测试通知已发送',
      color_lbl: '颜色',
      door_open: '仓门已打开',
      del_btn: '删除',
      del_sec_title: '最近删除（48小时内可恢复）',
      restore_btn: '恢复',
      rem_48h: '剩余',
      del_step1_title: '删除打印机（第 1/4 步）',
      del_step1_msg: '确定要删除此打印机吗？它将在 48 小时内保留在回收站中。',
      del_step1_btn: '继续 (1/4)',
      del_step2_title: '确认名称（第 2/4 步）',
      del_step2_msg: '请输入准确的打印机名称以确认：',
      del_step2_btn: '确认名称 (2/4)',
      del_step3_title: '安全验证码（第 3/4 步）',
      del_step3_msg: '请输入下方的 6 位验证码：',
      del_step3_btn: '确认验证码 (3/4)',
      del_step4_title: '最终确认（第 4/4 步）',
      del_step4_msg: '最后确认：此打印机将被移除，并可在 48 小时内恢复。',
      del_step4_btn: '删除打印机 (4/4)',
      cancel_btn: '取消',
      hide_archived_lbl: '在耗材库中隐藏已归档料盘',
      nozzle_lbl: '喷嘴',
      left_lbl: '左',
      right_lbl: '右',
      skipped_lbl: '已跳过',
    },
    sv: {
      tab_printers: 'Skrivare',
      tab_filaments: 'Filament',
      tab_history: 'Historik',
      tab_drying: 'Torkning',
      tab_viewer: '3D-visare',
      tab_flows: 'Flöden',
      scale: 'Våg',
      in_use: 'ANVÄNDS',
      loaded: 'Laddad',
      empty: 'Tom',
      printing: 'Skriver ut',
      paused: 'Pausad',
      finished: 'Klar',
      failed: 'Misslyckad',
      offline: 'Offline',
      idle: 'Inaktiv',
      progress: 'Framsteg',
      layer: 'Lager',
      settings_title: 'Inställningar & Live MQTT',
      settings_sub: 'BambuSpool-aviseringar, skrivare och live MQTT-meddelanden',
      lang_label: 'Språk',
      save_btn: 'Spara inställningar',
      test_btn: 'Testavisering',
      tare_btn: 'Tarera våg',
      saved: 'Sparat!',
      loading: 'Läser in...',
      hist_title: 'Utskriftshistorik',
      hist_search_ph: 'Sök på jobbnamn, spole eller #ID...',
      all_printers: 'Alla skrivare',
      th_photo: 'Bild',
      th_date: 'Datum',
      th_job: 'Jobb',
      th_printer: 'Skrivare',
      th_spool: 'Spole',
      th_duration: 'Tid',
      th_layers: 'Lager',
      th_used: 'Använt',
      th_cost: 'Kostnad',
      hist_empty: 'Inga utskrifter i historiken ännu.',
      dry_search_ph: 'Sök på #ID, filament eller källa (AMS / Manuell)...',
      th_source: 'Källa',
      th_temp: 'Temperatur',
      th_spools: 'Spolar',
      th_actions: 'Åtgärder',
      no_active_drying: 'Ingen torkningssession är aktiv just nu.',
      dry_empty: 'Inga torkningssessioner registrerade ännu.',
      tap_cover: 'Tryck för förhandsvisning',
      hms_detected: 'HMS-fel upptäckt!',
      print_err_detected: 'Utskriftsfel upptäckt!',
      tap_details: 'Tryck för detaljer',
      total_lbl: 'totalt',
      nav_connection: 'Anslutning & Status',
      nav_appearance: 'Utseende',
      sec_appearance: 'Visning & Layout',
      ams_cols_lbl: 'AMS-platser per rad',
      ams_cols_1: '1 (staplad)',
      ams_cols_2: '2 bredvid varandra',
      ams_cols_4: '4 bredvid varandra',
      printer_layout_lbl: 'Skrivarnas layout',
      printer_layout_grid: 'Bredvid varandra (kolumner)',
      printer_layout_horiz: 'Staplade (skrivare t.v., spolar t.h.)',
      printer_cols_lbl: 'Skrivare per rad',
      printer_scale_lbl: 'Storlek på skrivarbild',
      printer_photo_vis_lbl: 'Visa skrivarbild',
      vis_all: 'Överallt',
      vis_desktop: 'Endast dator',
      vis_mobile: 'Endast mobil',
      vis_none: 'Dölj',
      sec_presets: 'Snabbval',
      preset_desktop_compact: 'Dator (Kompakt)',
      preset_desktop_grid4: 'Dator (4 kolumner)',
      preset_mobile: 'Mobil (Kompakt)',
      preset_applied: 'Snabbval använt — klicka på Spara.',
      sec_prn_sensors: 'Sensorer (auto / anpassa)',
      prn_sns_auto: 'Auto',
      prn_sns_usage: 'Utskriftstimmar-sensor',
      prn_sns_status: 'Status-sensor',
      prn_sns_prog: 'Framstegs-sensor',
      prn_sns_weight: 'Viktsensor',
      prn_sns_light: 'Kammarljus',
      prn_sns_rem: 'Återstående tid',
      prn_sns_end: 'Sluttid',
      prn_sns_cl: 'Aktuellt lager',
      prn_sns_tl: 'Totalt lager',
      prn_sns_phase: 'Aktuellt steg',
      prn_sns_nozt: 'Munstyckstemp',
      prn_sns_noz_tgt: 'Måltemp munstycke',
      prn_sns_bedt: 'Bäddtemp',
      prn_sns_bed_tgt: 'Måltemp bädd',
      prn_sns_chambt: 'Kammartemp',
      prn_sns_chamb_tgt: 'Måltemp kammare',
      prn_sns_hms: 'HMS-fel',
      prn_sns_perr: 'Utskriftsfel',
      prn_sns_door: 'Dörrsensor',
      prn_sns_nozs: 'Munstycksstorlek',
      prn_sns_noztp: 'Munstyckstyp',
      prn_sns_bedtp: 'Bäddtyp',
      prn_sns_job: 'Uppgiftsnamn',
      prn_sns_cover: 'Omslagsbild',
      hours_short: 'tim',
      nav_notifications: 'Aviseringar',
      nav_mqtt: 'Live MQTT',
      nav_help: 'Hjälp',
      sec_printers_auto: 'Skrivare (Automatiskt upptäckta)',
      sec_live_status: 'Live-anslutningsstatus',
      checking: 'Kontrollerar...',
      bambu_integ: 'Bambu Lab-integration',
      scale_action: 'Vågåtgärd',
      sec_conn_disp: 'Anslutning & Visning',
      currency_via_ha: 'Valuta via HA',
      lang_auto: 'Automatisk (Home Assistant)',
      spoolman_url_lbl: 'Spoolman Server URL',
      scale_host_lbl: 'Våg IP / Värdnamn (valfri)',
      scale_host_ph: 'Automatisk via telemetri',
      default_tab_lbl: 'Standardflik vid start',
      sec_tab_order: 'Flikar & Ordning',
      tab_min_one: 'Minst en flik måste vara synlig.',
      default_tab_last: 'Kom ihåg senast öppnade',
      photo_overlays_lbl: 'Temperatur- & statusöverlägg på skrivarbild',
      maint_kg_lbl: 'Underhållsgräns per skrivare (kg, 0 = av)',
      sec_notif_thresh: 'Aviseringar & Gränsvärden',
      low_on_lbl: 'Meddela vid lågt lagersaldo',
      low_g_lbl: 'Gräns för lågt saldo (gram)',
      insuff_on_lbl: 'Varna vid för lite filament vid start',
      fail_on_lbl: 'Dra av filament vid misslyckad utskrift (procent%)',
      hms_on_lbl: 'Meddela vid HMS- / utskriftsfel',
      done_on_lbl: 'Meddela när utskriften är klar',
      dry_done_on_lbl: 'Meddela när torkningen är klar',
      flows_enabled_lbl: 'Aktivera Visuella Flöden (Flow Builder)',
      abrasive_on_lbl: 'Varna för slipande filament på rostfritt munstycke',
      notify_svcs_lbl: 'Aviseringstjänst(er)',
      select_lbl: 'Välj...',
      sec_help_github: 'Hjälp & GitHub-support',
      help_intro: 'Har du problem eller vill rapportera en bugg? Öppna ett ärende på GitHub.',
      help_json_req: '<strong>Viktigt:</strong> Bifoga <strong>alltid diagnostik-JSON</strong> när du öppnar ett GitHub-ärende.',
      gh_repo_btn: 'GitHub-arkiv',
      gh_issue_btn: 'Öppna Issue på GitHub',
      sec_diag_export: 'Exportera diagnostik-JSON (inga privata data)',
      diag_desc: 'Exporterar konfiguration, entiteter och status som JSON. IP-adresser, serienummer och enhetsnamn anonymiseras.',
      copy_json_btn: 'Kopiera JSON',
      dl_json_btn: 'Ladda ner JSON',
      connected: 'Ansluten',
      unknown: 'Okänd',
      installed: 'Installerad',
      no_printers: 'Inga skrivare',
      not_installed: 'Ej installerad',
      waiting_mqtt: 'Väntar på MQTT-meddelanden på',
      no_ams: 'Ingen AMS',
      no_ams_ext: 'Ingen AMS (extern)',
      active_ams_units: 'Aktiva AMS-enheter:',
      dash_name: 'Namn på panel',
      scale_name: 'Namn på våg',
      maint_reset: 'Nollställ',
      maint_reset_tip: 'Nollställ underhållsräknaren till nuvarande total',
      no_printers_detected: 'Inga Bambu Lab-skrivare hittades i Home Assistant.',
      no_printers_sel: 'Inga skrivare valda',
      no_job: 'Inget jobb',
      none_selected: 'Ingen vald',
      spool_lbl: 'Spole',
      no_assigned_spools: 'Inga tilldelade spolar',
      no_assigned_ams: 'Inga tilldelade spolar i AMS',
      no_cover: 'Ingen förhandsvisning',
      close_lbl: 'Stäng',
      err_prefix: 'Fel',
      copy_failed: 'Kopiering misslyckades',
      json_copied: 'Diagnostik-JSON kopierad!',
      json_downloaded: 'Diagnostik-JSON nedladdad!',
      dry_sess: 'Torksession',
      active_dry_sess: 'Aktiv torksession',
      del_dry_tip: 'Ta bort torksession',
      maint_since: 'Förbrukning sedan senaste underhåll',
      maint_chip: 'Underhåll',
      active_lbl: 'Aktiv',
      started_lbl: 'Startad',
      humidity_lbl: 'Luftfuktighet',
      elapsed_lbl: 'Förfluten tid',
      target_rem_lbl: 'Mål / Återstår',
      rem_prefix: 'kvar:',
      linked_spools: 'Kopplade spolar:',
      click_zoom: 'Klicka för att förstora',
      print_img_alt: 'Förhandsvisning',
      click_open: 'klicka för att öppna',
      scale_online: 'Våg Online',
      scale_offline: 'Våg Offline',
      bambu_found: 'Bambu Lab-skrivare hittad(e)',
      archive_badge: 'Arkiverad',
      reset_saved: 'Nollställd (spara)',
      tare_sent: 'Tareringskommando skickat!',
      select_recipient: 'Välj minst 1 mottagare först.',
      sending_test: 'Skickar testavisering...',
      test_title: 'BambuSpool Testavisering',
      test_body: 'Aviseringar från BambuSpool fungerar!',
      test_sent: 'Testavisering skickad',
      color_lbl: 'Färg',
      door_open: 'Kammardörren är öppen',
      del_btn: 'Ta bort',
      del_sec_title: 'Nyligen borttagna (48h återställning)',
      restore_btn: 'Återställ',
      rem_48h: 'kvar',
      del_step1_title: 'Ta bort skrivare (Steg 1 av 4)',
      del_step1_msg: 'Vill du verkligen ta bort denna skrivare? Den kan återställas i 48 timmar.',
      del_step1_btn: 'Fortsätt (1/4)',
      del_step2_title: 'Bekräfta namn (Steg 2 av 4)',
      del_step2_msg: 'Skriv det exakta skrivarnamnet för att bekräfta:',
      del_step2_btn: 'Bekräfta namn (2/4)',
      del_step3_title: 'Säkerhetskod (Steg 3 av 4)',
      del_step3_msg: 'Skriv den 6-teckenskoden nedan:',
      del_step3_btn: 'Bekräfta kod (3/4)',
      del_step4_title: 'Slutlig bekräftelse (Steg 4 av 4)',
      del_step4_msg: 'Sista kontrollen: skrivaren tas bort och kan återställas i 48 timmar.',
      del_step4_btn: 'Ta bort skrivare (4/4)',
      cancel_btn: 'Avbryt',
      hide_archived_lbl: 'Dölj arkiverade spolar i biblioteket',
      nozzle_lbl: 'Munstycke',
      left_lbl: 'Vänster',
      right_lbl: 'Höger',
      skipped_lbl: 'hoppades över',
    },
    tr: {
      tab_printers: 'Yazıcılar',
      tab_filaments: 'Filamentler',
      tab_history: 'Geçmiş',
      tab_drying: 'Kurutma',
      tab_viewer: '3D Görüntüleyici',
      tab_flows: 'Akışlar',
      scale: 'Terazi',
      in_use: 'KULLANIMDA',
      loaded: 'Yüklü',
      empty: 'Boş',
      printing: 'Yazdırılıyor',
      paused: 'Duraklatıldı',
      finished: 'Tamamlandı',
      failed: 'Başarısız',
      offline: 'Çevrimdışı',
      idle: 'Boşta',
      progress: 'İlerleme',
      layer: 'Katman',
      settings_title: 'Ayarlar ve Canlı MQTT',
      settings_sub: 'BambuSpool bildirimleri, yazıcı ayarları ve canlı broker mesajları',
      lang_label: 'Dil',
      save_btn: 'Ayarları kaydet',
      test_btn: 'Test bildirimi',
      tare_btn: 'Teraziyi sıfırla',
      saved: 'Kaydedildi!',
      loading: 'Yükleniyor...',
      hist_title: 'Baskı Geçmişi',
      hist_search_ph: 'İş adı, makara veya #ID ile ara...',
      all_printers: 'Tüm yazıcılar',
      th_photo: 'Fotoğraf',
      th_date: 'Tarih',
      th_job: 'İş',
      th_printer: 'Yazıcı',
      th_spool: 'Makara',
      th_duration: 'Süre',
      th_layers: 'Katman',
      th_used: 'Kullanılan',
      th_cost: 'Maliyet',
      hist_empty: 'Geçmişte henüz baskı yok.',
      dry_search_ph: 'Makara #ID, filament veya kaynak (AMS / Manuel) ara...',
      th_source: 'Kaynak',
      th_temp: 'Sıcaklık',
      th_spools: 'Makaralar',
      th_actions: 'İşlemler',
      no_active_drying: 'Şu anda aktif kurutma oturumu yok.',
      dry_empty: 'Henüz kurutma oturumu kaydedilmedi.',
      tap_cover: 'Önizleme için dokunun',
      hms_detected: 'HMS hatası algılandı!',
      print_err_detected: 'Baskı hatası algılandı!',
      tap_details: 'Detaylar için dokunun',
      total_lbl: 'toplam',
      nav_connection: 'Bağlantı ve Durum',
      nav_appearance: 'Görünüm',
      sec_appearance: 'Ekran ve Düzen',
      ams_cols_lbl: 'Satır başına AMS yuvası',
      ams_cols_1: '1 (alt alta)',
      ams_cols_2: '2 yan yana',
      ams_cols_4: '4 yan yana',
      printer_layout_lbl: 'Yazıcı düzeni',
      printer_layout_grid: 'Yan yana (sütunlar)',
      printer_layout_horiz: 'Alt alta (yazıcı solda, makaralar sağda)',
      printer_cols_lbl: 'Satır başına yazıcı',
      printer_scale_lbl: 'Yazıcı görseli boyutu',
      printer_photo_vis_lbl: 'Yazıcı görselini göster',
      vis_all: 'Her yerde',
      vis_desktop: 'Sadece masaüstü',
      vis_mobile: 'Sadece mobil',
      vis_none: 'Gizle',
      sec_presets: 'Hızlı önayarlar',
      preset_desktop_compact: 'Masaüstü (Kompakt)',
      preset_desktop_grid4: 'Masaüstü (4 sütun)',
      preset_mobile: 'Mobil (Kompakt)',
      preset_applied: 'Önayar uygulandı — kaydetmek için Kaydet’e tıklayın.',
      sec_prn_sensors: 'Sensörler (otomatik / özelleştir)',
      prn_sns_auto: 'Otomatik',
      prn_sns_usage: 'Baskı saati sensörü',
      prn_sns_status: 'Baskı durumu sensörü',
      prn_sns_prog: 'İlerleme sensörü',
      prn_sns_weight: 'Baskı ağırlığı sensörü',
      prn_sns_light: 'Kabin ışığı',
      prn_sns_rem: 'Kalan süre',
      prn_sns_end: 'Bitiş zamanı',
      prn_sns_cl: 'Mevcut katman',
      prn_sns_tl: 'Toplam katman',
      prn_sns_phase: 'Mevcut aşama',
      prn_sns_nozt: 'Nozül sıcaklığı',
      prn_sns_noz_tgt: 'Hedef nozül sıcaklığı',
      prn_sns_bedt: 'Tabla sıcaklığı',
      prn_sns_bed_tgt: 'Hedef tabla sıcaklığı',
      prn_sns_chambt: 'Kabin sıcaklığı',
      prn_sns_chamb_tgt: 'Hedef kabin sıcaklığı',
      prn_sns_hms: 'HMS hataları',
      prn_sns_perr: 'Baskı hatası',
      prn_sns_door: 'Kapak sensörü',
      prn_sns_nozs: 'Nozül boyutu',
      prn_sns_noztp: 'Nozül tipi',
      prn_sns_bedtp: 'Tabla tipi',
      prn_sns_job: 'Görev adı',
      prn_sns_cover: 'Kapak görseli',
      hours_short: 'sa',
      nav_notifications: 'Bildirimler',
      nav_mqtt: 'Canlı MQTT',
      nav_help: 'Yardım',
      sec_printers_auto: 'Yazıcılar (Otomatik algılandı)',
      sec_live_status: 'Canlı Bağlantı Durumu',
      checking: 'Kontrol ediliyor...',
      bambu_integ: 'Bambu Lab Entegrasyonu',
      scale_action: 'Terazi işlemi',
      sec_conn_disp: 'Bağlantı ve Görünüm',
      currency_via_ha: 'HA üzerinden para birimi',
      lang_auto: 'Otomatik (Home Assistant)',
      spoolman_url_lbl: 'Spoolman Sunucu URL’si',
      scale_host_lbl: 'Terazi IP / Host (isteğe bağlı)',
      scale_host_ph: 'Telemetri ile otomatik',
      default_tab_lbl: 'Varsayılan başlangıç sekmesi',
      sec_tab_order: 'Sekmeler ve Sıra',
      tab_min_one: 'En az bir sekme görünür kalmalıdır.',
      default_tab_last: 'Son açılanı hatırla',
      photo_overlays_lbl: 'Yazıcı fotoğrafında sıcaklık ve durum katmanları',
      maint_kg_lbl: 'Yazıcı başına bakım eşiği (kg, 0 = kapalı)',
      sec_notif_thresh: 'Bildirimler ve Eşikler',
      low_on_lbl: 'Düşük makara stoğunda bildir',
      low_g_lbl: 'Düşük stok eşiği (gram)',
      insuff_on_lbl: 'Başlangıçta yetersiz filament uyarısı',
      fail_on_lbl: 'Başarısız baskıda filamenti düş (ilerleme%)',
      hms_on_lbl: 'HMS / baskı hatasında bildir',
      done_on_lbl: 'Baskı bittiğinde bildir',
      dry_done_on_lbl: 'Kurutma bittiğinde bildir',
      flows_enabled_lbl: 'Görsel Akışları Etkinleştir (Flow Builder)',
      abrasive_on_lbl: 'Paslanmaz nozülde aşındırıcı filament uyarısı',
      notify_svcs_lbl: 'Bildirim servisi/servisleri',
      select_lbl: 'Seç...',
      sec_help_github: 'Yardım ve GitHub Desteği',
      help_intro: 'Bir sorunla mı karşılaştınız? GitHub üzerinde bir issue açın.',
      help_json_req: '<strong>Önemli:</strong> GitHub’da issue açarken <strong>her zaman tanılama JSON’unu ekleyin</strong>.',
      gh_repo_btn: 'GitHub Deposu',
      gh_issue_btn: 'GitHub’da Issue Aç',
      sec_diag_export: 'Tanılama JSON Dışa Aktar (özel veri yok)',
      diag_desc: 'Yapılandırmayı, algılanan varlıkları ve durumu JSON olarak dışa aktarır. IP, seri no ve cihaz adları gizlenir.',
      copy_json_btn: 'JSON Kopyala',
      dl_json_btn: 'JSON İndir',
      connected: 'Bağlı',
      unknown: 'Bilinmiyor',
      installed: 'Yüklü',
      no_printers: 'Yazıcı yok',
      not_installed: 'Yüklü değil',
      waiting_mqtt: 'MQTT mesajları bekleniyor:',
      no_ams: 'AMS yok',
      no_ams_ext: 'AMS yok (harici)',
      active_ams_units: 'Etkin AMS üniteleri:',
      dash_name: 'Pano adı',
      scale_name: 'Terazi adı',
      maint_reset: 'Bakımı sıfırla',
      maint_reset_tip: 'Bakım sayacını mevcut toplama sıfırla',
      no_printers_detected: 'Home Assistant’ta Bambu Lab yazıcı algılanmadı.',
      no_printers_sel: 'Yazıcı seçilmedi',
      no_job: 'Görev yok',
      none_selected: 'Seçim yok',
      spool_lbl: 'Makara',
      no_assigned_spools: 'Atanmış makara yok',
      no_assigned_ams: 'AMS’de atanmış makara yok',
      no_cover: 'Baskı önizlemesi yok',
      close_lbl: 'Kapat',
      err_prefix: 'Hata',
      copy_failed: 'Kopyalama başarısız',
      json_copied: 'Tanılama JSON panoya kopyalandı!',
      json_downloaded: 'Tanılama JSON indirildi!',
      dry_sess: 'Kurutma oturumu',
      active_dry_sess: 'Aktif kurutma oturumu',
      del_dry_tip: 'Kurutma oturumunu sil',
      maint_since: 'Son bakımdan beri kullanım',
      maint_chip: 'Bakım',
      active_lbl: 'Aktif',
      started_lbl: 'Başladı',
      humidity_lbl: 'Nem',
      elapsed_lbl: 'Geçen süre',
      target_rem_lbl: 'Hedef / Kalan',
      rem_prefix: 'kalan:',
      linked_spools: 'Bağlı makaralar:',
      click_zoom: 'Büyütmek için tıklayın',
      print_img_alt: 'Baskı önizleme',
      click_open: 'açmak için tıklayın',
      scale_online: 'Terazi Çevrimiçi',
      scale_offline: 'Terazi Çevrimdışı',
      bambu_found: 'Bambu Lab yazıcı bulundu',
      archive_badge: 'Arşiv',
      reset_saved: 'Sıfırlandı (kaydet)',
      tare_sent: 'Dara komutu gönderildi!',
      select_recipient: 'Önce en az 1 alıcı seçin.',
      sending_test: 'Test bildirimi gönderiliyor...',
      test_title: 'BambuSpool Test Bildirimi',
      test_body: 'BambuSpool panosu bildirimleri çalışıyor!',
      test_sent: 'Test bildirimi gönderildi',
      color_lbl: 'Renk',
      door_open: 'Kabin kapağı açık',
      del_btn: 'Sil',
      del_sec_title: 'Son silinenler (48 saat kurtarma)',
      restore_btn: 'Geri yükle',
      rem_48h: 'kaldı',
      del_step1_title: 'Yazıcıyı sil (Adım 1/4)',
      del_step1_msg: 'Bu yazıcıyı silmek istediğinizden emin misiniz? 48 saat boyunca kurtarılabilir.',
      del_step1_btn: 'Devam (1/4)',
      del_step2_title: 'Adı onayla (Adım 2/4)',
      del_step2_msg: 'Onaylamak için yazıcının tam adını yazın:',
      del_step2_btn: 'Adı onayla (2/4)',
      del_step3_title: 'Güvenlik kodu (Adım 3/4)',
      del_step3_msg: 'Aşağıdaki 6 karakterli kodu yazın:',
      del_step3_btn: 'Kodu onayla (3/4)',
      del_step4_title: 'Son onay (Adım 4/4)',
      del_step4_msg: 'Son kontrol: yazıcı kaldırılacak ve 48 saat boyunca geri yüklenebilecek.',
      del_step4_btn: 'Yazıcıyı sil (4/4)',
      cancel_btn: 'İptal',
      hide_archived_lbl: 'Kütüphanede arşivlenmiş makaraları gizle',
      nozzle_lbl: 'Nozül',
      left_lbl: 'Sol',
      right_lbl: 'Sağ',
      skipped_lbl: 'atlandı',
    },
  };

  const STORAGE_KEY = 'spoolman_parcels_active_tab';

  const normalizeHex = (raw) => {
    if (!raw || typeof raw !== 'string') return '#64748B';
    const cleaned = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) return `#${cleaned.toUpperCase()}`;
    if (/^[0-9a-fA-F]{8}$/.test(cleaned)) return `#${cleaned.slice(0, 6).toUpperCase()}`;
    return '#64748B';
  };

  const DEFAULT_PRINTER_COLORS = ['#2563EB', '#0D7377', '#7C3AED', '#EA580C', '#DB2777', '#059669'];
  const PRINTER_SENSOR_DEFS = [
    { key: 'usageEntity', dom: ['sensor'], auto: ['totaalgebruik', 'total_usage', 'totaal_gebruik'], lbl: 'prn_sns_usage' },
    { key: 'statusEntity', dom: ['sensor'], auto: ['printstatus', 'print_status'], lbl: 'prn_sns_status' },
    { key: 'progressEntity', dom: ['sensor'], auto: ['printvoortgang', 'print_progress'], lbl: 'prn_sns_prog' },
    { key: 'remainingEntity', dom: ['sensor'], auto: ['resterende_tijd', 'remaining_time'], lbl: 'prn_sns_rem' },
    { key: 'endTimeEntity', dom: ['sensor'], auto: ['eindtijd', 'end_time'], lbl: 'prn_sns_end' },
    { key: 'currentLayerEntity', dom: ['sensor'], auto: ['huidige_laag', 'current_layer'], lbl: 'prn_sns_cl' },
    { key: 'totalLayersEntity', dom: ['sensor'], auto: ['hoeveelheid_lagen', 'total_layers'], lbl: 'prn_sns_tl' },
    { key: 'phaseEntity', dom: ['sensor'], auto: ['huidige_fase', 'current_stage'], lbl: 'prn_sns_phase' },
    { key: 'nozzleTempEntity', dom: ['sensor'], auto: ['nozzle_temperatuur', 'nozzle_temperature'], lbl: 'prn_sns_nozt' },
    { key: 'nozzleTargetEntity', dom: ['sensor'], auto: ['doeltemperatuur_nozzle', 'target_nozzle_temperature'], lbl: 'prn_sns_noz_tgt' },
    { key: 'bedTempEntity', dom: ['sensor'], auto: ['bedtemperatuur', 'bed_temperature'], lbl: 'prn_sns_bedt' },
    { key: 'bedTargetEntity', dom: ['sensor'], auto: ['doeltemperatuur_bed', 'target_bed_temperature'], lbl: 'prn_sns_bed_tgt' },
    { key: 'chamberTempEntity', dom: ['sensor'], auto: ['kamertemperatuur', 'chamber_temperature'], lbl: 'prn_sns_chambt' },
    { key: 'chamberTargetEntity', dom: ['sensor'], auto: ['doeltemperatuur_kamer', 'target_chamber_temperature'], lbl: 'prn_sns_chamb_tgt' },
    { key: 'weightEntity', dom: ['sensor'], auto: ['gewicht_van_print', 'print_weight'], lbl: 'prn_sns_weight' },
    { key: 'lightEntity', dom: ['light'], auto: ['kamerlicht', 'chamber_light'], lbl: 'prn_sns_light' },
    { key: 'hmsEntity', dom: ['binary_sensor'], auto: ['hms_fouten', 'hms_errors'], lbl: 'prn_sns_hms' },
    { key: 'printErrEntity', dom: ['binary_sensor'], auto: ['printfout', 'print_error'], lbl: 'prn_sns_perr' },
    { key: 'doorEntity', dom: ['binary_sensor'], auto: ['enclosure_deur', 'door_open'], lbl: 'prn_sns_door' },
    { key: 'nozzleSizeEntity', dom: ['sensor'], auto: ['nozzle_grootte', 'nozzle_size'], lbl: 'prn_sns_nozs' },
    { key: 'nozzleTypeEntity', dom: ['sensor'], auto: ['nozzle_type'], lbl: 'prn_sns_noztp' },
    { key: 'bedTypeEntity', dom: ['sensor'], auto: ['printbed_type', 'bed_type'], lbl: 'prn_sns_bedtp' },
    { key: 'jobEntity', dom: ['sensor'], auto: ['taaknaam', 'task_name'], lbl: 'prn_sns_job' },
    { key: 'coverEntity', dom: ['image', 'camera'], auto: ['cover_afbeelding', 'cover_image'], lbl: 'prn_sns_cover' },
    { key: 'cameraEntity', dom: ['camera'], auto: ['camera'], lbl: 'prn_sns_cam' },
    { key: 'extraCameraEntity', dom: ['camera'], auto: [], lbl: 'prn_sns_cam_extra' },
    { key: 'ambientTempEntity', dom: ['sensor'], auto: [], lbl: 'prn_sns_amb_t' },
    { key: 'ambientHumidityEntity', dom: ['sensor'], auto: [], lbl: 'prn_sns_amb_h' },
  ];

  const EXTRA_SNS_I18N = {
    nl: { ams_dev_lbl: 'AMS apparaat / prefix', ams_dev_auto: 'Automatisch (printer-prefix)', sns_grp_printer: 'Deze printer', sns_grp_ams: 'AMS / Tray sensoren', sns_grp_other: 'Alle overige entiteiten' },
    en: { ams_dev_lbl: 'AMS device / prefix', ams_dev_auto: 'Automatic (printer prefix)', sns_grp_printer: 'This printer', sns_grp_ams: 'AMS / Tray sensors', sns_grp_other: 'All other entities' },
    de: { ams_dev_lbl: 'AMS-Gerät / Präfix', ams_dev_auto: 'Automatisch (Drucker-Präfix)', sns_grp_printer: 'Dieser Drucker', sns_grp_ams: 'AMS / Tray-Sensoren', sns_grp_other: 'Alle anderen Entitäten' },
    fr: { ams_dev_lbl: 'Appareil AMS / préfixe', ams_dev_auto: 'Automatique (préfixe imprimante)', sns_grp_printer: 'Cette imprimante', sns_grp_ams: 'Capteurs AMS / Tray', sns_grp_other: 'Toutes les autres entités' },
    es: { ams_dev_lbl: 'Dispositivo AMS / prefijo', ams_dev_auto: 'Automático (prefijo de impresora)', sns_grp_printer: 'Esta impresora', sns_grp_ams: 'Sensores AMS / Tray', sns_grp_other: 'Todas las demás entidades' },
    it: { ams_dev_lbl: 'Dispositivo AMS / prefisso', ams_dev_auto: 'Automatico (prefisso stampante)', sns_grp_printer: 'Questa stampante', sns_grp_ams: 'Sensori AMS / Tray', sns_grp_other: 'Tutte le altre entità' },
    pl: { ams_dev_lbl: 'Urządzenie AMS / prefiks', ams_dev_auto: 'Automatycznie (prefiks drukarki)', sns_grp_printer: 'Ta drukarka', sns_grp_ams: 'Czujniki AMS / Tray', sns_grp_other: 'Wszystkie inne encje' },
    pt: { ams_dev_lbl: 'Dispositivo AMS / prefixo', ams_dev_auto: 'Automático (prefixo da impressora)', sns_grp_printer: 'Esta impressora', sns_grp_ams: 'Sensores AMS / Tray', sns_grp_other: 'Todas as outras entidades' },
    cs: { ams_dev_lbl: 'Zařízení AMS / prefix', ams_dev_auto: 'Automaticky (prefix tiskárny)', sns_grp_printer: 'Tato tiskárna', sns_grp_ams: 'Senzory AMS / Tray', sns_grp_other: 'Všechny ostatní entity' },
    zh: { ams_dev_lbl: 'AMS 设备 / 前缀', ams_dev_auto: '自动 (打印机前缀)', sns_grp_printer: '当前打印机', sns_grp_ams: 'AMS / 料槽传感器', sns_grp_other: '所有其他实体' },
    sv: { ams_dev_lbl: 'AMS-enhet / prefix', ams_dev_auto: 'Automatiskt (skrivarprefix)', sns_grp_printer: 'Denna skrivare', sns_grp_ams: 'AMS / Tray-sensorer', sns_grp_other: 'Alla andra entiteter' },
    tr: { ams_dev_lbl: 'AMS cihazı / ön ek', ams_dev_auto: 'Otomatik (yazıcı ön eki)', sns_grp_printer: 'Bu yazıcı', sns_grp_ams: 'AMS / Tepsi sensörleri', sns_grp_other: 'Diğer tüm varlıklar' },
  };
  const VIEW_JSON_I18N = {
    nl: { view_json_btn: 'Bekijk JSON', hide_json_btn: 'Verberg JSON' },
    en: { view_json_btn: 'View JSON', hide_json_btn: 'Hide JSON' },
    de: { view_json_btn: 'JSON anzeigen', hide_json_btn: 'JSON ausblenden' },
    fr: { view_json_btn: 'Voir JSON', hide_json_btn: 'Masquer JSON' },
    es: { view_json_btn: 'Ver JSON', hide_json_btn: 'Ocultar JSON' },
    it: { view_json_btn: 'Vedi JSON', hide_json_btn: 'Nascondi JSON' },
    pl: { view_json_btn: 'Pokaż JSON', hide_json_btn: 'Ukryj JSON' },
    pt: { view_json_btn: 'Ver JSON', hide_json_btn: 'Ocultar JSON' },
    cs: { view_json_btn: 'Zobrazit JSON', hide_json_btn: 'Skrýt JSON' },
    zh: { view_json_btn: '查看 JSON', hide_json_btn: '隐藏 JSON' },
    sv: { view_json_btn: 'Visa JSON', hide_json_btn: 'Dölj JSON' },
    tr: { view_json_btn: 'JSON’u gör', hide_json_btn: 'JSON’u gizle' },
  };
  const CAM_CLIM_I18N = {
    nl: { prn_sns_cam: 'Camera (primair)', prn_sns_cam_extra: 'Extra camera (extern)', prn_sns_amb_t: 'Omgevingstemperatuur', prn_sns_amb_h: 'Omgevingsluchtvochtigheid', cam_btn_tip: 'Live camera bekijken', cam_primary: 'Primaire camera', cam_extra: 'Extra camera' },
    en: { prn_sns_cam: 'Camera (primary)', prn_sns_cam_extra: 'Extra camera (external)', prn_sns_amb_t: 'Ambient temperature', prn_sns_amb_h: 'Ambient humidity', cam_btn_tip: 'View live camera', cam_primary: 'Primary camera', cam_extra: 'Extra camera' },
    de: { prn_sns_cam: 'Kamera (primär)', prn_sns_cam_extra: 'Zusätzliche Kamera (extern)', prn_sns_amb_t: 'Umgebungstemperatur', prn_sns_amb_h: 'Umgebungsluftfeuchtigkeit', cam_btn_tip: 'Live-Kamera ansehen', cam_primary: 'Primäre Kamera', cam_extra: 'Zusätzliche Kamera' },
    fr: { prn_sns_cam: 'Caméra (principale)', prn_sns_cam_extra: 'Caméra supplémentaire (externe)', prn_sns_amb_t: 'Température ambiante', prn_sns_amb_h: 'Humidité ambiante', cam_btn_tip: 'Voir la caméra en direct', cam_primary: 'Caméra principale', cam_extra: 'Caméra supplémentaire' },
    es: { prn_sns_cam: 'Cámara (principal)', prn_sns_cam_extra: 'Cámara extra (externa)', prn_sns_amb_t: 'Temperatura ambiente', prn_sns_amb_h: 'Humedad ambiente', cam_btn_tip: 'Ver cámara en vivo', cam_primary: 'Cámara principal', cam_extra: 'Cámara extra' },
    it: { prn_sns_cam: 'Fotocamera (principale)', prn_sns_cam_extra: 'Fotocamera extra (esterna)', prn_sns_amb_t: 'Temperatura ambiente', prn_sns_amb_h: 'Umidità ambiente', cam_btn_tip: 'Vedi fotocamera live', cam_primary: 'Fotocamera principale', cam_extra: 'Fotocamera extra' },
    pl: { prn_sns_cam: 'Kamera (główna)', prn_sns_cam_extra: 'Dodatkowa kamera (zewnętrzna)', prn_sns_amb_t: 'Temperatura otoczenia', prn_sns_amb_h: 'Wilgotność otoczenia', cam_btn_tip: 'Podgląd kamery na żywo', cam_primary: 'Kamera główna', cam_extra: 'Dodatkowa kamera' },
    pt: { prn_sns_cam: 'Câmara (principal)', prn_sns_cam_extra: 'Câmara extra (externa)', prn_sns_amb_t: 'Temperatura ambiente', prn_sns_amb_h: 'Humidade ambiente', cam_btn_tip: 'Ver câmara ao vivo', cam_primary: 'Câmara principal', cam_extra: 'Câmara extra' },
    cs: { prn_sns_cam: 'Kamera (primární)', prn_sns_cam_extra: 'Další kamera (externí)', prn_sns_amb_t: 'Okolní teplota', prn_sns_amb_h: 'Okolní vlhkost', cam_btn_tip: 'Zobrazit živou kameru', cam_primary: 'Primární kamera', cam_extra: 'Další kamera' },
    zh: { prn_sns_cam: '摄像头 (主)', prn_sns_cam_extra: '额外摄像头 (外置)', prn_sns_amb_t: '环境温度', prn_sns_amb_h: '环境湿度', cam_btn_tip: '查看实时摄像头', cam_primary: '主摄像头', cam_extra: '额外摄像头' },
    sv: { prn_sns_cam: 'Kamera (primär)', prn_sns_cam_extra: 'Extra kamera (extern)', prn_sns_amb_t: 'Omgivningstemperatur', prn_sns_amb_h: 'Omgivande luftfuktighet', cam_btn_tip: 'Visa livekamera', cam_primary: 'Primär kamera', cam_extra: 'Extra kamera' },
    tr: { prn_sns_cam: 'Kamera (birincil)', prn_sns_cam_extra: 'Ek kamera (harici)', prn_sns_amb_t: 'Ortam sıcaklığı', prn_sns_amb_h: 'Ortam nemi', cam_btn_tip: 'Canlı kamerayı izle', cam_primary: 'Birincil kamera', cam_extra: 'Ek kamera' },
  };
  const ADV_FLOW_I18N = {
    nl: {
      adv_sec_title: 'Geavanceerd',
      adv_opts_lbl: 'Geavanceerde opties inschakelen',
      adv_opts_warn: 'Doe dit alleen als je weet wat je doet (o.a. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) is uitgeschakeld. Tabblad verbergen?',
      flows_hide_tab: 'Tab verbergen',
      flows_keep_tab: 'Zichtbaar houden',
      flows_tab_ask: 'Visual Flows (Flow Builder) staat momenteel uit. Wat wil je doen?',
      flows_only_tab: 'Alleen tab inschakelen',
      flows_and_enable: 'Ook Flow Builder activeren',
    },
    en: {
      adv_sec_title: 'Advanced',
      adv_opts_lbl: 'Enable advanced options',
      adv_opts_warn: 'Only do this if you know what you are doing (e.g. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) is disabled. Hide the Flows tab?',
      flows_hide_tab: 'Hide tab',
      flows_keep_tab: 'Keep visible',
      flows_tab_ask: 'Visual Flows (Flow Builder) is currently disabled. What would you like to do?',
      flows_only_tab: 'Enable tab only',
      flows_and_enable: 'Also activate Flow Builder',
    },
    de: {
      adv_sec_title: 'Erweitert',
      adv_opts_lbl: 'Erweiterte Optionen aktivieren',
      adv_opts_warn: 'Nur aktivieren, wenn Sie wissen, was Sie tun (z. B. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) ist deaktiviert. Tab ausblenden?',
      flows_hide_tab: 'Tab ausblenden',
      flows_keep_tab: 'Sichtbar lassen',
      flows_tab_ask: 'Visual Flows (Flow Builder) ist derzeit deaktiviert. Was möchten Sie tun?',
      flows_only_tab: 'Nur Tab aktivieren',
      flows_and_enable: 'Auch Flow Builder aktivieren',
    },
    fr: {
      adv_sec_title: 'Avancé',
      adv_opts_lbl: 'Activer les options avancées',
      adv_opts_warn: 'Ne faites cela que si vous savez ce que vous faites (ex. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) est désactivé. Masquer l’onglet ?',
      flows_hide_tab: 'Masquer l’onglet',
      flows_keep_tab: 'Garder visible',
      flows_tab_ask: 'Visual Flows (Flow Builder) est actuellement désactivé. Que souhaitez-vous faire ?',
      flows_only_tab: 'Activer l’onglet uniquement',
      flows_and_enable: 'Activer aussi Flow Builder',
    },
    es: {
      adv_sec_title: 'Avanzado',
      adv_opts_lbl: 'Habilitar opciones avanzadas',
      adv_opts_warn: 'Haz esto solo si sabes lo que estás haciendo (p. ej. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) está desactivado. ¿Ocultar la pestaña?',
      flows_hide_tab: 'Ocultar pestaña',
      flows_keep_tab: 'Mantener visible',
      flows_tab_ask: 'Visual Flows (Flow Builder) está desactivado. ¿Qué deseas hacer?',
      flows_only_tab: 'Solo habilitar pestaña',
      flows_and_enable: 'Activar también Flow Builder',
    },
    it: {
      adv_sec_title: 'Avanzate',
      adv_opts_lbl: 'Abilita opzioni avanzate',
      adv_opts_warn: 'Fallo solo se sai cosa stai facendo (es. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) è disattivato. Nascondere la scheda?',
      flows_hide_tab: 'Nascondi scheda',
      flows_keep_tab: 'Mantieni visibile',
      flows_tab_ask: 'Visual Flows (Flow Builder) è attualmente disattivato. Cosa vuoi fare?',
      flows_only_tab: 'Abilita solo scheda',
      flows_and_enable: 'Attiva anche Flow Builder',
    },
    pl: {
      adv_sec_title: 'Zaawansowane',
      adv_opts_lbl: 'Włącz opcje zaawansowane',
      adv_opts_warn: 'Zrób to tylko wtedy, gdy wiesz, co robisz (np. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) jest wyłączony. Ukryć kartę?',
      flows_hide_tab: 'Ukryj kartę',
      flows_keep_tab: 'Pozostaw widoczną',
      flows_tab_ask: 'Visual Flows (Flow Builder) jest obecnie wyłączony. Co chcesz zrobić?',
      flows_only_tab: 'Włącz tylko kartę',
      flows_and_enable: 'Aktywuj też Flow Builder',
    },
    pt: {
      adv_sec_title: 'Avançado',
      adv_opts_lbl: 'Ativar opções avançadas',
      adv_opts_warn: 'Faça isto apenas se souber o que está a fazer (ex. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) está desativado. Ocultar o separador?',
      flows_hide_tab: 'Ocultar separador',
      flows_keep_tab: 'Manter visível',
      flows_tab_ask: 'Visual Flows (Flow Builder) está desativado. O que pretende fazer?',
      flows_only_tab: 'Ativar apenas separador',
      flows_and_enable: 'Ativar também Flow Builder',
    },
    cs: {
      adv_sec_title: 'Pokročilé',
      adv_opts_lbl: 'Povolit pokročilé možnosti',
      adv_opts_warn: 'Dělejte to jen pokud víte, co děláte (např. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) je vypnutý. Skrýt kartu?',
      flows_hide_tab: 'Skrýt kartu',
      flows_keep_tab: 'Ponechat viditelnou',
      flows_tab_ask: 'Visual Flows (Flow Builder) je momentálně vypnutý. Co chcete udělat?',
      flows_only_tab: 'Povolit pouze kartu',
      flows_and_enable: 'Aktivovat také Flow Builder',
    },
    zh: {
      adv_sec_title: '高级',
      adv_opts_lbl: '启用高级选项',
      adv_opts_warn: '仅在您清楚后果时启用（例如 Developer Mode LAN MQTT）。',
      flows_off_ask: 'Visual Flows (Flow Builder) 已禁用。是否隐藏该标签页？',
      flows_hide_tab: '隐藏标签页',
      flows_keep_tab: '保持可见',
      flows_tab_ask: 'Visual Flows (Flow Builder) 当前已禁用。您想如何操作？',
      flows_only_tab: '仅启用标签页',
      flows_and_enable: '同时启用 Flow Builder',
    },
    sv: {
      adv_sec_title: 'Avancerat',
      adv_opts_lbl: 'Aktivera avancerade alternativ',
      adv_opts_warn: 'Gör bara detta om du vet vad du gör (t.ex. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) är inaktiverat. Dölj fliken?',
      flows_hide_tab: 'Dölj flik',
      flows_keep_tab: 'Behåll synlig',
      flows_tab_ask: 'Visual Flows (Flow Builder) är för närvarande inaktiverat. Vad vill du göra?',
      flows_only_tab: 'Aktivera endast flik',
      flows_and_enable: 'Aktivera även Flow Builder',
    },
    tr: {
      adv_sec_title: 'Gelişmiş',
      adv_opts_lbl: 'Gelişmiş seçenekleri etkinleştir',
      adv_opts_warn: 'Bunu yalnızca ne yaptığınızı biliyorsanız yapın (örn. Developer Mode LAN MQTT).',
      flows_off_ask: 'Visual Flows (Flow Builder) devre dışı. Sekme gizlensin mi?',
      flows_hide_tab: 'Sekmeyi gizle',
      flows_keep_tab: 'Görünür tut',
      flows_tab_ask: 'Visual Flows (Flow Builder) şu anda devre dışı. Ne yapmak istersiniz?',
      flows_only_tab: 'Yalnızca sekmeyi etkinleştir',
      flows_and_enable: 'Flow Builder’ı da etkinleştir',
    },
  };
  for (const _k of Object.keys(EXTRA_SNS_I18N)) {
    if (I18N[_k]) Object.assign(I18N[_k], EXTRA_SNS_I18N[_k], VIEW_JSON_I18N[_k] || {}, CAM_CLIM_I18N[_k] || {}, ADV_FLOW_I18N[_k] || {});
  }

  const printerPillStyle = (hex) => {
    const clean = normalizeHex(hex);
    if (!clean || clean === '#64748B') return '';
    const r = parseInt(clean.slice(1, 3), 16);
    const g = parseInt(clean.slice(3, 5), 16);
    const b = parseInt(clean.slice(5, 7), 16);
    return `background:rgba(${r},${g},${b},0.14);color:${clean};border:1px solid rgba(${r},${g},${b},0.28);`;
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatDateTime = (iso) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return new Intl.DateTimeFormat('nl-NL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  };

  const formatDuration = (mins) => {
    const m = Number(mins);
    if (!Number.isFinite(m) || m <= 0) return '—';
    const r = Math.round(m);
    if (r >= 60) {
      return `${Math.floor(r / 60)}u ${String(r % 60).padStart(2, '0')}m`;
    }
    return `${r} min`;
  };

  const formatEur = (val, currency = 'EUR') => {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return '—';
    try {
      return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: currency || 'EUR' }).format(n);
    } catch (_e) {
      return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
    }
  };

  const lookupCachedSpool = (states, sid) => {
    const entity = states[`sensor.spoolman_spool_${sid}`];
    if (entity) {
      return { state: entity.state, attributes: entity.attributes || {} };
    }
    const allList = states['sensor.bambuspool_archived_spools']?.attributes?.all_spools;
    if (Array.isArray(allList)) {
      const hit = allList.find((x) => Number(x?.id) === Number(sid));
      if (hit) return { state: hit.remaining_weight ?? 0, attributes: hit };
    }
    const archList = (states['sensor.bambuspool_archived_spools'] || states['sensor.spoolman_archived_spools'])?.attributes?.spools;
    if (Array.isArray(archList)) {
      const hit = archList.find((x) => Number(x?.id) === Number(sid));
      if (hit) return { state: hit.remaining_weight ?? 0, attributes: hit };
    }
    return null;
  };

  class SpoolmanTabsCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._activeTab = sessionStorage.getItem(STORAGE_KEY) || 'printers';
      this._historySearch = '';
      this._historyPrinter = 'ALL';
      this._drySearch = '';
      this._expandedDrySessions = new Set();
      this._childCards = [];
      this._built = false;
      this._lastHistSig = '';
      this._lastDrySig = '';
      this._lastPrintersSig = '';
      this._printersDb = null;
      this._discoveredPrinters = [];
    }

    setConfig(config) {
      this._config = config || {};
      this._built = false;
      this._childCards = [];
    }

    static getConfigElement() {
      return document.createElement('spoolman-tabs-card-editor');
    }

    static getStubConfig() {
      return { default_tab: 'last' };
    }

    getGridOptions() {
      return {
        columns: 'full',
        min_columns: 6,
        rows: 8,
        min_rows: 5,
      };
    }

    getCardSize() {
      return 8;
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._built) {
        this._built = true;
        this._init();
      }
      for (const c of this._childCards) {
        if (c) c.hass = hass;
      }
      const histSig = this._getHistorySignature();
      const drySig = this._getDrySignature();
      const statusSig = this._getStatusSignature();
      if (histSig !== this._lastHistSig) {
        this._lastHistSig = histSig;
        this._renderHistory();
      }
      if (drySig !== this._lastDrySig) {
        this._lastDrySig = drySig;
        this._renderDrySessions();
      }
      if (statusSig !== this._lastStatusSig) {
        this._lastStatusSig = statusSig;
        this._renderStatusPills();
      }
      const printersSig = this._getPrintersSignature();
      if (printersSig !== this._lastPrintersSig) {
        this._lastPrintersSig = printersSig;
        this._renderPrinters();
      }
    }

    _getStatusSignature() {
      const s = this._hass?.states || {};
      const sp = s['binary_sensor.bambuspool_server_online'] || s['binary_sensor.spoolman_server_online'];
      const sc = s['binary_sensor.bambuspool_scale_online'] || s['binary_sensor.spoolmanscale_online'];
      const tel = s['sensor.bambuspool_telemetry'] || s['sensor.spoolmanscale_telemetry'];
      const feed = s['sensor.bambuspool_mqtt_feed'] || s['sensor.spoolmanscale_mqtt_feed'];
      const low = s['input_number.spoolmanscale_low_stock_g'];
      const b1 = s['input_boolean.spoolmanscale_notify_low_stock'];
      const b2 = s['input_boolean.spoolmanscale_notify_insufficient_filament'];
      return `${sp?.state}:${sc?.state}:${tel?.state}:${tel?.attributes?.spool_id}:${tel?.attributes?.ip}:${tel?.attributes?.rssi}:${feed?.state}:${low?.state}:${b1?.state}:${b2?.state}`;
    }

    _getHistorySignature() {
      const s = this._hass?.states || {};
      const logSensor = s['sensor.bambuspool_print_log'] || s['sensor.spoolmanscale_print_log'];
      return `${logSensor?.state || ''}:${logSensor?.last_updated || ''}`;
    }

    _discoverDryingUnits() {
      const s = this._hass?.states || {};
      const units = [];
      for (const eid of Object.keys(s).sort()) {
        const m = eid.match(/^binary_sensor\.(.+)_ams_(\d+)_(drogen|drying)$/);
        if (!m) continue;
        const px = m[1];
        const amsNum = Number(m[2]);
        const shortUp = px.split('_')[0].toUpperCase();
        units.push({
          binEid: eid,
          px,
          amsNum,
          sourceLabel: `${shortUp} AMS${amsNum > 1 ? ` ${amsNum}` : ''}`,
          tempEid: s[`sensor.${px}_ams_${amsNum}_temperatuur`]
            ? `sensor.${px}_ams_${amsNum}_temperatuur`
            : `sensor.${px}_ams_${amsNum}_temperature`,
          humEid: s[`sensor.${px}_ams_${amsNum}_vochtigheid`]
            ? `sensor.${px}_ams_${amsNum}_vochtigheid`
            : `sensor.${px}_ams_${amsNum}_humidity`,
          targetTempEid: s[`sensor.${px}_ams_${amsNum}_droogtemperatuur`]
            ? `sensor.${px}_ams_${amsNum}_droogtemperatuur`
            : `sensor.${px}_ams_${amsNum}_drying_temperature`,
          targetDurEid: s[`sensor.${px}_ams_${amsNum}_droogduur`]
            ? `sensor.${px}_ams_${amsNum}_droogduur`
            : `sensor.${px}_ams_${amsNum}_drying_time`,
          remEid: s[`sensor.${px}_ams_${amsNum}_resterende_droogtijd`]
            ? `sensor.${px}_ams_${amsNum}_resterende_droogtijd`
            : `sensor.${px}_ams_${amsNum}_remaining_drying_time`,
          matEid: s[`sensor.${px}_ams_${amsNum}_drogend_filament`]
            ? `sensor.${px}_ams_${amsNum}_drogend_filament`
            : `sensor.${px}_ams_${amsNum}_drying_filament`,
        });
      }
      return units;
    }

    _getDrySignature() {
      const s = this._hass?.states || {};
      const drySensor = s['sensor.bambuspool_dry_log'] || s['sensor.spoolmanscale_dry_log'];
      const parts = [`${drySensor?.state || ''}:${drySensor?.last_updated || ''}`];
      for (const u of this._discoverDryingUnits()) {
        parts.push(`${s[u.binEid]?.state}:${s[u.tempEid]?.state}:${s[u.humEid]?.state}:${s[u.remEid]?.state}`);
      }
      return parts.join('|');
    }

    async _init() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            width: 100%;
          }
          .tab-bar {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
            margin-bottom: 16px;
            padding: 6px;
            background: var(--card-background-color, #ffffff);
            border-radius: 16px;
            box-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0,0,0,0.08));
            border: 1px solid rgba(148, 163, 184, 0.18);
          }
          .tab-btn {
            appearance: none;
            border: none;
            background: transparent;
            color: var(--secondary-text-color, #64748b);
            padding: 9px 16px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 600;
            font-family: inherit;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            transition: background 140ms ease, color 140ms ease;
          }
          .tab-btn ha-icon {
            --mdc-icon-size: 19px;
          }
          .tab-btn:hover {
            background: rgba(148, 163, 184, 0.12);
            color: var(--primary-text-color);
          }
          .tab-btn.active {
            background: var(--primary-color, #03a9f4);
            color: #ffffff;
          }
          .archive-pill {
            display: inline-block;
            margin-left: 5px;
            padding: 1px 6px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 700;
            background: rgba(100, 116, 139, 0.18);
            color: #64748b;
          }
          .fail-pill {
            display: inline-block;
            margin-left: 6px;
            padding: 2px 7px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 700;
            background: rgba(239, 68, 68, 0.16);
            color: #ef4444;
          }
          .active-dry-card {
            border-radius: 18px;
            padding: 18px 20px 20px;
            margin-bottom: 14px;
            border: 1px solid rgba(249, 115, 22, 0.35);
            background: linear-gradient(135deg, rgba(249, 115, 22, 0.08), rgba(14, 165, 233, 0.05));
          }
          .active-dry-top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 12px;
          }
          .active-dry-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 11px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            background: rgba(34, 197, 94, 0.18);
            color: #16a34a;
          }
          .pulse-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #22c55e;
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
            animation: dryPulse 1.6s infinite;
          }
          @keyframes dryPulse {
            0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.65); }
            70% { box-shadow: 0 0 0 7px rgba(34, 197, 94, 0); }
            100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
          }
          .active-dry-metrics {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
            margin-bottom: 12px;
          }
          @media (max-width: 720px) {
            .active-dry-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }
          .dry-metric-box {
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 12px;
            padding: 9px 12px;
          }
          .dry-metric-lbl {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--secondary-text-color, #64748b);
            font-weight: 600;
            margin-bottom: 3px;
          }
          .dry-metric-val {
            font-size: 15px;
            font-weight: 700;
          }
          .dry-empty-banner {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 16px;
            border-radius: 14px;
            margin-bottom: 14px;
            background: rgba(148, 163, 184, 0.08);
            border: 1px solid rgba(148, 163, 184, 0.18);
            color: var(--secondary-text-color, #64748b);
            font-size: 13px;
          }
          .dry-chart-row td {
            padding: 10px 8px 14px !important;
            background: rgba(148, 163, 184, 0.04);
          }
          .status-group {
            margin-left: auto;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
            padding-right: 4px;
          }
          .cog-btn {
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.22);
            background: rgba(148, 163, 184, 0.12);
            color: var(--primary-text-color);
            width: 34px;
            height: 34px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 120ms ease, transform 160ms ease;
          }
          .cog-btn:hover {
            background: rgba(148, 163, 184, 0.24);
            transform: rotate(25deg);
          }
          .cog-btn ha-icon {
            --mdc-icon-size: 19px;
          }
          .pane {
            display: none;
          }
          .pane.active {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .hist-card {
            border-radius: 18px;
            padding: 18px 20px 20px;
          }
          .hist-header {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
          }
          .hist-title-wrap {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .hist-title-wrap ha-icon {
            color: var(--primary-color);
            --mdc-icon-size: 24px;
          }
          .hist-title {
            font-size: 18px;
            font-weight: 700;
          }
          .hist-summary {
            font-size: 13px;
            font-weight: 500;
            color: var(--secondary-text-color);
            background: rgba(148, 163, 184, 0.12);
            padding: 6px 12px;
            border-radius: 999px;
          }
          .hist-controls {
            display: grid;
            grid-template-columns: minmax(200px, 2fr) minmax(160px, 1fr);
            gap: 10px;
            margin-bottom: 14px;
          }
          @media (max-width: 600px) {
            .hist-controls { grid-template-columns: 1fr; }
          }
          .ctrl-input, .ctrl-select {
            width: 100%;
            box-sizing: border-box;
            background: var(--secondary-background-color, rgba(148, 163, 184, 0.1));
            color: var(--primary-text-color);
            border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 10px;
            padding: 9px 12px;
            font-size: 13.5px;
            font-family: inherit;
            outline: none;
          }
          .table-wrap {
            width: 100%;
            overflow-x: auto;
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 12px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13.5px;
          }
          thead th {
            text-align: left;
            padding: 10px 12px;
            font-size: 11.5px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--secondary-text-color);
            background: rgba(148, 163, 184, 0.08);
            border-bottom: 1px solid rgba(148, 163, 184, 0.2);
            white-space: nowrap;
          }
          tbody tr {
            cursor: pointer;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
            transition: background 100ms ease;
          }
          tbody tr:last-child { border-bottom: none; }
          tbody tr:hover { background: rgba(148, 163, 184, 0.12); }
          tbody td {
            padding: 10px 12px;
            vertical-align: middle;
          }
          .spool-chip {
            display: inline-flex;
            align-items: center;
            gap: 8px;
          }
          .swatch {
            width: 16px;
            height: 16px;
            border-radius: 5px;
            border: 1px solid rgba(15, 23, 42, 0.22);
            flex-shrink: 0;
          }
          .printer-pill {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
            background: rgba(59, 130, 246, 0.14);
            color: #3b82f6;
            white-space: nowrap;
          }
          .used-val {
            font-weight: 700;
            color: #ef4444;
            white-space: nowrap;
          }
          .print-thumb {
            width: 42px;
            height: 42px;
            border-radius: 9px;
            object-fit: cover;
            border: 1px solid rgba(148, 163, 184, 0.25);
            background: rgba(148, 163, 184, 0.12);
            display: block;
            cursor: zoom-in;
            transition: transform 120ms ease;
          }
          .print-thumb:hover {
            transform: scale(1.08);
          }
          .print-thumb-empty {
            width: 42px;
            height: 42px;
            border-radius: 9px;
            border: 1px solid rgba(148, 163, 184, 0.22);
            background: linear-gradient(135deg, rgba(148, 163, 184, 0.16), rgba(148, 163, 184, 0.06));
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--secondary-text-color, #64748b);
          }
          .empty {
            padding: 24px;
            text-align: center;
            color: var(--secondary-text-color);
          }
          .printers-grid {
            display: grid;
            grid-template-columns: repeat(var(--prn-cols, 2), minmax(0, 1fr));
            gap: 18px;
            align-items: start;
          }
          .printers-grid.single {
            grid-template-columns: minmax(0, 1fr);
            max-width: 720px;
            margin: 0 auto;
          }
          .printers-grid.horiz {
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }
          @media (max-width: 820px) {
            .printers-grid {
              grid-template-columns: minmax(0, 1fr);
              gap: 14px;
            }
          }
          .printer-col {
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-width: 0;
          }
          .printer-col.horiz-card {
            background: rgba(148, 163, 184, 0.06);
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 22px;
            padding: 14px;
          }
          .printer-horiz-body {
            display: grid;
            grid-template-columns: minmax(200px, calc(42% * var(--prn-scale-num, 1))) minmax(0, 1fr);
            gap: 16px;
            align-items: start;
          }
          .printer-horiz-side {
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-width: 0;
          }
          @media (max-width: 820px) {
            .printer-horiz-body {
              grid-template-columns: minmax(0, 1fr);
            }
          }
          @media (max-width: 960px), (hover: none) and (pointer: coarse) {
            .printer-col.hide-photo-mobile .printer-photo-card { display: none; }
            .printer-col.hide-photo-mobile .printer-horiz-body { grid-template-columns: minmax(0, 1fr); }
          }
          @media (min-width: 961px) and (hover: hover) {
            .printer-col.hide-photo-desktop .printer-photo-card { display: none; }
            .printer-col.hide-photo-desktop .printer-horiz-body { grid-template-columns: minmax(0, 1fr); }
          }
          .printer-col.hide-photo-all .printer-photo-card { display: none; }
          .printer-col.hide-photo-all .printer-horiz-body { grid-template-columns: minmax(0, 1fr); }
          .printer-hdr {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            padding: 4px 4px 0 4px;
          }
          .printer-hdr-left {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 16px;
            font-weight: 600;
            color: var(--primary-text-color);
            min-width: 0;
          }
          .printer-hdr-left ha-icon { --mdc-icon-size: 20px; }
          .printer-hdr-right {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 12.5px;
            font-weight: 600;
            color: var(--secondary-text-color);
            margin-left: auto;
            text-align: right;
            flex-wrap: wrap;
            justify-content: flex-end;
          }
          .printer-hdr-right ha-icon { --mdc-icon-size: 17px; }
          .printer-alert {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 9px 13px;
            border-radius: 14px;
            font-size: 12.5px;
            font-weight: 700;
            cursor: pointer;
          }
          .printer-alert.error {
            background: rgba(239, 68, 68, 0.14);
            color: #dc2626;
            border: 1px solid rgba(239, 68, 68, 0.35);
          }
          .printer-alert.warn {
            background: rgba(245, 158, 11, 0.14);
            color: #d97706;
            border: 1px solid rgba(245, 158, 11, 0.35);
          }
          .printer-photo-card {
            position: relative;
            border-radius: 20px;
            overflow: hidden;
            background: #0f172a;
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.10);
            border: 1px solid rgba(148, 163, 184, 0.18);
            width: var(--prn-scale, 100%);
            margin: 0 auto;
          }
          .printer-photo-card img {
            width: 100%;
            height: auto;
            display: block;
          }
          @media (max-width: 520px) {
            .ov-pill {
              font-size: 10px;
              padding: 2px 7px;
            }
            .ov-light {
              width: 28px;
              height: 28px;
            }
          }
          .ov-pill {
            position: absolute;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.86);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            color: #0f172a;
            border: 1px solid rgba(15, 23, 42, 0.10);
            border-radius: 999px;
            padding: 3px 10px;
            font-size: 11.5px;
            font-weight: 700;
            box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
            white-space: nowrap;
            cursor: pointer;
            z-index: 2;
          }
          .ov-light {
            position: absolute;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.86);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(15, 23, 42, 0.10);
            border-radius: 50%;
            width: 34px;
            height: 34px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
            cursor: pointer;
            color: #475569;
            padding: 0;
            z-index: 2;
          }
          .ov-light.on {
            color: #f59e0b;
          }
          .hw-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          .hw-chip {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 11.5px;
            font-weight: 600;
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.22);
            color: var(--secondary-text-color, #475569);
          }
          .hw-chip ha-icon { --mdc-icon-size: 14px; }
          .hw-chip.warn {
            background: rgba(245, 158, 11, 0.12);
            color: #d97706;
            border-color: rgba(245, 158, 11, 0.35);
          }
          .cover-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            border-radius: 18px;
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.18);
            box-shadow: 0 4px 16px rgba(15, 23, 42, 0.07);
            cursor: pointer;
          }
          .cover-thumb {
            width: 44px;
            height: 44px;
            border-radius: 11px;
            object-fit: cover;
            background: rgba(59, 130, 246, 0.1);
            border: 1px solid rgba(148, 163, 184, 0.2);
            flex-shrink: 0;
          }
          .cover-icon-box {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(59, 130, 246, 0.14);
            color: #3b82f6;
            flex-shrink: 0;
          }
          .cover-meta {
            min-width: 0;
            flex: 1;
          }
          .cover-title {
            font-size: 13.5px;
            font-weight: 700;
            color: var(--primary-text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .cover-sub {
            font-size: 12px;
            color: var(--secondary-text-color);
            margin-top: 2px;
          }
          .ams-heading {
            display: flex;
            align-items: center;
            gap: 7px;
            font-size: 14px;
            font-weight: 700;
            color: var(--primary-text-color);
            padding: 6px 4px 2px 4px;
          }
          .ams-heading ha-icon { --mdc-icon-size: 18px; }
          .ams-slots-grid {
            display: grid;
            grid-template-columns: repeat(var(--ams-cols, 1), minmax(0, 1fr));
            gap: 10px;
          }
          @media (max-width: 720px) {
            .ams-slots-grid {
              grid-template-columns: repeat(min(var(--ams-cols, 1), 2), minmax(0, 1fr));
            }
          }
          @media (max-width: 480px) {
            .ams-slots-grid {
              grid-template-columns: 1fr;
            }
          }
          .ams-slot-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 11px 14px;
            border-radius: 18px;
            background: var(--card-background-color, #ffffff);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            box-shadow: 0 4px 16px rgba(15, 23, 42, 0.07);
            cursor: pointer;
            transition: transform 120ms ease, box-shadow 150ms ease;
          }
          .ams-slot-card:hover {
            transform: translateY(-1px);
          }
          .ams-slot-card.active-printing {
            border: 2.5px solid #16a34a !important;
            box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.25), 0 6px 20px rgba(22, 163, 74, 0.22) !important;
          }
          .ams-slot-icon {
            position: relative;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(148, 163, 184, 0.14);
            flex-shrink: 0;
          }
          .ams-slot-badge {
            position: absolute;
            right: -3px;
            top: -3px;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            border: 2px solid var(--card-background-color, #ffffff);
          }
          .ams-slot-badge ha-icon { --mdc-icon-size: 11px; }
          .ams-slot-badge.printing { background: #16a34a; }
          .ams-slot-badge.loaded { background: #0d9488; }
          .ams-slot-body { min-width: 0; flex: 1; }
          .ams-slot-title {
            font-size: 13.5px;
            font-weight: 700;
            color: var(--primary-text-color);
            display: flex;
            align-items: center;
            gap: 6px;
          }
          .ams-use-pill {
            font-size: 10.5px;
            font-weight: 800;
            padding: 1px 7px;
            border-radius: 999px;
            background: #16a34a;
            color: #ffffff;
            letter-spacing: 0.03em;
          }
          .ams-loaded-pill {
            font-size: 10.5px;
            font-weight: 700;
            padding: 1px 7px;
            border-radius: 999px;
            background: rgba(13, 148, 136, 0.15);
            color: #0d9488;
          }
          .ams-slot-body { min-width: 0; flex: 1; }
          .ams-slot-sub {
            font-size: 12px;
            color: var(--secondary-text-color);
            margin-top: 2px;
            line-height: 1.35;
            overflow-wrap: anywhere;
          }
        </style>
        <div class="tab-bar" role="tablist">
          <button class="tab-btn" data-tab="printers" type="button">
            <ha-icon icon="mdi:printer-3d"></ha-icon>
            <span id="lbl-tab-printers">${this._t('tab_printers')}</span>
          </button>
          <button class="tab-btn" data-tab="filaments" type="button">
            <ha-icon icon="mdi:bookshelf"></ha-icon>
            <span id="lbl-tab-filaments">${this._t('tab_filaments')}</span>
          </button>
          <button class="tab-btn" data-tab="history" type="button">
            <ha-icon icon="mdi:history"></ha-icon>
            <span id="lbl-tab-history">${this._t('tab_history')}</span>
          </button>
          <button class="tab-btn" data-tab="drying" type="button">
            <ha-icon icon="mdi:air-humidifier"></ha-icon>
            <span id="lbl-tab-drying">${this._t('tab_drying')}</span>
          </button>
          <button class="tab-btn" data-tab="viewer" type="button">
            <ha-icon icon="mdi:cube-scan"></ha-icon>
            <span id="lbl-tab-viewer">${this._t('tab_viewer')}</span>
          </button>
          <button class="tab-btn" data-tab="flows" type="button">
            <ha-icon icon="mdi:sitemap-outline"></ha-icon>
            <span id="lbl-tab-flows">${this._t('tab_flows')}</span>
          </button>
          <div class="status-group">
            <button class="cog-btn" id="btn-settings" type="button" title="${this._t('settings_title')}">
              <ha-icon icon="mdi:cog"></ha-icon>
            </button>
          </div>
        </div>
        <div class="pane" id="pane-printers"></div>
        <div class="pane" id="pane-filaments"></div>
        <div class="pane" id="pane-history">
          <ha-card class="hist-card">
            <div class="hist-header">
              <div class="hist-title-wrap">
                <ha-icon icon="mdi:history"></ha-icon>
                <span class="hist-title" id="lbl-hist-title">${this._t('hist_title')}</span>
              </div>
              <div class="hist-summary" id="hist-summary">${this._t('loading')}</div>
            </div>
            <div class="hist-controls">
              <input class="ctrl-input" id="hist-search" type="search" placeholder="${this._t('hist_search_ph')}" />
              <select class="ctrl-select" id="hist-printer">
                <option value="ALL">${this._t('all_printers')}</option>
              </select>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th id="th-h-photo">${this._t('th_photo')}</th>
                    <th id="th-h-date">${this._t('th_date')}</th>
                    <th id="th-h-job">${this._t('th_job')}</th>
                    <th id="th-h-printer">${this._t('th_printer')}</th>
                    <th id="th-h-spool">${this._t('th_spool')}</th>
                    <th id="th-h-dur">${this._t('th_duration')}</th>
                    <th id="th-h-layers">${this._t('th_layers')}</th>
                    <th id="th-h-used">${this._t('th_used')}</th>
                    <th id="th-h-cost">${this._t('th_cost')}</th>
                  </tr>
                </thead>
                <tbody id="hist-tbody"></tbody>
              </table>
            </div>
          </ha-card>
        </div>
        <div class="pane" id="pane-drying">
          <div id="active-drying-wrap"></div>
          <ha-card class="hist-card">
            <div class="hist-header">
              <div class="hist-title-wrap">
                <ha-icon icon="mdi:air-humidifier"></ha-icon>
                <span class="hist-title" id="lbl-dry-title">${this._t('tab_drying')}</span>
              </div>
              <div class="hist-summary" id="dry-summary">${this._t('loading')}</div>
            </div>
            <div class="hist-controls" style="grid-template-columns: 1fr;">
              <input class="ctrl-input" id="dry-search" type="search" placeholder="${this._t('dry_search_ph')}" />
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th id="th-d-date">${this._t('th_date')}</th>
                    <th id="th-d-src">${this._t('th_source')}</th>
                    <th id="th-d-temp">${this._t('th_temp')}</th>
                    <th id="th-d-dur">${this._t('th_duration')}</th>
                    <th id="th-d-spools">${this._t('th_spools')}</th>
                    <th id="th-d-act" style="width:86px;text-align:right;">${this._t('th_actions')}</th>
                  </tr>
                </thead>
                <tbody id="dry-tbody"></tbody>
              </table>
            </div>
          </ha-card>
        </div>
        <div class="pane" id="pane-viewer">
          <spoolman-stl-viewer id="stl-viewer-el"></spoolman-stl-viewer>
        </div>
        <div class="pane" id="pane-flows">
          <bambu-flow-builder id="flow-builder-el"></bambu-flow-builder>
        </div>
      `;

      const sr = this.shadowRoot;
      sr.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => this._switchTab(btn.getAttribute('data-tab')));
      });
      sr.getElementById('hist-search').addEventListener('input', (e) => {
        this._historySearch = e.target.value.trim().toLowerCase();
        this._renderHistory();
      });
      sr.getElementById('hist-printer').addEventListener('change', (e) => {
        this._historyPrinter = e.target.value;
        this._renderHistory();
      });
      sr.getElementById('dry-search').addEventListener('input', (e) => {
        this._drySearch = e.target.value.trim().toLowerCase();
        this._renderDrySessions();
      });

      const gCfg = this._getGlobalSettings();
      const cfgTab = this._config?.default_tab;
      const initTab = cfgTab && cfgTab !== 'last'
        ? cfgTab
        : (gCfg.defaultTab && gCfg.defaultTab !== 'last' ? gCfg.defaultTab : this._activeTab);
      this._applyTabLayout();
      this._switchTab(initTab);
      this._renderStatusPills();

      sr.getElementById('btn-settings').addEventListener('click', () => {
        this._openSettingsModal();
      });

      await this._loadPrintersDb();

      const filamentsPane = sr.getElementById('pane-filaments');
      const fCards = Array.isArray(this._config.filaments_cards) && this._config.filaments_cards.length
        ? this._config.filaments_cards
        : [{ type: 'custom:spoolman-library-card' }];
      if (window.loadCardHelpers) {
        const helpers = await window.loadCardHelpers();
        for (const cfg of fCards) {
          const el = await helpers.createCardElement(cfg);
          if (this._hass) el.hass = this._hass;
          this._childCards.push(el);
          filamentsPane.appendChild(el);
        }
      } else {
        const libEl = document.createElement('spoolman-library-card');
        libEl.setConfig({});
        if (this._hass) libEl.hass = this._hass;
        this._childCards.push(libEl);
        filamentsPane.appendChild(libEl);
      }

      this._renderPrinters();
      this._renderHistory();
      this._renderDrySessions();
    }

    _openMoreInfo(entityId) {
      this.dispatchEvent(
        new CustomEvent('hass-more-info', {
          bubbles: true,
          composed: true,
          detail: { entityId },
        })
      );
    }

    _openCameraModal(printerName, cams) {
      if (!Array.isArray(cams) || !cams.length || !this._hass) return;
      const existing = document.getElementById('bambuspool-cam-modal');
      if (existing) existing.remove();
      let activeIdx = 0;

      const overlay = document.createElement('div');
      overlay.id = 'bambuspool-cam-modal';
      overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.72);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;';

      const box = document.createElement('div');
      box.style.cssText = 'width:min(860px,100%);background:var(--card-background-color,#fff);color:var(--primary-text-color,#0f172a);border-radius:18px;border:1px solid rgba(148,163,184,0.28);box-shadow:0 24px 64px rgba(0,0,0,0.35);overflow:hidden;display:flex;flex-direction:column;';

      const hdr = document.createElement('div');
      hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid rgba(148,163,184,0.2);';
      const title = document.createElement('div');
      title.style.cssText = 'font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px;';
      title.innerHTML = `<ha-icon icon="mdi:cctv"></ha-icon><span>${escapeHtml(printerName)}</span>`;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = '✕';
      closeBtn.style.cssText = 'width:32px;height:32px;border-radius:999px;border:none;background:rgba(148,163,184,0.18);color:inherit;font-size:15px;cursor:pointer;';
      hdr.appendChild(title);
      hdr.appendChild(closeBtn);
      box.appendChild(hdr);

      const tabsRow = document.createElement('div');
      tabsRow.style.cssText = cams.length > 1 ? 'display:flex;gap:8px;padding:10px 16px 0;flex-wrap:wrap;' : 'display:none;';
      box.appendChild(tabsRow);

      const body = document.createElement('div');
      body.style.cssText = 'padding:14px 16px 16px;background:#020617;min-height:260px;display:flex;align-items:center;justify-content:center;';
      box.appendChild(body);
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      let snapTimer = null;
      const cleanup = () => {
        if (snapTimer) clearInterval(snapTimer);
        overlay.remove();
      };
      closeBtn.addEventListener('click', cleanup);
      overlay.addEventListener('click', (e) => { if (e.target === overlay) cleanup(); });

      const renderCam = () => {
        if (snapTimer) { clearInterval(snapTimer); snapTimer = null; }
        body.innerHTML = '';
        const cam = cams[activeIdx] || cams[0];
        const stObj = this._hass?.states?.[cam.eid];
        tabsRow.innerHTML = '';
        cams.forEach((c, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = c.lbl;
          b.style.cssText = idx === activeIdx
            ? 'padding:6px 12px;border-radius:999px;border:1px solid #2563eb;background:#2563eb;color:#fff;font-weight:700;font-size:12px;cursor:pointer;'
            : 'padding:6px 12px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-weight:600;font-size:12px;cursor:pointer;';
          b.addEventListener('click', () => { activeIdx = idx; renderCam(); });
          tabsRow.appendChild(b);
        });

        if (customElements.get('ha-camera-stream') && stObj) {
          const stream = document.createElement('ha-camera-stream');
          stream.hass = this._hass;
          stream.stateObj = stObj;
          stream.controls = true;
          stream.style.cssText = 'width:100%;max-height:70vh;display:block;border-radius:10px;overflow:hidden;';
          body.appendChild(stream);
        } else {
          const img = document.createElement('img');
          img.alt = cam.eid;
          img.style.cssText = 'max-width:100%;max-height:70vh;border-radius:10px;display:block;';
          const upd = () => {
            const cur = this._hass?.states?.[cam.eid];
            const pic = cur?.attributes?.entity_picture;
            img.src = pic ? `${pic}${pic.includes('?') ? '&' : '?'}t=${Date.now()}` : `/api/camera_proxy/${encodeURIComponent(cam.eid)}?t=${Date.now()}`;
          };
          upd();
          snapTimer = setInterval(upd, 2000);
          body.appendChild(img);
        }
      };
      renderCam();
    }

    async _loadPrintersDb() {
      if (window.__bambuPrintersDb) {
        this._printersDb = window.__bambuPrintersDb;
        return this._printersDb;
      }
      for (const url of ['/bambuspool_static/bambu_printers.json?v=3', '/local/printers/bambu_printers.json?v=3']) {
        try {
          const resp = await fetch(url, { cache: 'no-cache' });
          if (resp.ok) {
            const data = await resp.json();
            if (data && data.models) {
              window.__bambuPrintersDb = data;
              this._printersDb = data;
              return data;
            }
          }
        } catch (_e) {}
      }
      this._printersDb = { models: {} };
      return this._printersDb;
    }

    _detectModelForPrinter(prefix, serial) {
      const models = this._printersDb?.models || {};
      const ser = String(serial || '').trim().toUpperCase();
      if (ser) {
        let bestId = '';
        let bestLen = 0;
        for (const [mid, m] of Object.entries(models)) {
          for (const pfx of m.serial_prefixes || []) {
            const p = String(pfx).toUpperCase();
            if (ser.startsWith(p) && p.length > bestLen) {
              bestId = mid;
              bestLen = p.length;
            }
          }
        }
        if (bestId) return bestId;
      }
      const lp = String(prefix || '').toLowerCase();
      for (const mid of ['a1_mini', 'a1', 'a2l', 'p1p', 'p1s', 'p2s', 'x1c', 'x1e', 'x1', 'x2d', 'h2d_pro', 'h2d', 'h2s', 'h2c']) {
        if (lp.startsWith(`${mid}_`) || lp === mid) return mid;
      }
      return 'a1';
    }

    _discoverPrinters() {
      const states = this._hass?.states || {};
      const found = [];
      const seen = new Set();
      for (const eid of Object.keys(states).sort()) {
        const m = eid.match(/^sensor\.(.+)_(printstatus|print_status)$/);
        if (!m) continue;
        const prefix = m[1];
        if (seen.has(prefix)) continue;
        seen.add(prefix);
        const serial =
          states[`sensor.${prefix}_serienummer`]?.state ||
          states[`sensor.${prefix}_serial_number`]?.state ||
          '';
        const modelId = this._detectModelForPrinter(prefix, serial);
        const model = this._printersDb?.models?.[modelId];
        const shortName = prefix.split('_')[0].toUpperCase();
        const defaultName = model?.name || `Bambu Lab ${shortName}`;
        const amsSet = new Set();
        for (const trayEid of Object.keys(states)) {
          const am = trayEid.match(new RegExp(`^sensor\\.${prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}_ams_(\\d+)_tray_\\d+$`));
          if (am) amsSet.add(Number(am[1]));
        }
        const detectedAmsUnits = amsSet.size ? [...amsSet].sort((a, b) => a - b) : [1];
        found.push({
          prefix,
          shortName,
          serial: serial && serial !== 'unknown' ? serial : '',
          detectedModelId: modelId,
          defaultName,
          detectedAmsType: model?.ams_type || 'ams',
          detectedAmsUnits,
        });
      }
      this._discoveredPrinters = found;
      return found;
    }

    _getDeletedPrinters() {
      const states = this._hass?.states || {};
      let delList =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.deletedPrinters ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.deletedPrinters;
      if (!Array.isArray(delList)) {
        try {
          const raw = localStorage.getItem('spoolmanscale_printers_config');
          if (raw) delList = JSON.parse(raw)?.settings?.deletedPrinters;
        } catch (_e) {}
      }
      if (!Array.isArray(delList)) return [];
      const now = Date.now();
      return delList.filter((x) => x && x.prefix && Number(x.expiresAt || 0) > now);
    }

    _getConfiguredPrinters(includeDeleted = false) {
      const discovered = this._discoverPrinters();
      const states = this._hass?.states || {};
      let savedList =
        states['sensor.bambuspool_printers_config']?.attributes?.printers ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.printers;
      if (!Array.isArray(savedList) || !savedList.length) {
        try {
          const raw = localStorage.getItem('spoolmanscale_printers_config');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed?.printers)) savedList = parsed.printers;
          }
        } catch (_e) {}
      }
      const savedMap = new Map();
      if (Array.isArray(savedList)) {
        for (const item of savedList) {
          if (item && item.prefix) savedMap.set(item.prefix, item);
        }
      }
      const deletedSet = includeDeleted
        ? new Set()
        : new Set(this._getDeletedPrinters().map((x) => x.prefix));
      const deletedSnapshotMap = new Map(this._getDeletedPrinters().map((x) => [x.prefix, x]));
      return discovered
        .filter((d) => !deletedSet.has(d.prefix))
        .map((d, idx) => {
          const cfg = savedMap.get(d.prefix) || deletedSnapshotMap.get(d.prefix);
          return {
            prefix: d.prefix,
            shortName: d.shortName,
            serial: d.serial,
            enabled: cfg ? cfg.enabled !== false : true,
            modelId: cfg?.modelId || d.detectedModelId,
            name: cfg?.name || d.defaultName,
            scaleName: cfg?.scaleName || d.shortName,
            color: normalizeHex(cfg?.color) !== '#64748B' ? normalizeHex(cfg?.color) : DEFAULT_PRINTER_COLORS[idx % DEFAULT_PRINTER_COLORS.length],
            amsType: cfg?.amsType || d.detectedAmsType || 'ams',
            amsUnits: Array.isArray(cfg?.amsUnits) ? cfg.amsUnits : d.detectedAmsUnits,
            detectedAmsUnits: d.detectedAmsUnits,
            lastMaintenanceG: Number(cfg?.lastMaintenanceG || 0),
            devmode_enabled: Boolean(cfg?.devmode_enabled),
            devmode_host: String(cfg?.devmode_host || ''),
            devmode_port: Number(cfg?.devmode_port || 8883),
            devmode_access_code: String(cfg?.devmode_access_code || ''),
            devmode_auto_sync: Boolean(cfg?.devmode_auto_sync),
            devmode_skip_rfid: cfg?.devmode_skip_rfid !== false,
            amsPrefixes: cfg?.amsPrefixes && typeof cfg.amsPrefixes === 'object' ? cfg.amsPrefixes : {},
            amsTrayEntities: cfg?.amsTrayEntities && typeof cfg.amsTrayEntities === 'object' ? cfg.amsTrayEntities : {},
            ...Object.fromEntries(PRINTER_SENSOR_DEFS.map((sd) => [sd.key, cfg?.[sd.key] || ''])),
          };
        });
    }

    _printerColorStyle(label) {
      const target = String(label || '').trim().toLowerCase();
      if (!target) return '';
      const prns = this._getConfiguredPrinters();
      const match = prns.find((p) => {
        const sn = String(p.shortName || '').toLowerCase();
        const sc = String(p.scaleName || '').toLowerCase();
        const nm = String(p.name || '').toLowerCase();
        const px = String(p.prefix || '').toLowerCase();
        return (
          target === sn ||
          target === sc ||
          target === nm ||
          target === px ||
          (sc && target.startsWith(`${sc} `)) ||
          (sn && target.startsWith(`${sn} `))
        );
      });
      return match?.color ? printerPillStyle(match.color) : '';
    }

    _getGlobalSettings() {
      const states = this._hass?.states || {};
      let saved =
        states['sensor.bambuspool_printers_config']?.attributes?.settings ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings;
      if (!saved || typeof saved !== 'object') {
        try {
          const raw = localStorage.getItem('spoolmanscale_printers_config');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed?.settings && typeof parsed.settings === 'object') saved = parsed.settings;
          }
        } catch (_e) {}
      }
      const intUrl = states['sensor.bambuspool_integration_config']?.attributes?.spoolman_url;
      const host = window.location.hostname || 'localhost';
      const autoSpoolman = intUrl || `http://${host}:7912`;
      const allTabs = ['printers', 'filaments', 'history', 'drying', 'viewer', 'flows'];
      const rawOrder = Array.isArray(saved?.tabOrder) ? saved.tabOrder.filter((t) => allTabs.includes(t)) : [];
      const tabOrder = [...new Set([...rawOrder, ...allTabs])];
      let hiddenTabs = Array.isArray(saved?.hiddenTabs) ? saved.hiddenTabs.filter((t) => allTabs.includes(t)) : [];
      if (hiddenTabs.length >= tabOrder.length) hiddenTabs = hiddenTabs.slice(0, tabOrder.length - 1);
      return {
        language: saved?.language || 'auto',
        spoolmanUrl: saved?.spoolmanUrl || autoSpoolman,
        scaleHost: saved?.scaleHost || '',
        defaultTab: saved?.defaultTab || 'last',
        amsColumns: [1, 2, 4].includes(Number(saved?.amsColumns)) ? Number(saved.amsColumns) : 1,
        printerLayout: saved?.printerLayout === 'horizontal' ? 'horizontal' : 'grid',
        printerColumns: [1, 2, 3, 4].includes(Number(saved?.printerColumns)) ? Number(saved.printerColumns) : 2,
        printerScale: Number.isFinite(Number(saved?.printerScale)) ? Math.max(40, Math.min(100, Number(saved.printerScale))) : 100,
        printerPhotoMode: ['all', 'desktop', 'mobile', 'none'].includes(saved?.printerPhotoMode) ? saved.printerPhotoMode : 'all',
        tabOrder,
        hiddenTabs,
        showPhotoOverlays: saved?.showPhotoOverlays !== false,
        hideArchived: saved?.hideArchived === true,
        enableAdvancedOptions: saved?.enableAdvancedOptions === true,
        notifyHmsError: saved?.notifyHmsError !== false,
        notifyPrintDone: saved?.notifyPrintDone === true,
        notifyDryDone: saved?.notifyDryDone === true,
        flowsEnabled: saved?.flowsEnabled !== false,
        abrasiveCheck: saved?.abrasiveCheck !== false,
        lowStockG: (saved?.lowStockG !== undefined && saved?.lowStockG !== null && saved?.lowStockG !== '' && Number.isFinite(Number(saved.lowStockG))) ? Number(saved.lowStockG) : 100,
        notifyLowStock: saved?.notifyLowStock !== false,
        notifyInsufficient: saved?.notifyInsufficient !== false,
        deductOnFail: saved?.deductOnFail !== false,
        notifyServices: saved?.notifyServices || '',
        maintenanceKg: (saved?.maintenanceKg !== undefined && saved?.maintenanceKg !== null && saved?.maintenanceKg !== '' && Number.isFinite(Number(saved.maintenanceKg))) ? Number(saved.maintenanceKg) : 10,
      };
    }

    _lang() {
      const pref = this._getGlobalSettings().language;
      if (pref && pref !== 'auto' && I18N[pref]) return pref;
      const localPref = localStorage.getItem('bambuspool_lang');
      if (pref !== 'auto' && localPref && I18N[localPref]) return localPref;
      const haLang = String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      return I18N[haLang] ? haLang : 'en';
    }

    _t(key) {
      const l = this._lang();
      return I18N[l]?.[key] || I18N.en[key] || key;
    }

    _refreshTabLabels() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const map = {
        'lbl-tab-printers': 'tab_printers',
        'lbl-tab-filaments': 'tab_filaments',
        'lbl-tab-history': 'tab_history',
        'lbl-tab-drying': 'tab_drying',
        'lbl-tab-viewer': 'tab_viewer',
        'lbl-tab-flows': 'tab_flows',
        'lbl-pill-scale': 'scale',
        'lbl-hist-title': 'hist_title',
        'lbl-dry-title': 'tab_drying',
        'th-h-photo': 'th_photo',
        'th-h-date': 'th_date',
        'th-h-job': 'th_job',
        'th-h-printer': 'th_printer',
        'th-h-spool': 'th_spool',
        'th-h-dur': 'th_duration',
        'th-h-layers': 'th_layers',
        'th-h-used': 'th_used',
        'th-h-cost': 'th_cost',
        'th-d-date': 'th_date',
        'th-d-src': 'th_source',
        'th-d-temp': 'th_temp',
        'th-d-dur': 'th_duration',
        'th-d-spools': 'th_spools',
        'th-d-act': 'th_actions',
      };
      for (const [id, k] of Object.entries(map)) {
        const el = sr.getElementById(id);
        if (el) el.textContent = this._t(k);
      }
      const hs = sr.getElementById('hist-search');
      if (hs) hs.placeholder = this._t('hist_search_ph');
      const ds = sr.getElementById('dry-search');
      if (ds) ds.placeholder = this._t('dry_search_ph');
      const allOpt = sr.querySelector('#hist-printer option[value="ALL"]');
      if (allOpt) allOpt.textContent = this._t('all_printers');
    }

    _getPrintersSignature() {
      const states = this._hass?.states || {};
      const cfg = states['sensor.bambuspool_printers_config'] || states['sensor.spoolmanscale_printers_config'];
      const parts = [`${cfg?.state || ''}:${cfg?.last_updated || ''}`];
      const printers = this._discoverPrinters();
      for (const p of printers) {
        const px = p.prefix;
        const keys = [
          `sensor.${px}_printstatus`,
          `sensor.${px}_print_status`,
          `sensor.${px}_printvoortgang`,
          `sensor.${px}_print_progress`,
          `sensor.${px}_resterende_tijd`,
          `sensor.${px}_remaining_time`,
          `sensor.${px}_huidige_laag`,
          `sensor.${px}_current_layer`,
          `sensor.${px}_huidige_fase`,
          `sensor.${px}_current_stage`,
          `sensor.${px}_nozzle_temperatuur`,
          `sensor.${px}_nozzle_temperature`,
          `sensor.${px}_doeltemperatuur_nozzle`,
          `sensor.${px}_target_nozzle_temperature`,
          `sensor.${px}_bedtemperatuur`,
          `sensor.${px}_bed_temperature`,
          `sensor.${px}_doeltemperatuur_bed`,
          `sensor.${px}_target_bed_temperature`,
          `sensor.${px}_kamertemperatuur`,
          `sensor.${px}_chamber_temperature`,
          `sensor.${px}_gewicht_van_print`,
          `sensor.${px}_print_weight`,
          `sensor.${px}_taaknaam`,
          `sensor.${px}_task_name`,
          `light.${px}_kamerlicht`,
          `light.${px}_chamber_light`,
          `binary_sensor.${px}_hms_fouten`,
          `binary_sensor.${px}_hms_errors`,
          `binary_sensor.${px}_printfout`,
          `binary_sensor.${px}_print_error`,
          `binary_sensor.${px}_enclosure_deur`,
          `binary_sensor.${px}_door_open`,
          `sensor.${px}_actief_mondstuk`,
          `sensor.${px}_active_nozzle`,
          `sensor.${px}_totaalgebruik`,
          `image.${px}_cover_afbeelding`,
          `image.${px}_cover_image`,
        ];
        for (const k of keys) {
          const st = states[k];
          if (st) parts.push(`${st.state}:${st.last_updated}`);
        }
        for (let i = 1; i <= 4; i++) {
          const tray = states[`sensor.${px}_ams_1_tray_${i}`];
          if (tray) {
            parts.push(`${tray.attributes?.active}:${tray.attributes?.in_extruder}:${tray.state}`);
          }
          const shortPrefix = px.split('_')[0];
          const slotEid =
            states[`sensor.bambuspool_${px}_ams_1_slot_${i}_spool`]
              ? `sensor.bambuspool_${px}_ams_1_slot_${i}_spool`
              : states[`sensor.bambuspool_${shortPrefix}_ams_1_slot_${i}_spool`]
                ? `sensor.bambuspool_${shortPrefix}_ams_1_slot_${i}_spool`
                : states[`sensor.${shortPrefix}_ams_slot_${i}_spool`]
                  ? `sensor.${shortPrefix}_ams_slot_${i}_spool`
                  : states[`sensor.${px}_ams_slot_${i}_spool`]
                    ? `sensor.${px}_ams_slot_${i}_spool`
                    : `input_number.ams_${px}_ams_1_slot_${i}_spool_id`;
          const sid = Number(states[slotEid]?.state || 0);
          const sp = sid > 0 ? lookupCachedSpool(states, sid) : null;
          parts.push(`${sid}:${sp?.state || ''}`);
        }
      }
      return parts.join('|');
    }

    _renderPrinters() {
      if (!this._hass) return;
      const sr = this.shadowRoot;
      const pane = sr.getElementById('pane-printers');
      if (!pane) return;

      const states = this._hass.states || {};
      const gSettings = this._getGlobalSettings();
      const allPrinters = this._getConfiguredPrinters();
      const activePrinters = allPrinters.filter((p) => p.enabled);

      const histSel = sr.getElementById('hist-printer');
      if (histSel) {
        const curVal = histSel.value || this._historyPrinter || 'ALL';
        const opts = [`<option value="ALL">${this._t('all_printers')}</option>`];
        for (const p of allPrinters) {
          opts.push(`<option value="${escapeHtml(p.shortName)}">${escapeHtml(p.name)}</option>`);
        }
        histSel.innerHTML = opts.join('');
        histSel.value = [...histSel.options].some((o) => o.value === curVal) ? curVal : 'ALL';
      }

      if (!activePrinters.length) {
        pane.innerHTML = `
          <ha-card style="padding:28px;text-align:center;border-radius:18px;">
            <ha-icon icon="mdi:printer-3d-off" style="--mdc-icon-size:40px;opacity:0.45;"></ha-icon>
            <div style="font-weight:700;font-size:15px;margin-top:10px;">${this._t('no_printers_sel')}</div>
            <div style="font-size:13px;color:var(--secondary-text-color);margin-top:4px;">
              Open het instellingen-menu (tandwiel rechtsboven) om een of meer Bambu Lab printers in te schakelen.
            </div>
          </ha-card>`;
        return;
      }

      const models = this._printersDb?.models || {};
      const svgFallback = '/bambuspool_static/models/enclosed.svg';

      const logAttrs = (states['sensor.bambuspool_print_log'] || states['sensor.spoolmanscale_print_log'])?.attributes || {};
      const logMap = logAttrs.logs || {};
      const seenPrintKeys = new Set();
      const minsByPrinter = new Map();
      const gramsByPrinter = new Map();
      for (const arr of Object.values(logMap)) {
        if (!Array.isArray(arr)) continue;
        for (const item of arr) {
          const pr = String(item?.printer || '').trim().toLowerCase();
          if (!pr) continue;
          gramsByPrinter.set(pr, (gramsByPrinter.get(pr) || 0) + (Number(item?.used_g) || 0));
          const k = `${pr}|${item?.ts || ''}|${item?.job || ''}`;
          if (seenPrintKeys.has(k)) continue;
          seenPrintKeys.add(k);
          minsByPrinter.set(pr, (minsByPrinter.get(pr) || 0) + (Number(item?.duration_min) || 0));
        }
      }

      const cardsHtml = activePrinters
        .map((p) => {
          const px = p.prefix;
          const model = models[p.modelId] || models.a1 || { overlays: {} };
          const ov = model.overlays || {};

          const pick = (domain, suffixes) => {
            for (const sfx of suffixes) {
              const id = `${domain}.${px}_${sfx}`;
              if (states[id]) return id;
            }
            return `${domain}.${px}_${suffixes[0]}`;
          };

          const resolveSns = (key, domain, suffixes) => {
            if (p[key] && states[p[key]]) return p[key];
            return pick(domain, suffixes);
          };

          const stEid = resolveSns('statusEntity', 'sensor', ['printstatus', 'print_status']);
          const progEid = resolveSns('progressEntity', 'sensor', ['printvoortgang', 'print_progress']);
          const remEid = resolveSns('remainingEntity', 'sensor', ['resterende_tijd', 'remaining_time']);
          const endEid = resolveSns('endTimeEntity', 'sensor', ['eindtijd', 'end_time']);
          const clEid = resolveSns('currentLayerEntity', 'sensor', ['huidige_laag', 'current_layer']);
          const tlEid = resolveSns('totalLayersEntity', 'sensor', ['hoeveelheid_lagen', 'total_layers']);
          const phaseEid = resolveSns('phaseEntity', 'sensor', ['huidige_fase', 'current_stage']);
          const nozTempEid = resolveSns('nozzleTempEntity', 'sensor', ['nozzle_temperatuur', 'nozzle_temperature']);
          const nozTgtEid = resolveSns('nozzleTargetEntity', 'sensor', ['doeltemperatuur_nozzle', 'target_nozzle_temperature']);
          const bedTempEid = resolveSns('bedTempEntity', 'sensor', ['bedtemperatuur', 'bed_temperature']);
          const bedTgtEid = resolveSns('bedTargetEntity', 'sensor', ['doeltemperatuur_bed', 'target_bed_temperature']);
          const chambTempEid = resolveSns('chamberTempEntity', 'sensor', ['kamertemperatuur', 'chamber_temperature']);
          const chambTgtEid = resolveSns('chamberTargetEntity', 'sensor', ['doeltemperatuur_kamer', 'target_chamber_temperature']);
          const weightEid = resolveSns('weightEntity', 'sensor', ['gewicht_van_print', 'print_weight']);
          const lightEid = resolveSns('lightEntity', 'light', ['kamerlicht', 'chamber_light']);
          const hmsEid = resolveSns('hmsEntity', 'binary_sensor', ['hms_fouten', 'hms_errors']);
          const printErrEid = resolveSns('printErrEntity', 'binary_sensor', ['printfout', 'print_error']);
          const doorEid = resolveSns('doorEntity', 'binary_sensor', ['enclosure_deur', 'door_open']);
          const nozSizeEid = resolveSns('nozzleSizeEntity', 'sensor', ['nozzle_grootte', 'nozzle_size']);
          const nozTypeEid = resolveSns('nozzleTypeEntity', 'sensor', ['nozzle_type']);
          const bedTypeEid = resolveSns('bedTypeEntity', 'sensor', ['printbed_type', 'bed_type']);
          const actNozEid = pick('sensor', ['actief_mondstuk', 'active_nozzle']);
          const airDuctEid = pick('sensor', ['luchtkanaalmodus', 'air_duct_mode']);
          const totalUsedEid = resolveSns('usageEntity', 'sensor', ['totaalgebruik', 'total_usage']);
          const skippedEid = pick('sensor', ['objecten_overgeslagen', 'skipped_objects']);
          const printableEid = pick('sensor', ['printbare_objecten', 'printable_objects']);
          const jobEid = resolveSns('jobEntity', 'sensor', ['taaknaam', 'task_name']);
          const coverEid = resolveSns('coverEntity', 'image', ['cover_afbeelding', 'cover_image']);

          const st = states[stEid]?.state || 'unknown';
          const isPrinting = ['running', 'pause', 'prepare', 'slicing'].includes(st);

          let hdrTxt = this._t('idle');
          let hdrIcon = 'mdi:play';
          if (isPrinting) {
            const remRaw = Number(states[remEid]?.state || 0);
            const remUnit = states[remEid]?.attributes?.unit_of_measurement;
            const mins = Math.round(remUnit === 'h' ? remRaw * 60 : remRaw);
            const tStr = mins >= 60 ? `${Math.floor(mins / 60)}u ${String(mins % 60).padStart(2, '0')}m` : `${mins}m`;
            const endRaw = states[endEid]?.state;
            let endStr = '';
            if (endRaw && !['unknown', 'unavailable', 'none', ''].includes(endRaw)) {
              const ed = new Date(endRaw);
              if (!Number.isNaN(ed.getTime())) {
                endStr = ` (${String(ed.getHours()).padStart(2, '0')}:${String(ed.getMinutes()).padStart(2, '0')})`;
              }
            }
            const cl = states[clEid]?.state;
            const tl = states[tlEid]?.state;
            const lStr = cl && tl && !['unknown', 'unavailable'].includes(cl) && !['unknown', 'unavailable'].includes(tl) ? ` · ${this._t('layer')} ${cl}/${tl}` : '';
            const phase = states[phaseEid]?.state;
            const phaseStr = phase && !['unknown', 'unavailable', 'idle', 'printing'].includes(phase) ? ` · ${phase.replace(/_/g, ' ')}` : '';
            hdrTxt = `${st === 'pause' ? this._t('paused') : this._t('printing')} · ${tStr}${endStr}${lStr}${phaseStr}`;
            hdrIcon = st === 'pause' ? 'mdi:pause' : 'mdi:play';
          } else if (st === 'finish') {
            hdrTxt = this._t('finished');
            hdrIcon = 'mdi:check-circle-outline';
          } else if (st === 'failed') {
            hdrTxt = this._t('failed');
            hdrIcon = 'mdi:alert-circle-outline';
          } else if (st === 'offline') {
            hdrTxt = this._t('offline');
            hdrIcon = 'mdi:printer-3d-nozzle-off-outline';
          }

          const fmtTemp = (valEid, tgtEid, emoji) => {
            const v = states[valEid]?.state;
            const t = Number(states[tgtEid]?.state || 0);
            if (!v || ['unknown', 'unavailable'].includes(v)) return `${emoji} —`;
            return t > 0 ? `${emoji} ${v}° / ${t}°C` : `${emoji} ${v} °C`;
          };

          const prog = states[progEid]?.state ?? '0';
          const weight = states[weightEid]?.state ?? '0';
          const lightOn = states[lightEid]?.state === 'on';

          const ovStyle = (pt) => (pt ? `left:${pt.left};top:${pt.top};` : 'display:none;');

          const hmsErr = states[hmsEid]?.state === 'on';
          const printErr = states[printErrEid]?.state === 'on';
          const doorOpen = model.has_door && states[doorEid]?.state === 'on';

          let alertsHtml = '';
          if (hmsErr || printErr) {
            const errEid = hmsErr ? hmsEid : printErrEid;
            alertsHtml += `
              <div class="printer-alert error" data-more-info="${escapeHtml(errEid)}">
                <ha-icon icon="mdi:alert-octagon"></ha-icon>
                <span>${hmsErr ? this._t('hms_detected') : this._t('print_err_detected')} ${this._t('tap_details')}</span>
              </div>`;
          }
          if (doorOpen) {
            alertsHtml += `
              <div class="printer-alert warn" data-more-info="${escapeHtml(doorEid)}">
                <ha-icon icon="mdi:door-open"></ha-icon>
                <span>${this._t('door_open')}</span>
              </div>`;
          }

          const nozzleSize = states[nozSizeEid]?.state;
          const nozzleTypeRaw = states[nozTypeEid]?.state || '';
          const nozzleTypeLbl = nozzleTypeRaw.includes('hardened') ? 'Hardened' : nozzleTypeRaw.includes('stainless') ? 'RVS' : nozzleTypeRaw;
          const bedType = (states[bedTypeEid]?.state || '').replace(/_/g, ' ');
          const activeNozzle = states[actNozEid]?.state;
          const airDuct = states[airDuctEid]?.state;
          const totalUsedSt = states[totalUsedEid];
          const totalUsedUom = String(totalUsedSt?.attributes?.unit_of_measurement || '').trim().toLowerCase();
          const loggedGrams =
            gramsByPrinter.get(String(p.scaleName || '').toLowerCase()) ||
            gramsByPrinter.get(String(p.shortName || '').toLowerCase()) ||
            gramsByPrinter.get(String(p.name || '').toLowerCase()) ||
            0;
          const totalUsedG =
            totalUsedUom === 'g'
              ? Number(totalUsedSt?.state || 0)
              : totalUsedUom === 'kg'
                ? Number(totalUsedSt?.state || 0) * 1000
                : loggedGrams;
          const skippedObj = Number(states[skippedEid]?.state || 0);
          const printableObj = Number(states[printableEid]?.state || 0);

          const chips = [];
          if (nozzleSize && !['unknown', 'unavailable'].includes(nozzleSize)) {
            chips.push(`<span class="hw-chip"><ha-icon icon="mdi:printer-3d-nozzle-outline"></ha-icon>${escapeHtml(nozzleSize)} mm${nozzleTypeLbl ? ` · ${escapeHtml(nozzleTypeLbl)}` : ''}</span>`);
          }
          if (bedType && bedType !== 'unknown') {
            chips.push(`<span class="hw-chip"><ha-icon icon="mdi:layers-outline"></ha-icon>${escapeHtml(bedType)}</span>`);
          }
          if (model.has_dual_nozzle && activeNozzle && activeNozzle !== 'unknown') {
            chips.push(`<span class="hw-chip"><ha-icon icon="mdi:swap-horizontal"></ha-icon>${this._t('nozzle_lbl')}: ${activeNozzle === 'left' ? this._t('left_lbl') : activeNozzle === 'right' ? this._t('right_lbl') : escapeHtml(activeNozzle)}</span>`);
          }
          if (airDuct && !['unknown', 'unavailable', 'none'].includes(airDuct)) {
            chips.push(`<span class="hw-chip"><ha-icon icon="mdi:fan"></ha-icon>${escapeHtml(airDuct)}</span>`);
          }
          const ambT = p.ambientTempEntity ? states[p.ambientTempEntity] : null;
          const ambH = p.ambientHumidityEntity ? states[p.ambientHumidityEntity] : null;
          if (ambT || ambH) {
            const parts = [];
            if (ambT && !['unknown', 'unavailable'].includes(ambT.state)) {
              const u = ambT.attributes?.unit_of_measurement || '°C';
              parts.push(`🌡️ ${ambT.state}${u}`);
            }
            if (ambH && !['unknown', 'unavailable'].includes(ambH.state)) {
              const u = ambH.attributes?.unit_of_measurement || '%';
              parts.push(`💧 ${ambH.state}${u}`);
            }
            if (parts.length) {
              const targetEid = p.ambientHumidityEntity || p.ambientTempEntity;
              chips.push(`<span class="hw-chip" style="cursor:pointer;" data-more-info="${escapeHtml(targetEid)}">${escapeHtml(parts.join(' · '))}</span>`);
            }
          }
          if (totalUsedG > 0) {
            const kgStr = totalUsedG >= 1000 ? `${(totalUsedG / 1000).toFixed(2)} kg` : `${Math.round(totalUsedG)} g`;
            chips.push(`<span class="hw-chip" title="${this._t('total_lbl')}"><ha-icon icon="mdi:counter"></ha-icon>${kgStr} ${this._t('total_lbl')}</span>`);
            if (gSettings.maintenanceKg > 0) {
              const sinceG = Math.max(0, totalUsedG - (p.lastMaintenanceG || 0));
              const sinceKg = (sinceG / 1000).toFixed(1);
              const due = sinceG >= gSettings.maintenanceKg * 1000;
              chips.push(`<span class="hw-chip ${due ? 'warn' : ''}" title="${this._t('maint_since')}"><ha-icon icon="mdi:wrench-outline"></ha-icon>${this._t('maint_chip')}: ${sinceKg}/${gSettings.maintenanceKg} kg</span>`);
            }
          }
          if (skippedObj > 0) {
            chips.push(`<span class="hw-chip warn"><ha-icon icon="mdi:cancel"></ha-icon>${skippedObj}/${printableObj} ${this._t('skipped_lbl')}</span>`);
          }

          const jobName = states[jobEid]?.state || this._t('no_job');
          const coverPic = states[coverEid]?.attributes?.entity_picture || '';

          let hasAbrasiveOnStainless = false;
          const shortPrefix = px.split('_')[0];
          const amsTypeMap = {
            none: { label: this._t('no_ams'), slots: 0 },
            ams_lite: { label: 'AMS Lite', slots: 4 },
            ams: { label: 'AMS', slots: 4 },
            ams_2_pro: { label: 'AMS 2 Pro', slots: 4 },
            ams_ht: { label: 'AMS HT', slots: 1 },
          };
          const amsCfg = amsTypeMap[p.amsType] || amsTypeMap.ams;
          const activeAmsUnits = amsCfg.slots > 0 && Array.isArray(p.amsUnits) ? p.amsUnits : [];

          const amsSectionsHtml = activeAmsUnits
            .map((amsNum) => {
              const slotArr = Array.from({ length: amsCfg.slots }, (_, idx) => idx + 1);
              const unitSlotsHtml = slotArr
                .map((slot) => {
                  const slotEid =
                    states[`sensor.bambuspool_${px}_ams_${amsNum}_slot_${slot}_spool`]
                      ? `sensor.bambuspool_${px}_ams_${amsNum}_slot_${slot}_spool`
                      : states[`sensor.bambuspool_${shortPrefix}_ams_${amsNum}_slot_${slot}_spool`]
                        ? `sensor.bambuspool_${shortPrefix}_ams_${amsNum}_slot_${slot}_spool`
                        : amsNum === 1 && states[`sensor.${shortPrefix}_ams_slot_${slot}_spool`]
                          ? `sensor.${shortPrefix}_ams_slot_${slot}_spool`
                          : amsNum === 1 && states[`sensor.${px}_ams_slot_${slot}_spool`]
                            ? `sensor.${px}_ams_slot_${slot}_spool`
                            : `input_number.ams_${px}_ams_${amsNum}_slot_${slot}_spool_id`;
                  const customTray = p.amsTrayEntities?.[`${amsNum}_${slot}`];
                  const trayEid = (customTray && states[customTray]) ? customTray : `sensor.${px}_ams_${amsNum}_tray_${slot}`;
                  const sid = Number(states[slotEid]?.state || 0);
                  const sp = sid > 0 ? lookupCachedSpool(states, sid) : null;
                  const hxRaw = sp?.attributes?.filament_color_hex;
                  const hx = hxRaw ? normalizeHex(hxRaw) : '';
                  const mat = sp?.attributes?.filament_material || '';
                  const filName = sp?.attributes?.filament_name || '';
                  const vendor = sp?.attributes?.filament_vendor_name || '';

                  if (
                    nozzleTypeRaw.includes('stainless') &&
                    sid > 0 &&
                    /\b(CF|GF)\b|CARBON|GLASS|GLOW/i.test(`${mat} ${filName}`)
                  ) {
                    hasAbrasiveOnStainless = true;
                  }

                  const traySt = states[trayEid];
                  const isActiveSlot =
                    traySt?.attributes?.active === true || traySt?.attributes?.in_extruder === true;
                  const activePrintHere = isActiveSlot && isPrinting;
                  const trayVal = String(traySt?.state || '').trim();
                  const hasUnlinkedTray =
                    sid <= 0 &&
                    traySt &&
                    traySt.attributes?.empty !== true &&
                    trayVal &&
                    !['Empty', 'unknown', 'unavailable'].includes(trayVal);

                  let subText = this._t('empty');
                  if (sid > 0) {
                    if (sp) {
                      const restG = Math.round(Number(sp.state || 0));
                      subText = `#${sid} · ${vendor} ${filName} (${mat}) — ${restG} g`;
                    } else {
                      const wg = states[slotEid]?.attributes?.weight_g ?? 0;
                      const attrFil = states[slotEid]?.attributes?.filament;
                      subText = attrFil && attrFil !== 'Empty' ? `#${sid} · ${attrFil} — ${Math.round(Number(wg))} g` : `#${sid} · ${wg} g`;
                    }
                  } else if (hasUnlinkedTray) {
                    subText = traySt.attributes?.name || trayVal;
                  }

                  const trayHx = hasUnlinkedTray
                    ? normalizeHex(traySt.attributes?.color || (Array.isArray(traySt.attributes?.cols) ? traySt.attributes.cols[0] : ''))
                    : '';
                  const cardStyle = activePrintHere
                    ? `background: color-mix(in srgb, ${hx || '#16a34a'} 34%, var(--card-background-color, #1c1c1c));`
                    : hx && sid > 0
                      ? `background: color-mix(in srgb, ${hx} 28%, var(--card-background-color, #1c1c1c)); border-color: ${hx};`
                      : trayHx
                        ? `border-color: ${trayHx};`
                        : '';
                  const iconColor = sid > 0 ? hx || '#16a34a' : trayHx || '#94a3b8';

                  return `
                    <div class="ams-slot-card ${activePrintHere ? 'active-printing' : ''}"
                         style="${cardStyle}"
                         data-slot-entity="${escapeHtml(slotEid)}"
                         data-tray-entity="${escapeHtml(trayEid)}"
                         data-slot-title="${escapeHtml(p.name)} · ${escapeHtml(amsCfg.label)}${activeAmsUnits.length > 1 ? ` ${amsNum}` : ''} Slot ${slot}">
                      <div class="ams-slot-icon" style="color:${escapeHtml(iconColor)};">
                        <ha-icon icon="mdi:printer-3d-nozzle"></ha-icon>
                        ${
                          activePrintHere
                            ? `<span class="ams-slot-badge printing"><ha-icon icon="mdi:printer-3d-nozzle-heat"></ha-icon></span>`
                            : isActiveSlot
                              ? `<span class="ams-slot-badge loaded"><ha-icon icon="mdi:check"></ha-icon></span>`
                              : ''
                        }
                      </div>
                      <div class="ams-slot-body">
                        <div class="ams-slot-title">
                          <span>Slot ${slot}</span>
                          ${activePrintHere ? `<span class="ams-use-pill">${this._t('in_use')}</span>` : isActiveSlot ? `<span class="ams-loaded-pill">${this._t('loaded')}</span>` : ''}
                          ${hasUnlinkedTray ? `<button type="button" class="ams-add-spool-btn" data-add-tray="${escapeHtml(trayEid)}" data-add-printer="${escapeHtml(`${px}_ams_${amsNum}`)}" data-add-slot="${slot}" style="margin-left:auto;border:1px solid rgba(3,169,244,0.45);background:rgba(3,169,244,0.14);color:var(--primary-color,#03a9f4);border-radius:999px;padding:1px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">+ Spoolman</button>` : ''}
                        </div>
                        <div class="ams-slot-sub">${escapeHtml(subText)}</div>
                      </div>
                    </div>`;
                })
                .join('');

              const amsCols = this._getGlobalSettings().amsColumns || 1;
              return `
                <div class="ams-heading">
                  <ha-icon icon="mdi:tray-full"></ha-icon>
                  <span>${escapeHtml(p.shortName)} ${escapeHtml(amsCfg.label)}${activeAmsUnits.length > 1 ? ` ${amsNum}` : ''} Slots</span>
                </div>
                <div class="ams-slots-grid" style="--ams-cols:${amsCols};">${unitSlotsHtml}</div>`;
            })
            .join('');

          if (hasAbrasiveOnStainless && gSettings.abrasiveCheck) {
            alertsHtml += `
              <div class="printer-alert warn" data-more-info="sensor.${escapeHtml(px)}_nozzle_type">
                <ha-icon icon="mdi:alert"></ha-icon>
                <span>Abrasief filament (CF/GF/Glow) geladen op RVS nozzle!</span>
              </div>`;
          }

          const overlaysHtml = gSettings.showPhotoOverlays
            ? `
                <span class="ov-pill" style="${ovStyle(ov.status)}" data-more-info="${escapeHtml(stEid)}">● ${escapeHtml(st)}</span>
                <span class="ov-pill" style="${ovStyle(ov.progress)}" data-more-info="${escapeHtml(progEid)}">${this._t('progress')} ${escapeHtml(prog)}%</span>
                <button class="ov-light ${lightOn ? 'on' : ''}" type="button" style="${ovStyle(ov.light)}" data-toggle-light="${escapeHtml(lightEid)}" title="Kamerlicht schakelen">
                  <ha-icon icon="${lightOn ? 'mdi:lightbulb' : 'mdi:lightbulb-outline'}"></ha-icon>
                </button>
                <span class="ov-pill" style="${ovStyle(ov.nozzle)}" data-more-info="${escapeHtml(nozTempEid)}">${escapeHtml(fmtTemp(nozTempEid, nozTgtEid, '🔥'))}</span>
                ${
                  model.has_chamber && states[chambTempEid]
                    ? `<span class="ov-pill" style="${ovStyle(ov.chamber)}" data-more-info="${escapeHtml(chambTempEid)}">${escapeHtml(fmtTemp(chambTempEid, chambTgtEid, '🌡️'))}</span>`
                    : ''
                }
                <span class="ov-pill" style="${ovStyle(ov.bed)}" data-more-info="${escapeHtml(bedTempEid)}">${escapeHtml(fmtTemp(bedTempEid, bedTgtEid, '🛏️'))}</span>
                <span class="ov-pill" style="${ovStyle(ov.weight)}" data-more-info="${escapeHtml(weightEid)}">⚖️ ${escapeHtml(weight)} g</span>
              `
            : '';

          const gSet = this._getGlobalSettings();
          const isHoriz = gSet.printerLayout === 'horizontal';
          const pMode = gSet.printerPhotoMode || 'all';
          const photoVisCls = pMode === 'none'
            ? 'hide-photo-all'
            : pMode === 'desktop'
              ? 'hide-photo-mobile'
              : pMode === 'mobile'
                ? 'hide-photo-desktop'
                : '';
          const photoHtml = `
              <div class="printer-photo-card" style="--prn-scale:${isHoriz ? '100%' : `${gSet.printerScale}%`};">
                <img src="${escapeHtml(model.image || svgFallback)}"
                     alt="${escapeHtml(p.name)}"
                     onerror="if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${escapeHtml(model.fallback_image || svgFallback)}';}else{this.src='${svgFallback}';}" />
                ${overlaysHtml}
              </div>`;
          const detailsHtml = `
              ${chips.length ? `<div class="hw-strip">${chips.join('')}</div>` : ''}
              <div class="cover-card" data-more-info="${escapeHtml(coverEid)}">
                ${
                  coverPic
                    ? `<img class="cover-thumb" src="${escapeHtml(coverPic)}" alt="Print" data-zoom-src="${escapeHtml(coverPic)}" data-zoom-title="${escapeHtml(jobName)}" />`
                    : `<div class="cover-icon-box"><ha-icon icon="mdi:file-image-outline"></ha-icon></div>`
                }
                <div class="cover-meta">
                  <div class="cover-title">${escapeHtml(jobName)}</div>
                  <div class="cover-sub">${this._t('tap_cover')}</div>
                </div>
              </div>
              ${amsSectionsHtml}`;

          const pMins =
            minsByPrinter.get(String(p.scaleName || '').toLowerCase()) ||
            minsByPrinter.get(String(p.shortName || '').toLowerCase()) ||
            minsByPrinter.get(String(p.name || '').toLowerCase()) ||
            0;
          const usageSt =
            (p.usageEntity && states[p.usageEntity]) ||
            states[`sensor.${p.prefix}_total_usage`] ||
            states[`sensor.${p.prefix}_totaalgebruik`] ||
            states[`sensor.${p.prefix}_totaal_gebruik`];
          const usageH = usageSt && Number.isFinite(Number(usageSt.state)) ? Number(usageSt.state) : null;
          const totalHrs = usageH !== null && usageH > 0 ? usageH : pMins / 60;
          const hrsTxt = `${totalHrs.toFixed(1)} ${this._t('hours_short')}`;

          const priCam = (p.cameraEntity && states[p.cameraEntity]) ? p.cameraEntity : (states[`camera.${px}_camera`] ? `camera.${px}_camera` : '');
          const extCam = (p.extraCameraEntity && states[p.extraCameraEntity]) ? p.extraCameraEntity : '';
          const camList = [
            priCam ? { eid: priCam, lbl: this._t('cam_primary') } : null,
            extCam && extCam !== priCam ? { eid: extCam, lbl: this._t('cam_extra') } : null,
          ].filter(Boolean);

          return `
            <div class="printer-col ${isHoriz ? 'horiz-card' : ''} ${photoVisCls}">
              <div class="printer-hdr">
                <span class="printer-hdr-left">
                  <ha-icon icon="mdi:printer-3d"></ha-icon>
                  <span>${escapeHtml(p.name)}</span>
                  <span style="font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(148,163,184,0.16);color:var(--secondary-text-color);white-space:nowrap;">${escapeHtml(hrsTxt)}</span>
                  ${
                    camList.length
                      ? `<button type="button" class="cam-open-btn" style="height:24px;padding:0 8px;display:inline-flex;align-items:center;gap:4px;border-radius:7px;border:1px solid rgba(148,163,184,0.35);background:rgba(148,163,184,0.12);color:var(--primary-text-color,#0f172a);font:inherit;font-size:11px;font-weight:600;cursor:pointer;" data-open-cam='${escapeHtml(JSON.stringify({ name: p.name, cams: camList }))}' title="${escapeHtml(this._t('cam_btn_tip'))}"><ha-icon icon="mdi:cctv" style="--mdc-icon-size:14px;"></ha-icon>${camList.length > 1 ? `<span>${camList.length}</span>` : ''}</button>`
                      : ''
                  }
                </span>
                <span class="printer-hdr-right">
                  <ha-icon icon="${escapeHtml(hdrIcon)}"></ha-icon>
                  <span>${escapeHtml(hdrTxt)}</span>
                </span>
              </div>
              ${alertsHtml}
              ${
                isHoriz
                  ? `<div class="printer-horiz-body" style="--prn-scale-num:${(gSet.printerScale / 100).toFixed(2)};">${photoHtml}<div class="printer-horiz-side">${detailsHtml}</div></div>`
                  : `${photoHtml}${detailsHtml}`
              }
            </div>`;
        })
        .join('');

      const gGrid = this._getGlobalSettings();
      const gridCols = gGrid.printerLayout === 'horizontal' ? 1 : (gGrid.printerColumns || 2);
      const gridClass = gGrid.printerLayout === 'horizontal'
        ? 'horiz'
        : (activePrinters.length === 1 && gridCols <= 2 ? 'single' : '');
      pane.innerHTML = `<div class="printers-grid ${gridClass}" style="--prn-cols:${gridCols};">${cardsHtml}</div>`;

      pane.querySelectorAll('[data-more-info]').forEach((el) => {
        el.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const eid = el.getAttribute('data-more-info');
          if (eid) this._openMoreInfo(eid);
        });
      });
      pane.querySelectorAll('[data-toggle-light]').forEach((btn) => {
        btn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          const eid = btn.getAttribute('data-toggle-light');
          if (eid && this._hass) {
            await this._hass.callService('light', 'toggle', { entity_id: eid });
          }
        });
      });
      pane.querySelectorAll('[data-open-cam]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          try {
            const d = JSON.parse(btn.getAttribute('data-open-cam') || '{}');
            this._openCameraModal(d.name || '', d.cams || []);
          } catch (_e) {}
        });
      });
      pane.querySelectorAll('[data-zoom-src]').forEach((img) => {
        img.addEventListener('click', (ev) => {
          ev.stopPropagation();
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_image: {
                  src: img.getAttribute('data-zoom-src'),
                  title: img.getAttribute('data-zoom-title') || '',
                },
              },
            })
          );
        });
      });
      pane.querySelectorAll('.ams-add-spool-btn').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const detail = {
            tray: btn.getAttribute('data-add-tray'),
            assignPrinter: btn.getAttribute('data-add-printer'),
            assignSlot: Number(btn.getAttribute('data-add-slot') || 0),
          };
          window.__bambuspoolPendingAddSpool = detail;
          if (typeof this._switchTab === 'function') this._switchTab('filaments');
          window.dispatchEvent(new CustomEvent('bambuspool-open-add-spool', { detail }));
        });
      });
      pane.querySelectorAll('.ams-slot-card').forEach((card) => {
        card.addEventListener('click', () => {
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_detail: {
                  slot_entity: card.getAttribute('data-slot-entity'),
                  tray_entity: card.getAttribute('data-tray-entity'),
                  title: card.getAttribute('data-slot-title') || 'AMS Slot',
                },
              },
            })
          );
        });
      });
    }

    async _syncBackend(subtopic, payload, retain = false) {
      if (this._hass && typeof this._hass.callWS === 'function') {
        try {
          await this._hass.callWS({ type: 'bambuspool/sync', subtopic, payload, retain });
          return;
        } catch (_e) {}
      }
      if (this._hass?.states && Object.keys(this._hass.states).length) {
        try {
          await this._hass.callService('mqtt', 'publish', {
            topic: `spoolmanscale/${subtopic}`,
            retain,
            payload: JSON.stringify(payload),
          });
        } catch (_e) {}
      }
    }

    _renderStatusPills() {
      if (!this._hass) return;
      const root = this._settingsShadow;
      if (root) {
        const s = this._hass.states || {};
        const sp = s['binary_sensor.bambuspool_server_online'] || s['binary_sensor.spoolman_server_online'];
        const spIcon = root.getElementById('icon-spoolman');
        const spPill = root.getElementById('pill-spoolman');
        const spTxt = root.getElementById('txt-spoolman');
        const gSettings = this._getGlobalSettings();
        if (spIcon && spPill) {
          const isOn = sp?.state === 'on';
          const isKnown = sp && sp.state !== 'unavailable' && sp.state !== 'unknown';
          spIcon.setAttribute('icon', isOn ? 'mdi:link' : 'mdi:link-off');
          spIcon.className = isKnown ? (isOn ? 'on' : 'off') : 'unknown';
          if (spTxt) spTxt.textContent = isKnown ? (isOn ? this._t('connected') : this._t('offline')) : this._t('unknown');
          spPill.href = gSettings.spoolmanUrl;
          spPill.title = isOn ? `Spoolman Online (${gSettings.spoolmanUrl}) — ${this._t('click_open')}` : 'Spoolman Offline';
        }

        const sc = s['binary_sensor.bambuspool_scale_online'] || s['binary_sensor.spoolmanscale_online'];
        const tel = s['sensor.bambuspool_telemetry'] || s['sensor.spoolmanscale_telemetry'];
        const scIcon = root.getElementById('icon-scale');
        const scPill = root.getElementById('pill-scale');
        const scTxt = root.getElementById('txt-scale');
        if (scIcon && scPill) {
          const isOn = sc?.state === 'on';
          const isKnown = sc && sc.state !== 'unavailable' && sc.state !== 'unknown';
          scIcon.setAttribute('icon', isOn ? 'mdi:link' : 'mdi:link-off');
          scIcon.className = isKnown ? (isOn ? 'on' : 'off') : 'unknown';
          if (scTxt) scTxt.textContent = isKnown ? (isOn ? this._t('connected') : this._t('offline')) : this._t('unknown');

          const ip = gSettings.scaleHost || tel?.attributes?.ip;
          if (ip) {
            scPill.href = ip.startsWith('http') ? ip : `http://${ip}`;
          } else {
            scPill.href = '#';
          }

          if (isOn) {
            const w = Number(tel?.state);
            const sid = Number(tel?.attributes?.spool_id);
            const rssi = tel?.attributes?.rssi ? ` · Wi-Fi: ${tel.attributes.rssi} dBm` : '';
            const weightInfo = sid > 0 && Number.isFinite(w) ? ` · #${sid} (${Math.round(w)} g)` : '';
            scPill.title = `${ip ? `http://${ip}` : this._t('scale_online')}${weightInfo}${rssi} — ${this._t('click_open')}`;
          } else {
            scPill.title = ip ? `${this._t('scale_offline')} (${ip})` : this._t('scale_offline');
          }
        }

        const blIcon = root.getElementById('icon-bambu');
        const blTxt = root.getElementById('txt-bambu');
        const blPill = root.getElementById('pill-bambu');
        if (blIcon && blTxt && blPill) {
          const hasComp = Array.isArray(this._hass.config?.components) && this._hass.config.components.includes('bambu_lab');
          const prns = this._discoverPrinters();
          const isOk = prns.length > 0;
          blIcon.setAttribute('icon', isOk ? 'mdi:link' : hasComp ? 'mdi:alert-circle-outline' : 'mdi:link-off');
          blIcon.className = isOk ? 'on' : hasComp ? 'unknown' : 'off';
          blTxt.textContent = isOk
            ? this._t('installed')
            : hasComp
              ? this._t('no_printers')
              : this._t('not_installed');
          blPill.title = isOk
            ? `${prns.length} ${this._t('bambu_found')} — ${this._t('click_open')}`
            : 'Home Assistant Integrations (Bambu Lab)';
        }
      }

      this._refreshSettingsMqttFeed();
    }

    _closeSettingsModal() {
      const existing = document.getElementById('spoolman-settings-modal-host');
      if (existing) existing.remove();
      if (window.__spoolSettingsEsc) {
        window.removeEventListener('keydown', window.__spoolSettingsEsc);
        window.__spoolSettingsEsc = null;
      }
      this._settingsShadow = null;
    }

    _refreshSettingsMqttFeed() {
      if (!this._settingsShadow || !this._hass) return;
      const listEl = this._settingsShadow.getElementById('mqtt-feed-list');
      if (!listEl) return;
      const msgs = (this._hass.states?.['sensor.bambuspool_mqtt_feed'] || this._hass.states?.['sensor.spoolmanscale_mqtt_feed'])?.attributes?.messages;
      if (!Array.isArray(msgs) || !msgs.length) {
        listEl.innerHTML = `<div class="mqtt-empty">${this._t('waiting_mqtt')} <code>spoolmanscale/#</code>...</div>`;
        return;
      }

      if (!this._collapsedMqttNodes) this._collapsedMqttNodes = new Set();

      const root = { children: {}, items: [] };
      for (const m of msgs) {
        const parts = String(m.topic || 'unknown').split('/').filter(Boolean);
        let cur = root;
        for (let i = 0; i < parts.length; i++) {
          const seg = parts[i];
          if (!cur.children[seg]) {
            cur.children[seg] = { name: seg, path: parts.slice(0, i + 1).join('/'), children: {}, items: [] };
          }
          cur = cur.children[seg];
        }
        cur.items.push(m);
      }

      const formatPayload = (raw) => {
        const str = String(raw ?? '');
        try {
          const parsed = JSON.parse(str);
          if (parsed && typeof parsed === 'object') {
            return JSON.stringify(parsed, null, 2);
          }
        } catch (_e) {}
        return str;
      };

      const renderNode = (node) => {
        const childKeys = Object.keys(node.children).sort();
        const leafHtml = node.items.length
          ? node.items
              .slice(0, 3)
              .map(
                (m) => `
                <div class="mqtt-leaf">
                  <div class="mqtt-top">
                    <span class="mqtt-topic">${escapeHtml(node.name || m.topic)}</span>
                    <span class="mqtt-ts">${escapeHtml(m.ts)}</span>
                  </div>
                  <pre class="mqtt-payload">${escapeHtml(formatPayload(m.payload))}</pre>
                </div>`
              )
              .join('')
          : '';

        if (!childKeys.length) {
          return leafHtml;
        }

        const isOpen = !this._collapsedMqttNodes.has(node.path);
        const childrenHtml = childKeys.map((k) => renderNode(node.children[k])).join('');
        if (!node.path) {
          return `<div class="mqtt-tree-root">${childrenHtml}${leafHtml}</div>`;
        }
        return `
          <details class="mqtt-tree-group" data-mqtt-path="${escapeHtml(node.path)}" ${isOpen ? 'open' : ''}>
            <summary class="mqtt-node-summary">
              <span>${escapeHtml(node.name)}</span>
              <span class="mqtt-count">${childKeys.length + node.items.length}</span>
            </summary>
            ${leafHtml}
            ${childrenHtml}
          </details>`;
      };

      listEl.innerHTML = renderNode(root);
      listEl.querySelectorAll('details[data-mqtt-path]').forEach((det) => {
        det.addEventListener('toggle', () => {
          const p = det.getAttribute('data-mqtt-path');
          if (!p) return;
          if (det.open) this._collapsedMqttNodes.delete(p);
          else this._collapsedMqttNodes.add(p);
        });
      });
    }

    _openSettingsModal() {
      this._closeSettingsModal();
      const s = this._hass?.states || {};
      const gSettings = this._getGlobalSettings();
      const lowStockOn = s['input_boolean.spoolmanscale_notify_low_stock']
        ? s['input_boolean.spoolmanscale_notify_low_stock'].state === 'on'
        : gSettings.notifyLowStock;
      const insuffOn = s['input_boolean.spoolmanscale_notify_insufficient_filament']
        ? s['input_boolean.spoolmanscale_notify_insufficient_filament'].state === 'on'
        : gSettings.notifyInsufficient;
      const deductFailOn = s['input_boolean.spoolmanscale_deduct_on_fail']
        ? s['input_boolean.spoolmanscale_deduct_on_fail'].state === 'on'
        : gSettings.deductOnFail;
      const lowG = Number(s['input_number.spoolmanscale_low_stock_g']?.state ?? gSettings.lowStockG ?? 100);
      const notifySvc = s['input_text.spoolmanscale_notify_service']?.state || gSettings.notifyServices || '';
      const configuredPrinters = this._getConfiguredPrinters();
      const haCurrency = this._hass?.config?.currency || 'EUR';
      const dbModels = this._printersDb?.models || {};
      const modelOptionsHtml = (selectedModel) =>
        Object.values(dbModels)
          .map(
            (m) =>
              `<option value="${escapeHtml(m.id)}" ${m.id === selectedModel ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
          )
          .join('');
      const amsTypeLblMap = {
        none: this._t('no_ams_ext'),
        ams_lite: 'AMS Lite',
        ams: 'AMS',
        ams_2_pro: 'AMS 2 Pro',
        ams_ht: 'AMS HT',
      };
      const unitModelLabel = (p, u) => {
        const base = amsTypeLblMap[p.amsType || 'ams'] || 'AMS';
        const multi = (p.detectedAmsUnits || [1]).length > 1;
        return multi ? `${base} ${u}` : base;
      };
      const amsTypeOptionsHtml = (selectedAms) => {
        const opts = [
          ['none', this._t('no_ams_ext')],
          ['ams_lite', 'AMS Lite (4 slots)'],
          ['ams', 'AMS (4 slots)'],
          ['ams_2_pro', 'AMS 2 Pro (4 slots)'],
          ['ams_ht', 'AMS HT (1 slot)'],
        ];
        return opts
          .map(([val, lbl]) => `<option value="${val}" ${val === selectedAms ? 'selected' : ''}>${lbl}</option>`)
          .join('');
      };
      const allDomainEntities = (domains) =>
        Object.keys(s).filter((k) => domains.some((d) => k.startsWith(`${d}.`))).sort();
      const detectedAmsPrefixes = [...new Set(
        Object.keys(s)
          .map((k) => k.match(/^sensor\.(.+?)_tray_\d+$/)?.[1])
          .filter(Boolean)
      )].sort();
      const printerSensorOpts = (prefix, domains, autoCandidates, curVal, isAmsTray = false) => {
        const allDom = allDomainEntities(domains);
        const prnKeys = allDom.filter((k) => domains.some((d) => k.startsWith(`${d}.${prefix}_`)));
        const prnSet = new Set(prnKeys);
        const amsKeys = isAmsTray ? allDom.filter((k) => !prnSet.has(k) && /(?:ams|tray)/i.test(k)) : [];
        const amsSet = new Set(amsKeys);
        const otherKeys = allDom.filter((k) => !prnSet.has(k) && !amsSet.has(k));
        const autoMatch = autoCandidates.map((c) => prnKeys.find((k) => k.endsWith(`_${c}`))).find(Boolean) || '';
        const autoLbl = autoMatch ? `${this._t('prn_sns_auto')} (${autoMatch.replace(/^[^.]+\./, '')})` : this._t('prn_sns_auto');
        const mkOpts = (arr) => arr.map((k) => `<option value="${escapeHtml(k)}" ${curVal === k ? 'selected' : ''}>${escapeHtml(k)}</option>`).join('');
        let html = `<option value="" ${!curVal ? 'selected' : ''}>${escapeHtml(autoLbl)}</option>`;
        if (prnKeys.length) html += `<optgroup label="${escapeHtml(this._t('sns_grp_printer'))}">${mkOpts(prnKeys)}</optgroup>`;
        if (amsKeys.length) html += `<optgroup label="${escapeHtml(this._t('sns_grp_ams'))}">${mkOpts(amsKeys)}</optgroup>`;
        if (otherKeys.length) html += `<optgroup label="${escapeHtml(this._t('sns_grp_other'))}">${mkOpts(otherKeys)}</optgroup>`;
        return html;
      };
      const amsPrefixOpts = (curAmsPx) =>
        `<option value="" ${!curAmsPx ? 'selected' : ''}>${escapeHtml(this._t('ams_dev_auto'))}</option>` +
        detectedAmsPrefixes.map((ap) => `<option value="${escapeHtml(ap)}" ${curAmsPx === ap ? 'selected' : ''}>${escapeHtml(ap)}</option>`).join('');
      const printersSettingsHtml = configuredPrinters.length
        ? configuredPrinters
            .map(
              (p) => `
              <div class="printer-cfg-row" data-printer-prefix="${escapeHtml(p.prefix)}">
                <div class="printer-cfg-top">
                  <label class="printer-cfg-toggle">
                    <input type="checkbox" class="inp-prn-en" ${p.enabled ? 'checked' : ''} />
                    <span class="printer-cfg-title">${escapeHtml(p.name)}</span>
                  </label>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--secondary-text-color);cursor:pointer;" title="${this._t('color_lbl')}">
                      <span>${this._t('color_lbl')}</span>
                      <input type="color" class="inp-prn-color" value="${escapeHtml(p.color || '#2563EB')}" style="width:28px;height:24px;padding:0;border:1px solid rgba(148,163,184,0.35);border-radius:6px;background:transparent;cursor:pointer;" />
                    </label>
                    <span class="printer-cfg-sub">${escapeHtml(p.serial || p.prefix)}</span>
                  </div>
                </div>
                <div class="printer-cfg-fields">
                  <div class="printer-cfg-field">
                    <span class="printer-cfg-lbl">${this._t('dash_name')}</span>
                    <input type="text" class="input-txt inp-prn-name" value="${escapeHtml(p.name)}" placeholder="${this._t('dash_name')}" />
                  </div>
                  <div class="printer-cfg-field">
                    <span class="printer-cfg-lbl">${this._t('scale_name')}</span>
                    <input type="text" class="input-txt inp-prn-scale" value="${escapeHtml(p.scaleName || p.shortName)}" placeholder="A1 / X2D" maxlength="20" />
                  </div>
                  <div class="printer-cfg-field">
                    <span class="printer-cfg-lbl">Model</span>
                    <select class="input-txt inp-prn-model">${modelOptionsHtml(p.modelId)}</select>
                  </div>
                  <div class="printer-cfg-field">
                    <span class="printer-cfg-lbl">AMS Type</span>
                    <select class="input-txt inp-prn-ams-type">${amsTypeOptionsHtml(p.amsType || 'ams')}</select>
                  </div>
                </div>
                <div class="printer-cfg-ams-units">
                  <span class="printer-cfg-lbl">${this._t('active_ams_units')}</span>
                  ${(p.detectedAmsUnits || [1])
                    .map(
                      (u) => `
                      <label class="ams-unit-chk">
                        <input type="checkbox" class="inp-prn-ams-unit" value="${u}" ${(p.amsUnits || [1]).includes(u) ? 'checked' : ''} />
                        <span>${escapeHtml(unitModelLabel(p, u))}</span>
                      </label>`
                    )
                    .join('')}
                  <div style="display:flex;gap:8px;margin-left:auto;">
                    ${
                      gSettings.maintenanceKg > 0
                        ? `<button type="button" class="maint-reset-btn" data-maint-prefix="${escapeHtml(p.prefix)}" data-maint-g="${Number(p.lastMaintenanceG || 0)}" title="${this._t('maint_reset_tip')}">${this._t('maint_reset')}</button>`
                        : ''
                    }
                    ${
                      gSettings.enableAdvancedOptions
                        ? `<button type="button" class="prn-del-btn" data-del-prefix="${escapeHtml(p.prefix)}" data-del-name="${escapeHtml(p.name)}" style="height:28px;padding:0 10px;border-radius:8px;border:1px solid rgba(239,68,68,0.35);background:rgba(239,68,68,0.1);color:#ef4444;font:inherit;font-size:12px;font-weight:700;cursor:pointer;">${this._t('del_btn')}</button>`
                        : ''
                    }
                  </div>
                </div>
                <details style="margin-top:8px;">
                  <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--secondary-text-color);">${escapeHtml(this._t('sec_prn_sensors'))} (${PRINTER_SENSOR_DEFS.length + ((p.detectedAmsUnits || [1]).length * (p.amsType === 'ams_ht' ? 1 : 4))})</summary>
                  <div class="printer-cfg-fields" style="margin-top:8px;">
                    ${PRINTER_SENSOR_DEFS.map((sd) => `
                      <div class="printer-cfg-field">
                        <span class="printer-cfg-lbl">${escapeHtml(this._t(sd.lbl))}</span>
                        <select class="input-txt inp-prn-sns" data-skey="${sd.key}">${printerSensorOpts(p.prefix, sd.dom, sd.auto, p[sd.key])}</select>
                      </div>
                    `).join('')}
                    ${(p.detectedAmsUnits || [1]).flatMap((u) => {
                      const cnt = p.amsType === 'ams_ht' ? 1 : 4;
                      const curAmsPx = p.amsPrefixes?.[String(u)] || '';
                      const uLbl = unitModelLabel(p, u);
                      const amsPicker = `
                        <div class="printer-cfg-field" style="grid-column:1 / -1;">
                          <span class="printer-cfg-lbl">${escapeHtml(uLbl)} · ${escapeHtml(this._t('ams_dev_lbl'))}</span>
                          <select class="input-txt inp-prn-ams-prefix" data-ams-unit="${u}">${amsPrefixOpts(curAmsPx)}</select>
                        </div>`;
                      const slotFields = Array.from({ length: cnt }, (_, i) => i + 1).map((sl) => {
                        const tKey = `${u}_${sl}`;
                        const curT = p.amsTrayEntities?.[tKey] || '';
                        return `
                          <div class="printer-cfg-field">
                            <span class="printer-cfg-lbl">${escapeHtml(uLbl)} · Slot ${sl}</span>
                            <select class="input-txt inp-prn-ams-tray" data-tkey="${tKey}">${printerSensorOpts(p.prefix, ['sensor'], [`ams_${u}_tray_${sl}`], curT, true)}</select>
                          </div>`;
                      });
                      return [amsPicker, ...slotFields];
                    }).join('')}
                  </div>
                </details>
                ${
                  gSettings.enableAdvancedOptions
                    ? `<details class="prn-devmode-details" style="margin-top:8px;">
                  <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--secondary-text-color);">Developer Mode (LAN MQTT)</summary>
                  <div class="printer-cfg-fields" style="margin-top:8px;">
                    <label class="ams-unit-chk" style="grid-column:1 / -1;">
                      <input type="checkbox" class="inp-prn-devmode-en" ${p.devmode_enabled ? 'checked' : ''} />
                      <span>Developer Mode (LAN MQTT) inschakelen</span>
                    </label>
                    <div class="printer-cfg-field">
                      <span class="printer-cfg-lbl">LAN IP / Host</span>
                      <input type="text" class="input-txt inp-prn-devmode-host" value="${escapeHtml(p.devmode_host || '')}" placeholder="192.168.0.x" />
                    </div>
                    <div class="printer-cfg-field">
                      <span class="printer-cfg-lbl">MQTT Port (TLS)</span>
                      <input type="number" class="input-txt inp-prn-devmode-port" value="${Number(p.devmode_port || 8883)}" />
                    </div>
                    <div class="printer-cfg-field">
                      <span class="printer-cfg-lbl">Access Code</span>
                      <input type="password" class="input-txt inp-prn-devmode-code" value="${escapeHtml(p.devmode_access_code || '')}" placeholder="00000000" />
                    </div>
                    <label class="ams-unit-chk">
                      <input type="checkbox" class="inp-prn-devmode-auto" ${p.devmode_auto_sync ? 'checked' : ''} />
                      <span>Auto-sync bij laden in AMS</span>
                    </label>
                    <label class="ams-unit-chk">
                      <input type="checkbox" class="inp-prn-devmode-rfid" ${p.devmode_skip_rfid !== false ? 'checked' : ''} />
                      <span>Bambu RFID-slots overslaan</span>
                    </label>
                  </div>
                </details>`
                    : ''
                }
              </div>`
            )
            .join('')
        : `<div class="mqtt-empty">${this._t('no_printers_detected')}</div>`;
      const deletedPrintersList = this._getDeletedPrinters();
      const deletedPrintersHtml = deletedPrintersList.length
        ? `<div class="section-title" style="margin-top:16px;">${this._t('del_sec_title')}</div>
           <div class="setting-card">
             ${deletedPrintersList
               .map((dp) => {
                 const remMs = Math.max(0, Number(dp.expiresAt || 0) - Date.now());
                 const remH = Math.floor(remMs / 3600000);
                 const remM = Math.floor((remMs % 3600000) / 60000);
                 return `
                   <div class="row">
                     <div>
                       <div style="font-weight:700;font-size:13px;">${escapeHtml(dp.name || dp.prefix)}</div>
                       <div style="font-size:11.5px;color:var(--secondary-text-color);">${remH}h ${String(remM).padStart(2, '0')}m ${this._t('rem_48h')}</div>
                     </div>
                     <button type="button" class="test-btn prn-restore-btn" data-restore-prefix="${escapeHtml(dp.prefix)}">${this._t('restore_btn')}</button>
                   </div>`;
               })
               .join('')}
           </div>`
        : '';

      const host = document.createElement('div');
      host.id = 'spoolman-settings-modal-host';
      const shadow = host.attachShadow({ mode: 'open' });
      this._settingsShadow = shadow;

      shadow.innerHTML = `
        <style>
          :host {
            all: initial;
            position: fixed;
            inset: 0;
            z-index: 99999;
            font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, -apple-system, sans-serif);
          }
          .backdrop {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.58);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            box-sizing: border-box;
          }
          .dialog {
            width: 100%;
            max-width: min(1040px, 95vw);
            max-height: 92vh;
            box-sizing: border-box;
            background: var(--card-background-color, #ffffff);
            color: var(--primary-text-color, #0f172a);
            border-radius: 22px;
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
            border: 1px solid rgba(148, 163, 184, 0.25);
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }
          .hdr {
            background: #0f172a;
            color: #ffffff;
            padding: 16px 22px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
          }
          .hdr-title { font-size: 18px; font-weight: 700; }
          .hdr-sub { font-size: 12.5px; opacity: 0.78; margin-top: 2px; }
          .close-btn {
            appearance: none;
            border: none;
            background: rgba(255, 255, 255, 0.16);
            color: #ffffff;
            width: 34px;
            height: 34px;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            flex-shrink: 0;
          }
          .section-title {
            font-size: 11.5px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--secondary-text-color, #64748b);
            font-weight: 700;
            margin-bottom: 8px;
          }
          .setting-card {
            background: rgba(148, 163, 184, 0.08);
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 14px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
          }
          .row label { font-size: 13.5px; font-weight: 600; }
          .input-num, .input-txt {
            padding: 7px 10px;
            border-radius: 9px;
            border: 1px solid rgba(148, 163, 184, 0.35);
            background: var(--card-background-color, #ffffff);
            color: var(--primary-text-color, #0f172a);
            font-size: 13.5px;
            font-family: inherit;
          }
          .input-num { width: 88px; text-align: right; }
          .ms-wrap { position: relative; width: min(260px, 100%); }
          .ms-trigger {
            width: 100%;
            box-sizing: border-box;
            padding: 7px 10px;
            border-radius: 9px;
            border: 1px solid rgba(148, 163, 184, 0.35);
            background: var(--card-background-color, #ffffff);
            color: var(--primary-text-color, #0f172a);
            font-size: 13px;
            font-family: inherit;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            text-align: left;
          }
          .ms-trigger-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .ms-menu {
            display: none;
            position: absolute;
            right: 0;
            top: calc(100% + 4px);
            width: 100%;
            min-width: 240px;
            max-height: 190px;
            overflow-y: auto;
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.35);
            border-radius: 10px;
            box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22);
            z-index: 20;
            padding: 6px;
          }
          .ms-menu.open { display: flex; flex-direction: column; gap: 2px; }
          .ms-opt {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 8px;
            border-radius: 7px;
            font-size: 12.5px;
            cursor: pointer;
          }
          .ms-opt:hover { background: rgba(148, 163, 184, 0.14); }
          .save-btn {
            appearance: none;
            border: none;
            background: var(--primary-color, #03a9f4);
            color: #ffffff;
            padding: 9px 16px;
            border-radius: 10px;
            font-size: 13.5px;
            font-weight: 600;
            cursor: pointer;
          }
          .test-btn {
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.35);
            background: rgba(148, 163, 184, 0.14);
            color: var(--primary-text-color, #0f172a);
            padding: 9px 14px;
            border-radius: 10px;
            font-size: 13.5px;
            font-weight: 600;
            cursor: pointer;
          }
          .btn-group { display: flex; align-items: center; gap: 8px; }
          .save-msg { font-size: 12.5px; color: #22c55e; font-weight: 600; }
          .mqtt-list {
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-height: 460px;
            overflow-y: auto;
            background: #0b1120;
            color: #e2e8f0;
            border-radius: 14px;
            padding: 12px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 11.5px;
          }
          .mqtt-tree-group {
            margin-left: 10px;
            border-left: 1px dashed rgba(148, 163, 184, 0.25);
            padding-left: 8px;
          }
          .mqtt-tree-root > .mqtt-tree-group { margin-left: 0; border-left: none; padding-left: 0; }
          .mqtt-node-summary {
            cursor: pointer;
            list-style: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 3px 4px;
            border-radius: 6px;
            color: #7dd3fc;
            font-weight: 700;
            user-select: none;
          }
          .mqtt-node-summary:hover { background: rgba(148, 163, 184, 0.12); }
          .mqtt-leaf {
            margin: 4px 0 6px 10px;
            padding: 6px 8px;
            border-radius: 8px;
            background: rgba(30, 41, 59, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.16);
          }
          .mqtt-top { display: flex; justify-content: space-between; gap: 10px; font-size: 11px; }
          .mqtt-topic { color: #38bdf8; font-weight: 700; }
          .mqtt-ts { color: #94a3b8; white-space: nowrap; }
          .mqtt-payload { font-size: 11px; color: #cbd5e1; margin: 4px 0 0; white-space: pre-wrap; word-break: break-word; }
          .mqtt-count { font-size: 10px; color: #94a3b8; font-weight: 500; }
          .mqtt-empty { font-size: 12px; color: #94a3b8; text-align: center; padding: 14px 0; }
          .printer-cfg-row {
            padding: 10px 12px;
            border-radius: 12px;
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.22);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .printer-cfg-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
          .printer-cfg-toggle { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13.5px; font-weight: 700; }
          .printer-cfg-sub { font-size: 11px; color: var(--secondary-text-color, #64748b); font-family: monospace; }
          .printer-cfg-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .printer-cfg-ams-units { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; padding-top: 2px; }
          .ams-unit-chk { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; cursor: pointer; }
          @media (max-width: 560px) { .printer-cfg-fields { grid-template-columns: 1fr; } }
          .printer-cfg-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
          .printer-cfg-lbl { font-size: 10.5px; font-weight: 600; color: var(--secondary-text-color, #64748b); }
          .printer-cfg-field .input-txt { width: 100%; min-width: 0; box-sizing: border-box; }
          .maint-reset-btn {
            margin-left: auto;
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.35);
            background: rgba(148, 163, 184, 0.12);
            color: var(--primary-text-color, #0f172a);
            padding: 3px 9px;
            border-radius: 7px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
          }
          .maint-reset-btn:hover { background: rgba(59, 130, 246, 0.14); border-color: #3b82f6; }
          .settings-shell { display: flex; flex: 1; min-height: 0; overflow: hidden; }
          .settings-nav {
            width: 215px;
            flex-shrink: 0;
            background: rgba(148, 163, 184, 0.06);
            border-right: 1px solid rgba(148, 163, 184, 0.2);
            padding: 14px 10px;
            display: flex;
            flex-direction: column;
            gap: 5px;
            overflow-y: auto;
          }
          .snav-btn {
            appearance: none;
            border: none;
            background: transparent;
            color: var(--secondary-text-color, #64748b);
            padding: 10px 12px;
            border-radius: 11px;
            font-size: 13px;
            font-weight: 600;
            font-family: inherit;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 9px;
            text-align: left;
            transition: background 120ms ease, color 120ms ease;
          }
          .snav-btn:hover { background: rgba(148, 163, 184, 0.14); color: var(--primary-text-color, #0f172a); }
          .snav-btn.active { background: var(--primary-color, #03a9f4); color: #ffffff; }
          .snav-btn ha-icon { --mdc-icon-size: 18px; flex-shrink: 0; }
          .settings-main { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow: hidden; }
          .settings-scroll { flex: 1; overflow-y: auto; padding: 18px 22px; }
          .stab-pane { display: none; flex-direction: column; gap: 14px; }
          .stab-pane.active { display: flex; }
          .settings-footer {
            border-top: 1px solid rgba(148, 163, 184, 0.2);
            padding: 12px 22px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            flex-wrap: wrap;
            background: var(--card-background-color, #ffffff);
          }
          .status-pill {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 14px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            color: var(--primary-text-color, #0f172a);
            background: var(--card-background-color, #ffffff);
            border: 1px solid rgba(148, 163, 184, 0.3);
            transition: transform 120ms ease, background 120ms ease;
          }
          .status-pill:hover { transform: translateY(-1px); background: rgba(148, 163, 184, 0.14); }
          .status-pill ha-icon { --mdc-icon-size: 18px; }
          .status-pill ha-icon.on { color: #22c55e; }
          .status-pill ha-icon.off { color: #ef4444; }
          .status-pill ha-icon.unknown { color: #94a3b8; }
          @media (max-width: 720px) {
            .settings-shell { flex-direction: column; }
            .settings-nav {
              width: 100%;
              flex-direction: row;
              overflow-x: auto;
              border-right: none;
              border-bottom: 1px solid rgba(148, 163, 184, 0.2);
              padding: 8px 10px;
              box-sizing: border-box;
            }
            .snav-btn { white-space: nowrap; padding: 8px 11px; font-size: 12.5px; }
            .settings-scroll { padding: 14px; }
            .settings-footer { padding: 10px 14px; }
          }
        </style>
        <div class="backdrop">
          <div class="dialog" role="dialog" aria-modal="true">
            <div class="hdr">
              <div>
                <div class="hdr-title">${this._t('settings_title')}</div>
                <div class="hdr-sub">${this._t('settings_sub')}</div>
              </div>
              <button class="close-btn" type="button" aria-label="${this._t('close_lbl')}">&times;</button>
            </div>
            <div class="settings-shell">
              <div class="settings-nav" role="tablist">
                <button class="snav-btn active" data-stab="connection" type="button">
                  <ha-icon icon="mdi:connection"></ha-icon>
                  <span>${this._t('nav_connection')}</span>
                </button>
                <button class="snav-btn" data-stab="appearance" type="button">
                  <ha-icon icon="mdi:palette-outline"></ha-icon>
                  <span>${this._t('nav_appearance')}</span>
                </button>
                <button class="snav-btn" data-stab="printers" type="button">
                  <ha-icon icon="mdi:printer-3d"></ha-icon>
                  <span>${this._t('tab_printers')}</span>
                </button>
                <button class="snav-btn" data-stab="notifications" type="button">
                  <ha-icon icon="mdi:bell-outline"></ha-icon>
                  <span>${this._t('nav_notifications')}</span>
                </button>
                <button class="snav-btn" data-stab="mqtt" type="button">
                  <ha-icon icon="mdi:transit-connection-variant"></ha-icon>
                  <span>${this._t('nav_mqtt')}</span>
                </button>
                <button class="snav-btn" data-stab="diagnostics" type="button">
                  <ha-icon icon="mdi:help-circle-outline"></ha-icon>
                  <span>${this._t('nav_help')}</span>
                </button>
              </div>
              <div class="settings-main">
                <div class="settings-scroll">
                  <div class="stab-pane" data-spane="printers">
                    <div class="section-title">${this._t('sec_printers_auto')}</div>
                    <div class="setting-card" id="printers-cfg-list">
                      ${printersSettingsHtml}
                    </div>
                    ${deletedPrintersHtml}
                  </div>
                  <div class="stab-pane active" data-spane="connection">
                    <div class="section-title">${this._t('sec_live_status')}</div>
                    <div class="setting-card">
                      <div class="row">
                        <label>Spoolman</label>
                        <a class="status-pill" id="pill-spoolman" href="${escapeHtml(gSettings.spoolmanUrl)}" target="_blank" rel="noopener noreferrer" title="Open Spoolman">
                          <ha-icon class="unknown" id="icon-spoolman" icon="mdi:link-off"></ha-icon>
                          <span id="txt-spoolman">${this._t('checking')}</span>
                        </a>
                      </div>
                      <div class="row">
                        <label>${this._t('scale')}</label>
                        <a class="status-pill" id="pill-scale" href="#" target="_blank" rel="noopener noreferrer">
                          <ha-icon class="unknown" id="icon-scale" icon="mdi:link-off"></ha-icon>
                          <span id="txt-scale">${this._t('checking')}</span>
                        </a>
                      </div>
                      <div class="row">
                        <label>${this._t('bambu_integ')}</label>
                        <a class="status-pill" id="pill-bambu" href="/config/integrations/integration/bambu_lab">
                          <ha-icon class="unknown" id="icon-bambu" icon="mdi:link-off"></ha-icon>
                          <span id="txt-bambu">${this._t('checking')}</span>
                        </a>
                      </div>
                      <div class="row">
                        <label>${this._t('scale_action')}</label>
                        <button class="test-btn" id="btn-tare-scale" type="button">${this._t('tare_btn')}</button>
                      </div>
                    </div>
                    <div class="section-title">${this._t('sec_conn_disp')} (${this._t('currency_via_ha')}: ${escapeHtml(haCurrency)})</div>
                    <div class="setting-card">
                      <div class="row">
                        <label for="inp-lang">${this._t('lang_label')}</label>
                        <select class="input-txt" id="inp-lang" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="auto" ${gSettings.language === 'auto' ? 'selected' : ''}>${this._t('lang_auto')}</option>
                          <option value="nl" ${gSettings.language === 'nl' ? 'selected' : ''}>Nederlands</option>
                          <option value="en" ${gSettings.language === 'en' ? 'selected' : ''}>English</option>
                          <option value="de" ${gSettings.language === 'de' ? 'selected' : ''}>Deutsch</option>
                          <option value="fr" ${gSettings.language === 'fr' ? 'selected' : ''}>Français</option>
                          <option value="es" ${gSettings.language === 'es' ? 'selected' : ''}>Español</option>
                          <option value="it" ${gSettings.language === 'it' ? 'selected' : ''}>Italiano</option>
                          <option value="pl" ${gSettings.language === 'pl' ? 'selected' : ''}>Polski</option>
                          <option value="pt" ${gSettings.language === 'pt' ? 'selected' : ''}>Português</option>
                          <option value="cs" ${gSettings.language === 'cs' ? 'selected' : ''}>Čeština</option>
                          <option value="zh" ${gSettings.language === 'zh' ? 'selected' : ''}>简体中文</option>
                          <option value="sv" ${gSettings.language === 'sv' ? 'selected' : ''}>Svenska</option>
                          <option value="tr" ${gSettings.language === 'tr' ? 'selected' : ''}>Türkçe</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-spoolman-url">${this._t('spoolman_url_lbl')}</label>
                        <input class="input-txt" id="inp-spoolman-url" type="url" value="${escapeHtml(gSettings.spoolmanUrl)}" placeholder="http://localhost:7912" style="width:min(260px,100%);box-sizing:border-box;" />
                      </div>
                      <div class="row">
                        <label for="inp-scale-host">${this._t('scale_host_lbl')}</label>
                        <input class="input-txt" id="inp-scale-host" type="text" value="${escapeHtml(gSettings.scaleHost)}" placeholder="${this._t('scale_host_ph')}" style="width:min(260px,100%);box-sizing:border-box;" />
                      </div>
                      <div class="row">
                        <label for="inp-maint-kg">${this._t('maint_kg_lbl')}</label>
                        <input class="input-num" id="inp-maint-kg" type="number" min="0" max="100" step="1" value="${gSettings.maintenanceKg}" />
                      </div>
                    </div>
                    <div class="section-title" style="margin-top:14px;">${escapeHtml(this._t('adv_sec_title'))}</div>
                    <div class="setting-card" style="border-color:rgba(245,158,11,0.38);">
                      <div class="row">
                        <div>
                          <label for="inp-adv-options" style="font-weight:700;">${escapeHtml(this._t('adv_opts_lbl'))}</label>
                          <div style="font-size:11.5px;color:#d97706;margin-top:2px;">⚠️ ${escapeHtml(this._t('adv_opts_warn'))}</div>
                        </div>
                        <input id="inp-adv-options" type="checkbox" ${gSettings.enableAdvancedOptions ? 'checked' : ''} />
                      </div>
                    </div>
                  </div>
                  <div class="stab-pane" data-spane="appearance">
                    <div class="section-title">${this._t('sec_presets')}</div>
                    <div class="setting-card" style="display:flex;flex-direction:column;gap:8px;">
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" class="test-btn btn-app-preset" data-preset="desktop_compact"><ha-icon icon="mdi:monitor-dashboard" style="--mdc-icon-size:15px;vertical-align:middle;margin-right:4px;"></ha-icon>${this._t('preset_desktop_compact')}</button>
                        <button type="button" class="test-btn btn-app-preset" data-preset="desktop_grid4"><ha-icon icon="mdi:view-grid-outline" style="--mdc-icon-size:15px;vertical-align:middle;margin-right:4px;"></ha-icon>${this._t('preset_desktop_grid4')}</button>
                        <button type="button" class="test-btn btn-app-preset" data-preset="mobile"><ha-icon icon="mdi:cellphone" style="--mdc-icon-size:15px;vertical-align:middle;margin-right:4px;"></ha-icon>${this._t('preset_mobile')}</button>
                      </div>
                      <div id="preset-msg" style="font-size:11.5px;color:#0d7377;font-weight:600;min-height:14px;"></div>
                    </div>
                    <div class="section-title" style="margin-top:14px;">${this._t('sec_appearance')}</div>
                    <div class="setting-card">
                      <div class="row">
                        <label for="inp-prn-layout">${this._t('printer_layout_lbl')}</label>
                        <select class="input-txt" id="inp-prn-layout" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="grid" ${gSettings.printerLayout === 'grid' ? 'selected' : ''}>${this._t('printer_layout_grid')}</option>
                          <option value="horizontal" ${gSettings.printerLayout === 'horizontal' ? 'selected' : ''}>${this._t('printer_layout_horiz')}</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-prn-cols">${this._t('printer_cols_lbl')}</label>
                        <select class="input-txt" id="inp-prn-cols" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="1" ${gSettings.printerColumns === 1 ? 'selected' : ''}>1</option>
                          <option value="2" ${gSettings.printerColumns === 2 ? 'selected' : ''}>2</option>
                          <option value="3" ${gSettings.printerColumns === 3 ? 'selected' : ''}>3</option>
                          <option value="4" ${gSettings.printerColumns === 4 ? 'selected' : ''}>4</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-prn-scale">${this._t('printer_scale_lbl')} (<span id="lbl-prn-scale-val">${gSettings.printerScale}%</span>)</label>
                        <input id="inp-prn-scale" type="range" min="40" max="100" step="5" value="${gSettings.printerScale}" style="width:min(200px,100%);" />
                      </div>
                      <div class="row">
                        <label for="inp-prn-photo-mode">${this._t('printer_photo_vis_lbl')}</label>
                        <select class="input-txt" id="inp-prn-photo-mode" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="all" ${gSettings.printerPhotoMode === 'all' ? 'selected' : ''}>${this._t('vis_all')}</option>
                          <option value="desktop" ${gSettings.printerPhotoMode === 'desktop' ? 'selected' : ''}>${this._t('vis_desktop')}</option>
                          <option value="mobile" ${gSettings.printerPhotoMode === 'mobile' ? 'selected' : ''}>${this._t('vis_mobile')}</option>
                          <option value="none" ${gSettings.printerPhotoMode === 'none' ? 'selected' : ''}>${this._t('vis_none')}</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-ams-cols">${this._t('ams_cols_lbl')}</label>
                        <select class="input-txt" id="inp-ams-cols" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="1" ${gSettings.amsColumns === 1 ? 'selected' : ''}>${this._t('ams_cols_1')}</option>
                          <option value="2" ${gSettings.amsColumns === 2 ? 'selected' : ''}>${this._t('ams_cols_2')}</option>
                          <option value="4" ${gSettings.amsColumns === 4 ? 'selected' : ''}>${this._t('ams_cols_4')}</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-default-tab">${this._t('default_tab_lbl')}</label>
                        <select class="input-txt" id="inp-default-tab" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="last" ${gSettings.defaultTab === 'last' ? 'selected' : ''}>${this._t('default_tab_last')}</option>
                          <option value="printers" ${gSettings.defaultTab === 'printers' ? 'selected' : ''}>${this._t('tab_printers')}</option>
                          <option value="filaments" ${gSettings.defaultTab === 'filaments' ? 'selected' : ''}>${this._t('tab_filaments')}</option>
                          <option value="history" ${gSettings.defaultTab === 'history' ? 'selected' : ''}>${this._t('tab_history')}</option>
                          <option value="drying" ${gSettings.defaultTab === 'drying' ? 'selected' : ''}>${this._t('tab_drying')}</option>
                          <option value="viewer" ${gSettings.defaultTab === 'viewer' ? 'selected' : ''}>${this._t('tab_viewer')}</option>
                          <option value="flows" ${gSettings.defaultTab === 'flows' ? 'selected' : ''}>${this._t('tab_flows')}</option>
                        </select>
                      </div>
                      <div class="row">
                        <label for="inp-photo-overlays">${this._t('photo_overlays_lbl')}</label>
                        <input id="inp-photo-overlays" type="checkbox" ${gSettings.showPhotoOverlays ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-hide-archived">${this._t('hide_archived_lbl')}</label>
                        <input id="inp-hide-archived" type="checkbox" ${gSettings.hideArchived ? 'checked' : ''} />
                      </div>
                    </div>
                    <div class="section-title" style="margin-top:14px;">${this._t('sec_tab_order')}</div>
                    <div class="setting-card" id="tab-order-list">
                      ${gSettings.tabOrder.map((tid) => {
                        const vis = !gSettings.hiddenTabs.includes(tid);
                        return `
                          <div class="row tab-order-row" data-tid="${tid}">
                            <span style="font-weight:600;flex:1;">${escapeHtml(this._t(`tab_${tid}`))}</span>
                            <div style="display:flex;gap:4px;align-items:center;">
                              <button type="button" class="test-btn btn-tab-up" style="padding:4px 9px;font-size:11px;" aria-label="Up">&#9650;</button>
                              <button type="button" class="test-btn btn-tab-down" style="padding:4px 9px;font-size:11px;" aria-label="Down">&#9660;</button>
                              <button type="button" class="test-btn btn-tab-eye" data-vis="${vis ? '1' : '0'}" style="padding:4px 8px;display:inline-flex;align-items:center;${vis ? '' : 'opacity:0.45;'}" aria-label="Toggle visibility">
                                <ha-icon icon="${vis ? 'mdi:eye' : 'mdi:eye-off'}" style="--mdc-icon-size:16px;"></ha-icon>
                              </button>
                            </div>
                          </div>`;
                      }).join('')}
                    </div>
                  </div>
                  <div class="stab-pane" data-spane="notifications">
                    <div class="section-title">${this._t('sec_notif_thresh')}</div>
                    <div class="setting-card">
                      <div class="row">
                        <label for="inp-low-on">${this._t('low_on_lbl')}</label>
                        <input id="inp-low-on" type="checkbox" ${lowStockOn ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-low-g">${this._t('low_g_lbl')}</label>
                        <input class="input-num" id="inp-low-g" type="number" min="10" max="500" step="10" value="${Number.isFinite(lowG) ? lowG : 100}" />
                      </div>
                      <div class="row">
                        <label for="inp-insuff-on">${this._t('insuff_on_lbl')}</label>
                        <input id="inp-insuff-on" type="checkbox" ${insuffOn ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-fail-on">${this._t('fail_on_lbl')}</label>
                        <input id="inp-fail-on" type="checkbox" ${deductFailOn ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-hms-on">${this._t('hms_on_lbl')}</label>
                        <input id="inp-hms-on" type="checkbox" ${gSettings.notifyHmsError ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-done-on">${this._t('done_on_lbl')}</label>
                        <input id="inp-done-on" type="checkbox" ${gSettings.notifyPrintDone ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-dry-done-on">${this._t('dry_done_on_lbl')}</label>
                        <input id="inp-dry-done-on" type="checkbox" ${gSettings.notifyDryDone ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-flows-enabled">${this._t('flows_enabled_lbl')}</label>
                        <input id="inp-flows-enabled" type="checkbox" ${gSettings.flowsEnabled ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label for="inp-abrasive-on">${this._t('abrasive_on_lbl')}</label>
                        <input id="inp-abrasive-on" type="checkbox" ${gSettings.abrasiveCheck ? 'checked' : ''} />
                      </div>
                      <div class="row">
                        <label>${this._t('notify_svcs_lbl')}</label>
                        <div class="ms-wrap" id="ms-notify-wrap">
                          <button class="ms-trigger" id="ms-notify-btn" type="button">
                            <span class="ms-trigger-text" id="ms-notify-label">${this._t('select_lbl')}</span>
                            <span>&#9662;</span>
                          </button>
                          <div class="ms-menu" id="ms-notify-menu"></div>
                        </div>
                      </div>
                      <div style="display:flex;justify-content:flex-end;">
                        <button class="test-btn" id="btn-test-notify" type="button">${this._t('test_btn')}</button>
                      </div>
                    </div>
                  </div>
                  <div class="stab-pane" data-spane="mqtt">
                    <div class="section-title">Live MQTT Monitor (spoolmanscale/#)</div>
                    <div class="mqtt-list" id="mqtt-feed-list"></div>
                  </div>
                  <div class="stab-pane" data-spane="diagnostics">
                    <div class="section-title">${this._t('sec_help_github')}</div>
                    <div class="setting-card">
                      <div style="font-size:12.5px;color:var(--secondary-text-color);line-height:1.5;">
                        ${this._t('help_intro')}
                      </div>
                      <div style="padding:10px 12px;border-radius:10px;background:rgba(13,115,119,0.08);border:1px solid rgba(13,115,119,0.22);font-size:12.5px;line-height:1.45;color:var(--primary-text-color);">
                        ${this._t('help_json_req')}
                      </div>
                      <div class="btn-group" style="justify-content:flex-start;flex-wrap:wrap;gap:8px;">
                        <a class="test-btn" href="https://github.com/EvertJob/BambuSpool" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
                          <ha-icon icon="mdi:github" style="--mdc-icon-size:16px;"></ha-icon>
                          <span>${this._t('gh_repo_btn')}</span>
                        </a>
                        <a class="save-btn" href="https://github.com/EvertJob/BambuSpool/issues/new" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
                          <ha-icon icon="mdi:bug-outline" style="--mdc-icon-size:16px;"></ha-icon>
                          <span>${this._t('gh_issue_btn')}</span>
                        </a>
                      </div>
                    </div>
                    <div class="section-title">${this._t('sec_diag_export')}</div>
                    <div class="setting-card">
                      <div style="font-size:12.5px;color:var(--secondary-text-color);line-height:1.45;">
                        ${this._t('diag_desc')}
                      </div>
                      <div class="btn-group" style="justify-content:flex-end;flex-wrap:wrap;">
                        <button class="test-btn" id="btn-export-view" type="button">${this._t('view_json_btn')}</button>
                        <button class="test-btn" id="btn-export-copy" type="button">${this._t('copy_json_btn')}</button>
                        <button class="save-btn" id="btn-export-dl" type="button">${this._t('dl_json_btn')}</button>
                      </div>
                      <span class="save-msg" id="export-msg" style="text-align:right;"></span>
                      <pre id="export-json-pre" style="display:none;margin:8px 0 0;padding:12px;border-radius:10px;background:var(--secondary-background-color,rgba(15,23,42,0.18));color:var(--primary-text-color);font-size:11.5px;line-height:1.45;max-height:300px;overflow:auto;border:1px solid rgba(148,163,184,0.25);white-space:pre-wrap;word-break:break-word;user-select:all;"></pre>
                    </div>
                  </div>
                </div>
                <div class="settings-footer">
                  <span class="save-msg" id="save-msg"></span>
                  <button class="save-btn" id="btn-save-settings" type="button">${this._t('save_btn')}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      shadow.querySelectorAll('.snav-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const t = btn.getAttribute('data-stab');
          shadow.querySelectorAll('.snav-btn').forEach((b) => b.classList.toggle('active', b === btn));
          shadow.querySelectorAll('.stab-pane').forEach((p) => p.classList.toggle('active', p.getAttribute('data-spane') === t));
        });
      });

      shadow.getElementById('pill-scale')?.addEventListener('click', (ev) => {
        const href = ev.currentTarget.getAttribute('href');
        if (!href || href === '#') {
          ev.preventDefault();
          this._openMoreInfo(
            this._hass?.states?.['binary_sensor.bambuspool_scale_online']
              ? 'binary_sensor.bambuspool_scale_online'
              : 'binary_sensor.spoolmanscale_online'
          );
        }
      });
      this._renderStatusPills();

      const buildSafeDiagnostics = () => {
        const st = this._hass?.states || {};
        const g = this._getGlobalSettings();
        const printers = this._getConfiguredPrinters().map((p, idx) => {
          const px = p.prefix;
          const shortPrefix = px.split('_')[0];
          const anonId = `printer_${idx + 1}`;
          const redactEntity = (eid) => {
            if (!eid) return '';
            let out = String(eid).split(px).join(anonId);
            out = out.replace(/_[0-9a-z]{10,}(?=_|$)/gi, '_[SERIAL]');
            return out;
          };
          const selectedSensors = {};
          for (const sd of PRINTER_SENSOR_DEFS) {
            const customEid = p[sd.key];
            if (customEid) {
              selectedSensors[sd.key] = `custom:${redactEntity(customEid)}`;
            } else {
              let autoEid = '';
              for (const d of sd.dom) {
                for (const sfx of sd.auto) {
                  const cand = `${d}.${px}_${sfx}`;
                  if (st[cand]) { autoEid = cand; break; }
                }
                if (autoEid) break;
              }
              selectedSensors[sd.key] = autoEid ? `auto:${redactEntity(autoEid)}` : 'missing';
            }
          }
          const selectedAmsPrefixes = {};
          for (const [u, ap] of Object.entries(p.amsPrefixes || {})) {
            if (ap) selectedAmsPrefixes[`ams_${u}`] = redactEntity(ap);
          }
          const selectedAmsTrays = {};
          const amsAvailability = {};
          const amsSlotsLinked = {};
          for (const u of p.detectedAmsUnits || [1]) {
            amsAvailability[`ams_${u}`] = [1, 2, 3, 4].map((slot) => {
              const customTray = p.amsTrayEntities?.[`${u}_${slot}`];
              const autoTray = `sensor.${px}_ams_${u}_tray_${slot}`;
              const resolved = (customTray && st[customTray]) ? customTray : (st[autoTray] ? autoTray : '');
              selectedAmsTrays[`${u}_${slot}`] = customTray ? `custom:${redactEntity(customTray)}` : (resolved ? `auto:${redactEntity(resolved)}` : 'missing');
              return Boolean(resolved);
            });
            amsSlotsLinked[`ams_${u}`] = [1, 2, 3, 4].map((slot) => {
              const slotEid =
                st[`sensor.bambuspool_${px}_ams_${u}_slot_${slot}_spool`]
                  ? `sensor.bambuspool_${px}_ams_${u}_slot_${slot}_spool`
                  : st[`sensor.bambuspool_${shortPrefix}_ams_${u}_slot_${slot}_spool`]
                    ? `sensor.bambuspool_${shortPrefix}_ams_${u}_slot_${slot}_spool`
                    : u === 1 && st[`sensor.${shortPrefix}_ams_slot_${slot}_spool`]
                      ? `sensor.${shortPrefix}_ams_slot_${slot}_spool`
                      : `input_number.ams_${px}_ams_${u}_slot_${slot}_spool_id`;
              return Number(st[slotEid]?.state || 0) > 0;
            });
          }
          return {
            anon_id: anonId,
            enabled: p.enabled,
            modelId: p.modelId,
            amsType: p.amsType,
            amsUnits: p.amsUnits,
            custom_sensors_count: PRINTER_SENSOR_DEFS.filter((sd) => Boolean(p[sd.key])).length,
            custom_ams_trays_count: Object.values(p.amsTrayEntities || {}).filter(Boolean).length,
            selected_sensors: selectedSensors,
            selected_ams_prefixes: selectedAmsPrefixes,
            selected_ams_trays: selectedAmsTrays,
            lastMaintenanceG: p.lastMaintenanceG || 0,
            devmode_enabled: Boolean(p.devmode_enabled),
            devmode_host: p.devmode_host ? '[REDACTED]' : '',
            devmode_port: Number(p.devmode_port || 8883),
            devmode_access_code: p.devmode_access_code ? '[REDACTED]' : '',
            devmode_auto_sync: Boolean(p.devmode_auto_sync),
            devmode_skip_rfid: p.devmode_skip_rfid !== false,
            entities_present: {
              printstatus: st[`sensor.${px}_printstatus`]?.state || st[`sensor.${px}_print_status`]?.state || null,
              nozzle_type: st[`sensor.${px}_nozzle_type`]?.state || null,
              nozzle_size: st[`sensor.${px}_nozzle_grootte`]?.state || st[`sensor.${px}_nozzle_size`]?.state || null,
              printbed_type: st[`sensor.${px}_printbed_type`]?.state || st[`sensor.${px}_bed_type`]?.state || null,
              kamerlicht: Boolean(st[`light.${px}_kamerlicht`] || st[`light.${px}_chamber_light`]),
              hms_fouten: Boolean(st[`binary_sensor.${px}_hms_fouten`] || st[`binary_sensor.${px}_hms_errors`]),
              printfout: Boolean(st[`binary_sensor.${px}_printfout`] || st[`binary_sensor.${px}_print_error`]),
              enclosure_deur: Boolean(st[`binary_sensor.${px}_enclosure_deur`] || st[`binary_sensor.${px}_door_open`]),
              kamertemperatuur: Boolean(st[`sensor.${px}_kamertemperatuur`] || st[`sensor.${px}_chamber_temperature`]),
              cover_afbeelding: Boolean(st[`image.${px}_cover_afbeelding`] || st[`image.${px}_cover_image`]),
              ams_trays: amsAvailability,
              ams_slot_spools_linked: amsSlotsLinked,
            },
          };
        });
        const spoolCount =
          Object.keys(st).filter((k) => /^sensor\.spoolman_spool_\d+$/.test(k)).length ||
          (st['sensor.bambuspool_archived_spools']?.attributes?.all_spools?.length || 0);
        const archCount = Number(st['sensor.bambuspool_archived_spools']?.state || st['sensor.spoolman_archived_spools']?.state || 0);
        const mqttMsgs = (st['sensor.bambuspool_mqtt_feed'] || st['sensor.spoolmanscale_mqtt_feed'])?.attributes?.messages;
        const mqttTopics = Array.isArray(mqttMsgs) ? [...new Set(mqttMsgs.map((m) => m.topic).filter(Boolean))] : [];

        return {
          exported_at: new Date().toISOString(),
          integration_version: '1.4.5',
          ha_version: this._hass?.config?.version || 'unknown',
          ha_language: this._hass?.language || 'unknown',
          ha_currency: this._hass?.config?.currency || 'EUR',
          viewport: { width: window.innerWidth, height: window.innerHeight },
          printers_db_loaded: Boolean(this._printersDb?.models),
          printers_db_models_count: Object.keys(this._printersDb?.models || {}).length,
          settings: {
            language: g.language,
            spoolmanUrl: g.spoolmanUrl ? '[REDACTED_URL]' : '',
            scaleHost: g.scaleHost ? '[REDACTED]' : '',
            defaultTab: g.defaultTab,
            amsColumns: g.amsColumns,
            printerLayout: g.printerLayout,
            printerColumns: g.printerColumns,
            printerScale: g.printerScale,
            printerPhotoMode: g.printerPhotoMode,
            tabOrder: g.tabOrder,
            hiddenTabs: g.hiddenTabs,
            showPhotoOverlays: g.showPhotoOverlays,
            hideArchived: g.hideArchived,
            enableAdvancedOptions: Boolean(g.enableAdvancedOptions),
            maintenanceKg: g.maintenanceKg,
            notifyHmsError: g.notifyHmsError,
            notifyPrintDone: g.notifyPrintDone,
            notifyDryDone: g.notifyDryDone,
            flowsEnabled: g.flowsEnabled,
            abrasiveCheck: g.abrasiveCheck,
            low_stock_g: g.lowStockG,
            notify_low_stock: g.notifyLowStock,
            notify_insufficient_filament: g.notifyInsufficient,
            deduct_on_fail: g.deductOnFail,
            notify_services_count: selectedSet.size,
          },
          health: {
            spoolman_online: st['binary_sensor.bambuspool_server_online']?.state || st['binary_sensor.spoolman_server_online']?.state || 'missing',
            scale_online: st['binary_sensor.bambuspool_scale_online']?.state || st['binary_sensor.spoolmanscale_online']?.state || 'missing',
            bambu_lab_integration_loaded: Array.isArray(this._hass?.config?.components) ? this._hass.config.components.includes('bambu_lab') : null,
            bambuspool_integration_loaded: Array.isArray(this._hass?.config?.components) ? this._hass.config.components.includes('bambuspool') : null,
            discovered_printers_count: printers.length,
            spoolman_spools_count: spoolCount,
            archived_spools_count: archCount,
            print_log_count: Number((st['sensor.bambuspool_print_log'] || st['sensor.spoolmanscale_print_log'])?.state || 0),
            dry_log_count: Number((st['sensor.bambuspool_dry_log'] || st['sensor.spoolmanscale_dry_log'])?.state || 0),
            flow_nodes_count: Array.isArray(st['sensor.bambuspool_flows_config']?.attributes?.nodes) ? st['sensor.bambuspool_flows_config'].attributes.nodes.length : 0,
            flow_edges_count: Array.isArray(st['sensor.bambuspool_flows_config']?.attributes?.edges) ? st['sensor.bambuspool_flows_config'].attributes.edges.length : 0,
            mqtt_recent_topics: mqttTopics,
          },
          custom_elements_registered: {
            'spoolman-tabs-card': Boolean(customElements.get('spoolman-tabs-card')),
            'spoolman-library-card': Boolean(customElements.get('spoolman-library-card')),
            'spoolman-drying-chart': Boolean(customElements.get('spoolman-drying-chart')),
            'spoolman-stl-viewer': Boolean(customElements.get('spoolman-stl-viewer')),
            'bambu-flow-builder': Boolean(customElements.get('bambu-flow-builder')),
            'spool-detail-popup': Boolean(window.__spoolDetailPopupRegistered),
          },
          printers,
        };
      };

      const viewBtn = shadow.getElementById('btn-export-view');
      const viewPre = shadow.getElementById('export-json-pre');
      if (viewBtn && viewPre) {
        viewBtn.addEventListener('click', () => {
          const isOpen = viewPre.style.display !== 'none';
          if (isOpen) {
            viewPre.style.display = 'none';
            viewBtn.textContent = this._t('view_json_btn');
          } else {
            viewPre.textContent = JSON.stringify(buildSafeDiagnostics(), null, 2);
            viewPre.style.display = 'block';
            viewBtn.textContent = this._t('hide_json_btn');
          }
        });
      }

      shadow.getElementById('btn-export-copy').addEventListener('click', async () => {
        const expMsg = shadow.getElementById('export-msg');
        try {
          const jsonStr = JSON.stringify(buildSafeDiagnostics(), null, 2);
          let copied = false;
          if (navigator?.clipboard?.writeText) {
            try {
              await navigator.clipboard.writeText(jsonStr);
              copied = true;
            } catch (_clipErr) {}
          }
          if (!copied) {
            const ta = document.createElement('textarea');
            ta.value = jsonStr;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, jsonStr.length);
            copied = document.execCommand('copy');
            document.body.removeChild(ta);
          }
          if (!copied) throw new Error('Clipboard unavailable in this browser context');
          expMsg.style.color = '#16a34a';
          expMsg.textContent = this._t('json_copied');
          setTimeout(() => { if (expMsg) expMsg.textContent = ''; }, 3000);
        } catch (err) {
          expMsg.style.color = '#ef4444';
          expMsg.textContent = `${this._t('copy_failed')}: ${err?.message || err}`;
        }
      });

      shadow.getElementById('btn-export-dl').addEventListener('click', () => {
        const expMsg = shadow.getElementById('export-msg');
        const jsonStr = JSON.stringify(buildSafeDiagnostics(), null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bambuspool-diagnostics-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        expMsg.style.color = '#16a34a';
        expMsg.textContent = this._t('json_downloaded');
        setTimeout(() => { if (expMsg) expMsg.textContent = ''; }, 3000);
      });

      shadow.querySelector('.backdrop').addEventListener('click', (ev) => {
        if (ev.target === ev.currentTarget) this._closeSettingsModal();
      });
      shadow.querySelector('.close-btn').addEventListener('click', () => this._closeSettingsModal());
      window.__spoolSettingsEsc = (ev) => {
        if (ev.key === 'Escape') this._closeSettingsModal();
      };
      window.addEventListener('keydown', window.__spoolSettingsEsc);

      const selectedSet = new Set(
        String(notifySvc || '')
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean)
      );
      const allNotifyKeys = Object.keys(this._hass?.services?.notify || {})
        .filter((k) => k !== 'send_message')
        .sort();
      const allNotifyServices = allNotifyKeys.map((k) => `notify.${k}`);
      for (const sVal of selectedSet) {
        if (!allNotifyServices.includes(sVal)) allNotifyServices.push(sVal);
      }

      const msMenu = shadow.getElementById('ms-notify-menu');
      const msBtn = shadow.getElementById('ms-notify-btn');
      const msLbl = shadow.getElementById('ms-notify-label');

      const updateMsLabel = () => {
        const arr = [...selectedSet];
        if (!arr.length) {
          msLbl.textContent = this._t('none_selected');
        } else if (arr.length === 1) {
          msLbl.textContent = arr[0].replace(/^notify\./, '');
        } else {
          msLbl.textContent = `${arr.length} geselecteerd`;
        }
      };

      msMenu.innerHTML = allNotifyServices
        .map((svc) => {
          const shortName = svc.replace(/^notify\./, '');
          const checked = selectedSet.has(svc) ? 'checked' : '';
          return `
            <label class="ms-opt">
              <input type="checkbox" value="${escapeHtml(svc)}" ${checked} />
              <span>${escapeHtml(shortName)}</span>
            </label>`;
        })
        .join('');
      updateMsLabel();

      msBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        msMenu.classList.toggle('open');
      });
      msMenu.addEventListener('click', (ev) => ev.stopPropagation());
      msMenu.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => {
          if (cb.checked) selectedSet.add(cb.value);
          else selectedSet.delete(cb.value);
          updateMsLabel();
        });
      });
      shadow.querySelector('.dialog').addEventListener('click', () => {
        msMenu.classList.remove('open');
      });

      shadow.querySelectorAll('.prn-del-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const px = btn.getAttribute('data-del-prefix');
          const pName = btn.getAttribute('data-del-name') || px;
          const printerObj = configuredPrinters.find((x) => x.prefix === px);
          if (!printerObj) return;
          const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          let secCode = '';
          for (let i = 0; i < 6; i++) secCode += chars[Math.floor(Math.random() * chars.length)];
          let step = 1;

          const ov = document.createElement('div');
          ov.style.cssText = 'position:fixed;inset:0;z-index:10002;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:16px;';
          const box = document.createElement('div');
          box.style.cssText = 'width:min(440px,100%);background:var(--card-background-color,#fff);color:var(--primary-text-color,#0f172a);border-radius:16px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,0.35);display:grid;gap:12px;font-family:inherit;';
          ov.appendChild(box);
          shadow.appendChild(ov);

          const renderStep = () => {
            if (step === 1) {
              box.innerHTML = `
                <div style="font-weight:800;font-size:16px;color:#ef4444;">${this._t('del_step1_title')}</div>
                <div style="font-size:13px;line-height:1.45;"><b>${escapeHtml(pName)}</b><br/>${this._t('del_step1_msg')}</div>
                <div style="display:flex;justify-content:flex-end;gap:8px;">
                  <button type="button" class="test-btn" id="del-cancel">${this._t('cancel_btn')}</button>
                  <button type="button" class="save-btn" id="del-next" style="background:#ef4444;">${this._t('del_step1_btn')}</button>
                </div>`;
              box.querySelector('#del-cancel').onclick = () => ov.remove();
              box.querySelector('#del-next').onclick = () => { step = 2; renderStep(); };
            } else if (step === 2) {
              box.innerHTML = `
                <div style="font-weight:800;font-size:16px;color:#ef4444;">${this._t('del_step2_title')}</div>
                <div style="font-size:13px;line-height:1.45;">${this._t('del_step2_msg')} <code style="padding:2px 6px;border-radius:6px;background:rgba(148,163,184,0.18);font-weight:700;">${escapeHtml(pName)}</code></div>
                <input id="del-inp-name" type="text" class="input-txt" placeholder="${escapeHtml(pName)}" style="width:100%;box-sizing:border-box;" />
                <div style="display:flex;justify-content:flex-end;gap:8px;">
                  <button type="button" class="test-btn" id="del-cancel">${this._t('cancel_btn')}</button>
                  <button type="button" class="save-btn" id="del-next" disabled style="background:#ef4444;opacity:0.5;">${this._t('del_step2_btn')}</button>
                </div>`;
              const inp = box.querySelector('#del-inp-name');
              const nxt = box.querySelector('#del-next');
              inp.focus();
              inp.oninput = () => {
                const ok = inp.value.trim() === pName.trim();
                nxt.disabled = !ok;
                nxt.style.opacity = ok ? '1' : '0.5';
              };
              box.querySelector('#del-cancel').onclick = () => ov.remove();
              nxt.onclick = () => { step = 3; renderStep(); };
            } else if (step === 3) {
              box.innerHTML = `
                <div style="font-weight:800;font-size:16px;color:#ef4444;">${this._t('del_step3_title')}</div>
                <div style="font-size:13px;line-height:1.45;">${this._t('del_step3_msg')}</div>
                <div style="text-align:center;padding:10px;border-radius:10px;background:rgba(239,68,68,0.1);border:1px dashed rgba(239,68,68,0.4);font-family:monospace;font-size:20px;font-weight:800;letter-spacing:4px;user-select:all;">${secCode}</div>
                <input id="del-inp-code" type="text" class="input-txt" placeholder="${secCode}" style="width:100%;box-sizing:border-box;text-transform:uppercase;font-family:monospace;" />
                <div style="display:flex;justify-content:flex-end;gap:8px;">
                  <button type="button" class="test-btn" id="del-cancel">${this._t('cancel_btn')}</button>
                  <button type="button" class="save-btn" id="del-next" disabled style="background:#ef4444;opacity:0.5;">${this._t('del_step3_btn')}</button>
                </div>`;
              const inp = box.querySelector('#del-inp-code');
              const nxt = box.querySelector('#del-next');
              inp.focus();
              inp.oninput = () => {
                const ok = inp.value.trim().toUpperCase() === secCode;
                nxt.disabled = !ok;
                nxt.style.opacity = ok ? '1' : '0.5';
              };
              box.querySelector('#del-cancel').onclick = () => ov.remove();
              nxt.onclick = () => { step = 4; renderStep(); };
            } else if (step === 4) {
              box.innerHTML = `
                <div style="font-weight:800;font-size:16px;color:#ef4444;">${this._t('del_step4_title')}</div>
                <div style="font-size:13px;line-height:1.45;"><b>${escapeHtml(pName)}</b><br/>${this._t('del_step4_msg')}</div>
                <div style="display:flex;justify-content:flex-end;gap:8px;">
                  <button type="button" class="test-btn" id="del-cancel">${this._t('cancel_btn')}</button>
                  <button type="button" class="save-btn" id="del-confirm" style="background:#dc2626;">${this._t('del_step4_btn')}</button>
                </div>`;
              box.querySelector('#del-cancel').onclick = () => ov.remove();
              box.querySelector('#del-confirm').onclick = async () => {
                const now = Date.now();
                const prevDel = this._getDeletedPrinters().filter((x) => x.prefix !== px);
                prevDel.push({ ...printerObj, deletedAt: now, expiresAt: now + 48 * 3600 * 1000 });
                const curPrinters = this._getConfiguredPrinters().filter((x) => x.prefix !== px);
                const curSettings = { ...this._getGlobalSettings(), deletedPrinters: prevDel };
                const payloadObj = { printers: curPrinters, settings: curSettings };
                localStorage.setItem('spoolmanscale_printers_config', JSON.stringify(payloadObj));
                await this._syncBackend('printers/config', payloadObj, true);
                ov.remove();
                this._lastPrintersSig = '';
                this._renderPrinters();
                this._closeSettingsModal();
                this._openSettingsModal();
              };
            }
          };
          renderStep();
        });
      });

      shadow.querySelectorAll('.prn-restore-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const px = btn.getAttribute('data-restore-prefix');
          const delList = this._getDeletedPrinters();
          const target = delList.find((x) => x.prefix === px);
          const nextDel = delList.filter((x) => x.prefix !== px);
          const curPrinters = this._getConfiguredPrinters();
          if (target) curPrinters.push(target);
          const curSettings = { ...this._getGlobalSettings(), deletedPrinters: nextDel };
          const payloadObj = { printers: curPrinters, settings: curSettings };
          localStorage.setItem('spoolmanscale_printers_config', JSON.stringify(payloadObj));
          await this._syncBackend('printers/config', payloadObj, true);
          this._lastPrintersSig = '';
          this._renderPrinters();
          this._closeSettingsModal();
          this._openSettingsModal();
        });
      });

      shadow.querySelectorAll('.inp-prn-ams-prefix').forEach((sel) => {
        sel.addEventListener('change', () => {
          const row = sel.closest('.printer-cfg-row');
          const unit = sel.getAttribute('data-ams-unit');
          const amsPx = sel.value;
          if (!row || !unit) return;
          row.querySelectorAll(`.inp-prn-ams-tray[data-tkey^="${unit}_"]`).forEach((tSel) => {
            const slotNum = tSel.getAttribute('data-tkey').split('_')[1];
            if (!amsPx) {
              tSel.value = '';
              return;
            }
            const cand = `sensor.${amsPx}_tray_${slotNum}`;
            if ([...tSel.options].some((o) => o.value === cand)) {
              tSel.value = cand;
            }
          });
        });
      });

      shadow.querySelectorAll('.maint-reset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const px = btn.getAttribute('data-maint-prefix');
          const prn = (this._getConfiguredPrinters() || []).find((x) => x.prefix === px) || {};
          const uSt =
            (prn.usageEntity && this._hass?.states?.[prn.usageEntity]) ||
            this._hass?.states?.[`sensor.${px}_totaalgebruik`] ||
            this._hass?.states?.[`sensor.${px}_total_usage`];
          const uom = String(uSt?.attributes?.unit_of_measurement || '').trim().toLowerCase();
          let curTotal = 0;
          if (uom === 'g') {
            curTotal = Number(uSt?.state || 0);
          } else if (uom === 'kg') {
            curTotal = Number(uSt?.state || 0) * 1000;
          } else {
            const logs = (this._hass?.states?.['sensor.bambuspool_print_log'] || this._hass?.states?.['sensor.spoolmanscale_print_log'])?.attributes?.logs || {};
            const keys = new Set([
              String(prn.scaleName || '').toLowerCase(),
              String(prn.shortName || '').toLowerCase(),
              String(prn.name || '').toLowerCase(),
            ].filter(Boolean));
            for (const arr of Object.values(logs)) {
              if (!Array.isArray(arr)) continue;
              for (const it of arr) {
                if (keys.has(String(it?.printer || '').trim().toLowerCase())) {
                  curTotal += Number(it?.used_g) || 0;
                }
              }
            }
          }
          btn.setAttribute('data-maint-g', String(Math.round(curTotal)));
          btn.textContent = this._t('reset_saved');
          btn.style.borderColor = '#16a34a';
          btn.style.color = '#16a34a';
        });
      });

      shadow.getElementById('btn-tare-scale').addEventListener('click', async () => {
        if (!this._hass) return;
        const msgEl = shadow.getElementById('save-msg');
        try {
          await this._syncBackend('scale/command', { cmd: 'tare' }, false);
          msgEl.style.color = '#16a34a';
          msgEl.textContent = this._t('tare_sent');
          setTimeout(() => {
            if (msgEl) msgEl.textContent = '';
          }, 2500);
        } catch (err) {
          msgEl.style.color = '#ef4444';
          msgEl.textContent = `Fout: ${err?.message || err}`;
        }
      });

      shadow.getElementById('btn-save-settings').addEventListener('click', async () => {
        if (!this._hass) return;
        const msgEl = shadow.getElementById('save-msg');
        try {
          const lowChecked = shadow.getElementById('inp-low-on').checked;
          const insuffChecked = shadow.getElementById('inp-insuff-on').checked;
          const failChecked = shadow.getElementById('inp-fail-on').checked;
          const threshold = Math.max(10, Math.min(500, Number(shadow.getElementById('inp-low-g').value || 100)));
          const svc = [...selectedSet].join(', ');

          if (this._hass.states?.['input_boolean.spoolmanscale_notify_low_stock']) {
            await this._hass.callService('input_boolean', lowChecked ? 'turn_on' : 'turn_off', {
              entity_id: 'input_boolean.spoolmanscale_notify_low_stock',
            });
          }
          if (this._hass.states?.['input_boolean.spoolmanscale_notify_insufficient_filament']) {
            await this._hass.callService('input_boolean', insuffChecked ? 'turn_on' : 'turn_off', {
              entity_id: 'input_boolean.spoolmanscale_notify_insufficient_filament',
            });
          }
          if (this._hass.states?.['input_boolean.spoolmanscale_deduct_on_fail']) {
            await this._hass.callService('input_boolean', failChecked ? 'turn_on' : 'turn_off', {
              entity_id: 'input_boolean.spoolmanscale_deduct_on_fail',
            });
          }
          if (this._hass.states?.['input_number.spoolmanscale_low_stock_g']) {
            await this._hass.callService('input_number', 'set_value', {
              entity_id: 'input_number.spoolmanscale_low_stock_g',
              value: threshold,
            });
          }
          if (this._hass.states?.['input_text.spoolmanscale_notify_service']) {
            await this._hass.callService('input_text', 'set_value', {
              entity_id: 'input_text.spoolmanscale_notify_service',
              value: svc || 'notify.persistent_notification',
            });
          }
          const printerCfg = [];
          shadow.querySelectorAll('.printer-cfg-row').forEach((row) => {
            const prefix = row.getAttribute('data-printer-prefix');
            if (!prefix) return;
            const amsUnits = [];
            row.querySelectorAll('.inp-prn-ams-unit:checked').forEach((cb) => {
              const n = Number(cb.value);
              if (Number.isFinite(n) && n > 0) amsUnits.push(n);
            });
            const prevP = (this._getConfiguredPrinters() || []).find((x) => x.prefix === prefix) || {};
            const maintBtn = row.querySelector('.maint-reset-btn');
            const lastMaintG = maintBtn ? Number(maintBtn.getAttribute('data-maint-g') || 0) : Number(prevP.lastMaintenanceG || 0);
            const hasDm = Boolean(row.querySelector('.inp-prn-devmode-en'));
            printerCfg.push({
              prefix,
              enabled: row.querySelector('.inp-prn-en')?.checked !== false,
              name: row.querySelector('.inp-prn-name')?.value?.trim() || prefix,
              scaleName: row.querySelector('.inp-prn-scale')?.value?.trim() || prefix.split('_')[0].toUpperCase(),
              color: row.querySelector('.inp-prn-color')?.value || '#2563EB',
              modelId: row.querySelector('.inp-prn-model')?.value || 'a1',
              amsType: row.querySelector('.inp-prn-ams-type')?.value || 'ams',
              amsUnits,
              lastMaintenanceG: lastMaintG,
              devmode_enabled: hasDm ? Boolean(row.querySelector('.inp-prn-devmode-en')?.checked) : Boolean(prevP.devmode_enabled),
              devmode_host: hasDm ? (row.querySelector('.inp-prn-devmode-host')?.value?.trim() || '') : String(prevP.devmode_host || ''),
              devmode_port: hasDm ? Number(row.querySelector('.inp-prn-devmode-port')?.value || 8883) : Number(prevP.devmode_port || 8883),
              devmode_access_code: hasDm ? (row.querySelector('.inp-prn-devmode-code')?.value?.trim() || '') : String(prevP.devmode_access_code || ''),
              devmode_auto_sync: hasDm ? Boolean(row.querySelector('.inp-prn-devmode-auto')?.checked) : Boolean(prevP.devmode_auto_sync),
              devmode_skip_rfid: hasDm ? (row.querySelector('.inp-prn-devmode-rfid')?.checked !== false) : (prevP.devmode_skip_rfid !== false),
              amsPrefixes: Object.fromEntries(
                [...row.querySelectorAll('.inp-prn-ams-prefix')].map((sel) => [sel.getAttribute('data-ams-unit'), sel.value || ''])
              ),
              amsTrayEntities: Object.fromEntries(
                [...row.querySelectorAll('.inp-prn-ams-tray')].map((sel) => [sel.getAttribute('data-tkey'), sel.value || ''])
              ),
              ...Object.fromEntries(
                [...row.querySelectorAll('.inp-prn-sns')].map((sel) => [sel.getAttribute('data-skey'), sel.value || ''])
              ),
            });
          });
          const tabOrder = [];
          const hiddenTabs = [];
          shadow.querySelectorAll('#tab-order-list .tab-order-row').forEach((row) => {
            const tid = row.getAttribute('data-tid');
            if (!tid) return;
            tabOrder.push(tid);
            if (row.querySelector('.btn-tab-eye')?.getAttribute('data-vis') === '0') hiddenTabs.push(tid);
          });
          const settingsObj = {
            language: shadow.getElementById('inp-lang')?.value || 'auto',
            spoolmanUrl: shadow.getElementById('inp-spoolman-url')?.value?.trim() || gSettings.spoolmanUrl,
            scaleHost: shadow.getElementById('inp-scale-host')?.value?.trim() || '',
            defaultTab: shadow.getElementById('inp-default-tab')?.value || 'last',
            amsColumns: Number(shadow.getElementById('inp-ams-cols')?.value || 1),
            printerLayout: shadow.getElementById('inp-prn-layout')?.value || 'grid',
            printerColumns: Number(shadow.getElementById('inp-prn-cols')?.value || 2),
            printerScale: Number(shadow.getElementById('inp-prn-scale')?.value || 100),
            printerPhotoMode: shadow.getElementById('inp-prn-photo-mode')?.value || 'all',
            tabOrder,
            hiddenTabs,
            showPhotoOverlays: shadow.getElementById('inp-photo-overlays')?.checked !== false,
            hideArchived: shadow.getElementById('inp-hide-archived')?.checked === true,
            enableAdvancedOptions: shadow.getElementById('inp-adv-options')?.checked === true,
            maintenanceKg: Math.max(0, Number(shadow.getElementById('inp-maint-kg')?.value ?? 10)),
            notifyHmsError: shadow.getElementById('inp-hms-on')?.checked !== false,
            notifyPrintDone: shadow.getElementById('inp-done-on')?.checked === true,
            notifyDryDone: shadow.getElementById('inp-dry-done-on')?.checked === true,
            flowsEnabled: shadow.getElementById('inp-flows-enabled')?.checked !== false,
            abrasiveCheck: shadow.getElementById('inp-abrasive-on')?.checked !== false,
            lowStockG: threshold,
            notifyLowStock: lowChecked,
            notifyInsufficient: insuffChecked,
            deductOnFail: failChecked,
            notifyServices: svc,
            deletedPrinters: this._getDeletedPrinters(),
          };
          const payloadObj = { printers: printerCfg, settings: settingsObj };
          localStorage.setItem('spoolmanscale_printers_config', JSON.stringify(payloadObj));
          if (settingsObj.language && settingsObj.language !== 'auto') {
            localStorage.setItem('bambuspool_lang', settingsObj.language);
          } else {
            localStorage.removeItem('bambuspool_lang');
          }
          await this._syncBackend('printers/config', payloadObj, true);
          this._renderStatusPills();
          if (this._hass.states?.['automation.spoolmanscale_publish_dynamic_ams_printer_registry']) {
            try {
              await this._hass.callService('automation', 'trigger', {
                entity_id: 'automation.spoolmanscale_publish_dynamic_ams_printer_registry',
                skip_condition: true,
              });
            } catch (_e) {}
          }
          this._lastPrintersSig = '';
          this._refreshTabLabels();
          this._applyTabLayout();
          this._renderPrinters();
          this._renderHistory();
          this._renderDrySessions();
          const libCard = this.shadowRoot?.querySelector('spoolman-library-card');
          if (libCard && this._hass) libCard.hass = this._hass;
          msgEl.style.color = '#16a34a';
          msgEl.textContent = this._t('saved');
          setTimeout(() => {
            if (msgEl) msgEl.textContent = '';
          }, 2500);
        } catch (err) {
          msgEl.style.color = '#ef4444';
          msgEl.textContent = `Fout: ${err?.message || err}`;
        }
      });

      shadow.getElementById('btn-test-notify').addEventListener('click', async () => {
        if (!this._hass) return;
        const msgEl = shadow.getElementById('save-msg');
        const targets = [...selectedSet];
        if (!targets.length) {
          msgEl.style.color = '#ef4444';
          msgEl.textContent = this._t('select_recipient');
          return;
        }
        try {
          msgEl.style.color = '#64748b';
          msgEl.textContent = this._t('sending_test');
          for (const fullSvc of targets) {
            const [dom, svcName] = fullSvc.split('.', 2);
            if (!dom || !svcName) continue;
            await this._hass.callService(dom, svcName, {
              title: this._t('test_title'),
              message: this._t('test_body'),
            });
          }
          msgEl.style.color = '#22c55e';
          msgEl.textContent = `${this._t('test_sent')} (${targets.length})!`;
          setTimeout(() => {
            if (msgEl) msgEl.textContent = '';
          }, 3000);
        } catch (err) {
          msgEl.style.color = '#ef4444';
          msgEl.textContent = `${this._t('err_prefix')}: ${err?.message || err}`;
        }
      });

      const scaleInp = shadow.getElementById('inp-prn-scale');
      const scaleVal = shadow.getElementById('lbl-prn-scale-val');
      if (scaleInp && scaleVal) {
        scaleInp.addEventListener('input', () => { scaleVal.textContent = `${scaleInp.value}%`; });
      }
      shadow.querySelectorAll('.btn-app-preset').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = btn.getAttribute('data-preset');
          const presets = {
            desktop_compact: { layout: 'horizontal', cols: 2, scale: 70, photo: 'all', amsCols: 2 },
            desktop_grid4: { layout: 'grid', cols: 4, scale: 80, photo: 'all', amsCols: 1 },
            mobile: { layout: 'grid', cols: 1, scale: 75, photo: 'desktop', amsCols: 1 },
          };
          const cfg = presets[p];
          if (!cfg) return;
          const setVal = (id, v) => { const el = shadow.getElementById(id); if (el) el.value = String(v); };
          setVal('inp-prn-layout', cfg.layout);
          setVal('inp-prn-cols', cfg.cols);
          setVal('inp-prn-scale', cfg.scale);
          if (scaleVal) scaleVal.textContent = `${cfg.scale}%`;
          setVal('inp-prn-photo-mode', cfg.photo);
          setVal('inp-ams-cols', cfg.amsCols);
          const pm = shadow.getElementById('preset-msg');
          if (pm) pm.textContent = this._t('preset_applied');
        });
      });

      const tabList = shadow.getElementById('tab-order-list');
      if (tabList) {
        const updateArrowState = () => {
          const rows = [...tabList.querySelectorAll('.tab-order-row')];
          rows.forEach((r, idx) => {
            const up = r.querySelector('.btn-tab-up');
            const dn = r.querySelector('.btn-tab-down');
            if (up) { up.disabled = idx === 0; up.style.opacity = idx === 0 ? '0.35' : '1'; }
            if (dn) { dn.disabled = idx === rows.length - 1; dn.style.opacity = idx === rows.length - 1 ? '0.35' : '1'; }
          });
        };
        updateArrowState();
        tabList.querySelectorAll('.btn-tab-up').forEach((btn) => {
          btn.addEventListener('click', () => {
            const row = btn.closest('.tab-order-row');
            if (row?.previousElementSibling) {
              tabList.insertBefore(row, row.previousElementSibling);
              updateArrowState();
            }
          });
        });
        tabList.querySelectorAll('.btn-tab-down').forEach((btn) => {
          btn.addEventListener('click', () => {
            const row = btn.closest('.tab-order-row');
            if (row?.nextElementSibling) {
              tabList.insertBefore(row.nextElementSibling, row);
              updateArrowState();
            }
          });
        });
        const setTabVis = (btn, visible) => {
          btn.setAttribute('data-vis', visible ? '1' : '0');
          btn.style.opacity = visible ? '1' : '0.45';
          const ico = btn.querySelector('ha-icon');
          if (ico) ico.setAttribute('icon', visible ? 'mdi:eye' : 'mdi:eye-off');
        };
        const askChoice = (message, choices) => {
          const ov = document.createElement('div');
          ov.style.cssText = 'position:fixed;inset:0;z-index:10002;background:rgba(2,6,23,0.55);display:flex;align-items:center;justify-content:center;padding:16px;';
          const card = document.createElement('div');
          card.style.cssText = 'width:min(420px,100%);background:var(--card-background-color,#fff);color:var(--primary-text-color,#0f172a);border-radius:14px;border:1px solid rgba(148,163,184,0.3);box-shadow:0 20px 50px rgba(0,0,0,0.3);padding:18px;';
          const p = document.createElement('div');
          p.style.cssText = 'font-size:13.5px;font-weight:700;line-height:1.45;margin-bottom:14px;';
          p.textContent = message;
          const btns = document.createElement('div');
          btns.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;';
          choices.forEach((ch) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = ch.label;
            b.style.cssText = ch.primary
              ? 'padding:7px 13px;border-radius:9px;border:none;background:#0d7377;color:#fff;font-weight:700;font-size:12.5px;cursor:pointer;'
              : 'padding:7px 13px;border-radius:9px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-weight:600;font-size:12.5px;cursor:pointer;';
            b.addEventListener('click', () => { ov.remove(); ch.onSelect(); });
            btns.appendChild(b);
          });
          card.appendChild(p);
          card.appendChild(btns);
          ov.appendChild(card);
          shadow.appendChild(ov);
        };

        const flowsCb = shadow.getElementById('inp-flows-enabled');
        if (flowsCb) {
          flowsCb.addEventListener('change', () => {
            if (!flowsCb.checked) {
              const flowsEye = tabList.querySelector('.tab-order-row[data-tid="flows"] .btn-tab-eye');
              if (flowsEye && flowsEye.getAttribute('data-vis') !== '0') {
                askChoice(this._t('flows_off_ask'), [
                  { label: this._t('cancel'), onSelect: () => { flowsCb.checked = true; } },
                  { label: this._t('flows_keep_tab'), onSelect: () => {} },
                  { label: this._t('flows_hide_tab'), primary: true, onSelect: () => { setTabVis(flowsEye, false); } },
                ]);
              }
            }
          });
        }

        tabList.querySelectorAll('.btn-tab-eye').forEach((btn) => {
          btn.addEventListener('click', () => {
            const isVis = btn.getAttribute('data-vis') !== '0';
            if (isVis) {
              const visCount = tabList.querySelectorAll('.btn-tab-eye[data-vis="1"]').length;
              if (visCount <= 1) {
                const msgEl = shadow.getElementById('save-msg');
                if (msgEl) {
                  msgEl.style.color = '#ef4444';
                  msgEl.textContent = this._t('tab_min_one');
                  setTimeout(() => { if (msgEl) msgEl.textContent = ''; }, 2500);
                }
                return;
              }
              setTabVis(btn, false);
              return;
            }
            const tid = btn.closest('.tab-order-row')?.getAttribute('data-tid');
            if (tid === 'flows' && flowsCb && !flowsCb.checked) {
              askChoice(this._t('flows_tab_ask'), [
                { label: this._t('cancel'), onSelect: () => {} },
                { label: this._t('flows_only_tab'), onSelect: () => { setTabVis(btn, true); } },
                { label: this._t('flows_and_enable'), primary: true, onSelect: () => { setTabVis(btn, true); flowsCb.checked = true; } },
              ]);
              return;
            }
            setTabVis(btn, true);
          });
        });
      }

      this._refreshSettingsMqttFeed();
      document.body.appendChild(host);
    }

    _applyTabLayout() {
      const sr = this.shadowRoot;
      const bar = sr?.querySelector('.tab-bar');
      const statusGrp = sr?.querySelector('.status-group');
      if (!bar || !statusGrp) return;
      const g = this._getGlobalSettings();
      const hidden = new Set(g.hiddenTabs || []);
      for (const tid of g.tabOrder) {
        const btn = bar.querySelector(`.tab-btn[data-tab="${tid}"]`);
        if (!btn) continue;
        bar.insertBefore(btn, statusGrp);
        btn.style.display = hidden.has(tid) ? 'none' : '';
      }
      if (hidden.has(this._activeTab)) {
        const firstVis = g.tabOrder.find((t) => !hidden.has(t)) || 'printers';
        this._switchTab(firstVis);
      }
    }

    _switchTab(tab) {
      const g = this._getGlobalSettings();
      const hidden = new Set(g.hiddenTabs || []);
      const validTabs = ['printers', 'filaments', 'history', 'drying', 'viewer', 'flows'];
      let valid = validTabs.includes(tab) ? tab : 'printers';
      if (hidden.has(valid)) {
        valid = g.tabOrder.find((t) => !hidden.has(t)) || 'printers';
      }
      this._activeTab = valid;
      sessionStorage.setItem(STORAGE_KEY, valid);
      const sr = this.shadowRoot;
      sr.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tab') === valid);
      });
      validTabs.forEach((p) => {
        sr.getElementById(`pane-${p}`)?.classList.toggle('active', p === valid);
      });
      const viewerEl = sr.getElementById('stl-viewer-el');
      if (viewerEl && this._hass) viewerEl.hass = this._hass;
      const flowEl = sr.getElementById('flow-builder-el');
      if (flowEl && this._hass) flowEl.hass = this._hass;
    }

    _renderDrySessions() {
      if (!this._hass) return;
      const sr = this.shadowRoot;
      const tbody = sr.getElementById('dry-tbody');
      const summary = sr.getElementById('dry-summary');
      if (!tbody || !summary) return;

      const states = this._hass.states || {};
      const dryAttrs = (states['sensor.bambuspool_dry_log'] || states['sensor.spoolmanscale_dry_log'])?.attributes || {};
      const sessions = Array.isArray(dryAttrs.sessions) ? dryAttrs.sessions : [];

      const getSpoolAttrs = (sid) => lookupCachedSpool(states, sid)?.attributes || {};

      const enriched = sessions.map((sess, origIdx) => {
        const ids = Array.isArray(sess.spools) ? sess.spools.map((x) => Number(x)).filter((x) => x > 0) : [];
        const spoolObjs = ids.map((sid) => {
          const spAttrs = getSpoolAttrs(sid);
          const hex = normalizeHex(spAttrs.filament_color_hex);
          const name = spAttrs.filament_name
            ? `${spAttrs.filament_vendor_name ? `${spAttrs.filament_vendor_name} · ` : ''}${spAttrs.filament_name}`
            : `${this._t('spool_lbl')} #${sid}`;
          return { id: sid, hex, name, archived: Boolean(spAttrs.archived) };
        });
        return { ...sess, origIdx, spoolObjs };
      });

      const filtered = enriched.filter((s) => {
        if (!this._drySearch) return true;
        const spoolHay = s.spoolObjs.map((o) => `#${o.id} ${o.name}`).join(' ');
        const hay = `${s.source || ''} ${s.temp_c || ''} ${s.duration || ''} ${spoolHay}`.toLowerCase();
        return hay.includes(this._drySearch);
      });

      const activeWrap = sr.getElementById('active-drying-wrap');
      if (activeWrap) {
        const dryingUnits = this._discoverDryingUnits();
        const unitBySource = new Map(dryingUnits.map((u) => [u.sourceLabel, u]));
        let activeList = enriched.filter((s) => s.status === 'active');

        for (const u of dryingUnits) {
          if (states[u.binEid]?.state !== 'on') continue;
          if (activeList.some((s) => s.source === u.sourceLabel)) continue;
          const fallbackStart = states[u.binEid]?.last_changed || new Date().toISOString();
          const targetTemp = Number(states[u.targetTempEid]?.state);
          const targetDurH = Number(states[u.targetDurEid]?.state);
          const shortPrefix = u.px.split('_')[0];
          const liveIds = [1, 2, 3, 4]
            .map((slot) => {
              const slotEid =
                states[`sensor.bambuspool_${u.px}_ams_${u.amsNum}_slot_${slot}_spool`]
                  ? `sensor.bambuspool_${u.px}_ams_${u.amsNum}_slot_${slot}_spool`
                  : states[`sensor.bambuspool_${shortPrefix}_ams_${u.amsNum}_slot_${slot}_spool`]
                    ? `sensor.bambuspool_${shortPrefix}_ams_${u.amsNum}_slot_${slot}_spool`
                    : u.amsNum === 1 && states[`sensor.${shortPrefix}_ams_slot_${slot}_spool`]
                      ? `sensor.${shortPrefix}_ams_slot_${slot}_spool`
                      : `input_number.ams_${u.px}_ams_${u.amsNum}_slot_${slot}_spool_id`;
              return Number(states[slotEid]?.state || 0);
            })
            .filter((sid) => sid > 0);
          const spoolObjs = [...new Set(liveIds)].map((sid) => {
            const spAttrs = getSpoolAttrs(sid);
            return {
              id: sid,
              hex: normalizeHex(spAttrs.filament_color_hex),
              name: spAttrs.filament_name
                ? `${spAttrs.filament_vendor_name ? `${spAttrs.filament_vendor_name} · ` : ''}${spAttrs.filament_name}`
                : `Spoel #${sid}`,
              archived: Boolean(spAttrs.archived),
            };
          });
          activeList = [
            {
              id: `live_${u.px}_ams_${u.amsNum}`,
              status: 'active',
              ts: fallbackStart,
              start_ts: fallbackStart,
              end_ts: null,
              source: u.sourceLabel,
              printer_prefix: u.px,
              temp_entity: u.tempEid,
              hum_entity: u.humEid,
              temp_c: Number.isFinite(targetTemp) ? Math.round(targetTemp) : null,
              duration: Number.isFinite(targetDurH) ? String(targetDurH) : null,
              spools: liveIds,
              spoolObjs,
              samples: [],
            },
            ...activeList,
          ];
        }

        if (!activeList.length) {
          activeWrap.innerHTML = `
            <div class="dry-empty-banner">
              <ha-icon icon="mdi:air-humidifier" style="--mdc-icon-size:18px;opacity:0.7;"></ha-icon>
              <span>${this._t('no_active_drying')}</span>
            </div>`;
        } else {
          const prevCharts = new Map();
          activeWrap.querySelectorAll('spoolman-drying-chart[data-active-chart-id]').forEach((el) => {
            prevCharts.set(el.getAttribute('data-active-chart-id'), el);
          });

          activeWrap.innerHTML = activeList
            .map((s, aIdx) => {
              const cid = s.id || `active_${aIdx}`;
              const matchedUnit = unitBySource.get(s.source) || dryingUnits[0] || null;
              const curTemp = matchedUnit ? Number(states[matchedUnit.tempEid]?.state) : NaN;
              const curHum = matchedUnit ? Number(states[matchedUnit.humEid]?.state) : NaN;
              const remH = matchedUnit ? Number(states[matchedUnit.remEid]?.state) : NaN;
              const dryMat = matchedUnit ? states[matchedUnit.matEid]?.state || '' : '';
              const startIso = s.start_ts || s.ts;
              const elapsedMin = Math.max(0, Math.round((Date.now() - new Date(startIso).getTime()) / 60000));
              const durLabel = s.duration ? `${s.duration}u` : '—';
              const remMin = Number.isFinite(remH) && remH > 0 ? Math.round(remH * 60) : null;
              const tempText = Number.isFinite(curTemp)
                ? `${curTemp.toFixed(1)} °C${s.temp_c ? ` / ${s.temp_c} °C` : ''}`
                : s.temp_c
                  ? `${s.temp_c} °C`
                  : '—';
              const humText = Number.isFinite(curHum) ? `${Math.round(curHum)}% RH` : '—';
              return `
                <ha-card class="active-dry-card">
                  <div class="active-dry-top">
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                      <span class="active-dry-badge"><span class="pulse-dot"></span>${this._t('active_lbl')}</span>
                      <span style="font-size:16px;font-weight:700;">${escapeHtml(s.source || 'AMS')}${dryMat && dryMat !== 'unknown' ? ` · ${escapeHtml(dryMat)}` : ''}</span>
                    </div>
                    <div style="font-size:12.5px;color:var(--secondary-text-color);">
                      ${this._t('started_lbl')}: <b>${escapeHtml(formatDateTime(startIso))}</b>
                    </div>
                  </div>
                  <div class="active-dry-metrics">
                    <div class="dry-metric-box">
                      <div class="dry-metric-lbl">${this._t('th_temp')}</div>
                      <div class="dry-metric-val" style="color:#f97316;">${escapeHtml(tempText)}</div>
                    </div>
                    <div class="dry-metric-box">
                      <div class="dry-metric-lbl">${this._t('humidity_lbl')}</div>
                      <div class="dry-metric-val" style="color:#0ea5e9;">${escapeHtml(humText)}</div>
                    </div>
                    <div class="dry-metric-box">
                      <div class="dry-metric-lbl">${this._t('elapsed_lbl')}</div>
                      <div class="dry-metric-val">${escapeHtml(formatDuration(elapsedMin))}</div>
                    </div>
                    <div class="dry-metric-box">
                      <div class="dry-metric-lbl">${this._t('target_rem_lbl')}</div>
                      <div class="dry-metric-val">${escapeHtml(durLabel)}${remMin !== null ? ` · ${this._t('rem_prefix')} ${escapeHtml(formatDuration(remMin))}` : ''}</div>
                    </div>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:12px;">
                    <span style="font-size:12px;font-weight:600;color:var(--secondary-text-color);margin-right:4px;">${this._t('linked_spools')}</span>
                    ${
                      s.spoolObjs.length
                        ? s.spoolObjs
                            .map(
                              (o) => `
                              <span class="spool-chip dry-spool-chip" data-dry-sid="${o.id}" style="cursor:pointer;padding:3px 9px;border-radius:999px;background:var(--card-background-color,#fff);border:1px solid rgba(148,163,184,0.22);">
                                <span class="swatch" style="background:${escapeHtml(o.hex)};"></span>
                                <span>#${o.id} · ${escapeHtml(o.name)}</span>
                              </span>`
                            )
                            .join('')
                        : `<span style="font-size:12.5px;color:var(--secondary-text-color);">${this._t('no_assigned_spools')}</span>`
                    }
                  </div>
                  <div class="active-chart-slot" data-slot-cid="${escapeHtml(cid)}"></div>
                </ha-card>`;
            })
            .join('');

          activeList.forEach((s, aIdx) => {
            const cid = s.id || `active_${aIdx}`;
            const slotEl = activeWrap.querySelector(`.active-chart-slot[data-slot-cid="${cid}"]`);
            if (!slotEl) return;
            const chartEl = prevCharts.get(cid) || document.createElement('spoolman-drying-chart');
            chartEl.setAttribute('data-active-chart-id', cid);
            chartEl.hass = this._hass;
            chartEl.session = s;
            slotEl.appendChild(chartEl);
          });

          activeWrap.querySelectorAll('.dry-spool-chip').forEach((chip) => {
            chip.addEventListener('click', (ev) => {
              ev.stopPropagation();
              const sid = Number(chip.getAttribute('data-dry-sid'));
              if (!Number.isFinite(sid) || sid <= 0) return;
              window.dispatchEvent(
                new CustomEvent('ll-custom', {
                  detail: { spool_detail: { spool_id: sid, title: this._t('active_dry_sess') } },
                })
              );
            });
          });
        }
      }

      summary.textContent = `${filtered.length} droogsessie${filtered.length === 1 ? '' : 's'}`;

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty">${this._t('dry_empty')}</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map((s) => {
          const rowKey = s.id || `${s.ts}_${s.origIdx}`;
          const isExpanded = this._expandedDrySessions.has(rowKey);
          const isAct = s.status === 'active';
          return `
          <tr class="dry-hist-row" data-dry-key="${escapeHtml(rowKey)}" style="cursor:pointer;">
            <td style="white-space:nowrap;">
              ${escapeHtml(formatDateTime(s.start_ts || s.ts))}
              ${isAct ? `<span class="active-dry-badge" style="margin-left:6px;padding:1px 7px;font-size:10.5px;">${this._t('active_lbl')}</span>` : ''}
            </td>
            <td><span class="printer-pill" style="${this._printerColorStyle(s.source)}">${escapeHtml(s.source || 'AMS')}</span></td>
            <td>${s.temp_c !== null && s.temp_c !== undefined ? `${escapeHtml(String(s.temp_c))} °C` : '—'}</td>
            <td>${s.duration ? `${escapeHtml(String(s.duration))}${/^\d+$/.test(String(s.duration)) ? 'u' : ''}` : '—'}</td>
            <td>
              ${
                s.spoolObjs.length
                  ? `<div style="display:flex;flex-wrap:wrap;gap:6px;">
                      ${s.spoolObjs
                        .map(
                          (o) => `
                          <span class="spool-chip dry-spool-chip" data-dry-sid="${o.id}" style="cursor:pointer;padding:3px 8px;border-radius:999px;background:rgba(148,163,184,0.12);">
                            <span class="swatch" style="background:${escapeHtml(o.hex)};"></span>
                            <span>#${o.id} · ${escapeHtml(o.name)}</span>${o.archived ? `<span class="archive-pill">${this._t('archive_badge')}</span>` : ''}
                          </span>`
                        )
                        .join('')}
                    </div>`
                  : `<span>${this._t('no_assigned_ams')}</span>`
              }
            </td>
            <td style="text-align:right;white-space:nowrap;">
              <button class="dry-chart-btn" data-dry-key="${escapeHtml(rowKey)}" type="button" title="Grafiek tonen/verbergen" style="appearance:none;border:none;background:${isExpanded ? 'rgba(14,165,233,0.22)' : 'rgba(14,165,233,0.12)'};color:#0ea5e9;width:30px;height:30px;border-radius:8px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin-right:4px;">
                <ha-icon icon="mdi:chart-line" style="--mdc-icon-size:17px;"></ha-icon>
              </button>
              <button class="dry-del-btn" data-dry-orig-idx="${s.origIdx}" type="button" title="${this._t('del_dry_tip')}" style="appearance:none;border:none;background:rgba(239,68,68,0.12);color:#ef4444;width:30px;height:30px;border-radius:8px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">
                <ha-icon icon="mdi:delete-outline" style="--mdc-icon-size:17px;"></ha-icon>
              </button>
            </td>
          </tr>
          ${
            isExpanded
              ? `<tr class="dry-chart-row"><td colspan="6"><div class="dry-row-chart-slot" data-dry-key="${escapeHtml(rowKey)}"></div></td></tr>`
              : ''
          }`;
        })
        .join('');

      filtered.forEach((s) => {
        const rowKey = s.id || `${s.ts}_${s.origIdx}`;
        if (!this._expandedDrySessions.has(rowKey)) return;
        const slot = tbody.querySelector(`.dry-row-chart-slot[data-dry-key="${rowKey}"]`);
        if (!slot) return;
        const chartEl = document.createElement('spoolman-drying-chart');
        chartEl.hass = this._hass;
        chartEl.session = s;
        slot.appendChild(chartEl);
      });

      const toggleRow = (key) => {
        if (this._expandedDrySessions.has(key)) this._expandedDrySessions.delete(key);
        else this._expandedDrySessions.add(key);
        this._renderDrySessions();
      };

      tbody.querySelectorAll('.dry-hist-row').forEach((row) => {
        row.addEventListener('click', () => {
          const k = row.getAttribute('data-dry-key');
          if (k) toggleRow(k);
        });
      });
      tbody.querySelectorAll('.dry-chart-btn').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const k = btn.getAttribute('data-dry-key');
          if (k) toggleRow(k);
        });
      });

      tbody.querySelectorAll('.dry-del-btn').forEach((btn) => {
        btn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          if (!this._hass) return;
          const origIdx = Number(btn.getAttribute('data-dry-orig-idx'));
          if (!Number.isFinite(origIdx) || origIdx < 0 || origIdx >= sessions.length) return;
          const removed = sessions[origIdx];
          const newSessions = sessions.filter((_, i) => i !== origIdx);
          const prevLogs = dryAttrs.logs && typeof dryAttrs.logs === 'object' ? { ...dryAttrs.logs } : {};
          const affectedIds = new Set(
            Array.isArray(removed?.spools) ? removed.spools.map((x) => String(Number(x))).filter((x) => Number(x) > 0) : []
          );
          for (const [sidKey, tsVal] of Object.entries(prevLogs)) {
            if (removed?.ts && String(tsVal) === String(removed.ts)) {
              affectedIds.add(sidKey);
            }
          }
          for (const sidKey of affectedIds) {
            const sidNum = Number(sidKey);
            let latestTs = null;
            let latestMs = -1;
            for (const sess of newSessions) {
              const sIds = Array.isArray(sess.spools) ? sess.spools.map((x) => Number(x)) : [];
              if (sIds.includes(sidNum) && sess.ts) {
                const ms = new Date(sess.ts).getTime();
                if (!Number.isNaN(ms) && ms > latestMs) {
                  latestMs = ms;
                  latestTs = sess.ts;
                }
              }
            }
            if (latestTs) prevLogs[sidKey] = latestTs;
            else delete prevLogs[sidKey];
          }
          try {
            await this._syncBackend('dry_log', { logs: prevLogs, sessions: newSessions }, true);
          } catch (err) {
            console.error('Failed to delete drying session:', err);
          }
        });
      });

      tbody.querySelectorAll('.dry-spool-chip').forEach((chip) => {
        chip.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const sid = Number(chip.getAttribute('data-dry-sid'));
          if (!Number.isFinite(sid) || sid <= 0) return;
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_detail: {
                  spool_id: sid,
                  title: 'Droogsessie',
                },
              },
            })
          );
        });
      });
    }

    _renderHistory() {
      if (!this._hass) return;
      const sr = this.shadowRoot;
      const tbody = sr.getElementById('hist-tbody');
      const summary = sr.getElementById('hist-summary');
      if (!tbody || !summary) return;

      const states = this._hass.states || {};
      const rawLogs = (states['sensor.bambuspool_print_log'] || states['sensor.spoolmanscale_print_log'])?.attributes?.logs;
      const groupedMap = new Map();

      if (rawLogs && typeof rawLogs === 'object') {
        for (const [sidStr, list] of Object.entries(rawLogs)) {
          if (!Array.isArray(list)) continue;
          const sid = Number(sidStr);
          const spAttrs = lookupCachedSpool(states, sid)?.attributes || {};
          const rawSpoolPrice = Number(states[`sensor.spoolman_spool_${sid}_price`]?.state ?? spAttrs.price);
          const rawFilPrice = Number(spAttrs.filament_price);
          const spPrice =
            Number.isFinite(rawSpoolPrice) && rawSpoolPrice > 0
              ? rawSpoolPrice
              : Number.isFinite(rawFilPrice) && rawFilPrice > 0
                ? rawFilPrice
                : NaN;
          const initW = Number(spAttrs.initial_weight || 1000);
          const hex = normalizeHex(spAttrs.filament_color_hex);
          const spoolName = spAttrs.filament_name
            ? `${spAttrs.filament_vendor_name ? `${spAttrs.filament_vendor_name} · ` : ''}${spAttrs.filament_name}`
            : `${this._t('spool_lbl')} #${sid}`;

          for (const item of list) {
            const costEur =
              item.cost_eur !== undefined
                ? Number(item.cost_eur)
                : Number.isFinite(spPrice) && spPrice > 0 && initW > 0
                  ? (Number(item.used_g || 0) / initW) * spPrice
                  : null;
            const validCost = costEur !== null && Number.isFinite(costEur) ? costEur : null;
            const key = `${item.ts || ''}__${item.printer || ''}__${item.job || ''}`;
            const spoolItem = {
              spool_id: sid,
              slot: item.slot,
              used_g: Number(item.used_g || 0),
              hex,
              spoolName,
              archived: Boolean(spAttrs.archived),
              costEur: validCost,
            };
            if (!groupedMap.has(key)) {
              groupedMap.set(key, {
                ts: item.ts,
                printer: item.printer,
                job: item.job,
                duration_min: item.duration_min,
                layers: item.layers,
                image: item.image || '',
                failed: Boolean(item.failed) || String(item.job || '').includes('(Mislukt'),
                fail_pct: item.fail_pct !== undefined ? Number(item.fail_pct) : null,
                deducted: item.deducted !== false,
                total_weight_g: Number(item.total_weight_g || 0),
                used_g: Number(item.used_g || 0),
                costEur: validCost,
                spool_id: sid,
                slot: item.slot,
                spools: [spoolItem],
              });
            } else {
              const g = groupedMap.get(key);
              g.spools.push(spoolItem);
              g.used_g = Number((g.used_g + spoolItem.used_g).toFixed(2));
              if (!g.image && item.image) g.image = item.image;
              if (Number(item.total_weight_g || 0) > g.total_weight_g) {
                g.total_weight_g = Number(item.total_weight_g || 0);
              }
              if (validCost !== null) {
                g.costEur = (g.costEur ?? 0) + validCost;
              }
            }
          }
        }
      }

      const entries = [...groupedMap.values()].map((g) => {
        g.spools.sort((a, b) => (Number(a.slot) || 99) - (Number(b.slot) || 99));
        if (g.total_weight_g > g.used_g) {
          g.display_weight_g = g.total_weight_g;
        } else {
          g.display_weight_g = g.used_g;
        }
        return g;
      });

      entries.sort((a, b) => new Date(b.ts || 0).getTime() - new Date(a.ts || 0).getTime());

      const filtered = entries.filter((e) => {
        if (this._historyPrinter !== 'ALL' && e.printer !== this._historyPrinter) return false;
        if (this._historySearch) {
          const spoolHay = e.spools.map((s) => `${s.spoolName || ''} #${s.spool_id}`).join(' ');
          const hay = `${e.job || ''} ${spoolHay} ${e.printer || ''}`.toLowerCase();
          if (!hay.includes(this._historySearch)) return false;
        }
        return true;
      });

      const totalG = filtered.reduce((acc, e) => acc + (Number(e.display_weight_g) || 0), 0);
      const totalMins = filtered.reduce((acc, e) => acc + (Number(e.duration_min) || 0), 0);
      const totalCost = filtered.reduce((acc, e) => acc + (e.costEur || 0), 0);
      const hasAnyCost = filtered.some((e) => e.costEur !== null);
      const haCur = this._hass?.config?.currency || 'EUR';
      summary.textContent = `${filtered.length} print${filtered.length === 1 ? '' : 's'} · ${totalG.toFixed(1)} g ${this._t('th_used').toLowerCase()}${totalMins > 0 ? ` · ${formatDuration(totalMins)}` : ''}${hasAnyCost ? ` · ${formatEur(totalCost, haCur)}` : ''}`;

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" class="empty">${this._t('hist_empty')}</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map((e, idx) => {
          const imgSrc = e.image || '';
          const slots = [...new Set(e.spools.map((s) => s.slot).filter(Boolean))].sort((a, b) => a - b);
          const slotLabel = slots.length ? ` · ${slots.map((s) => `S${s}`).join(', ')}` : '';
          const spoolsHtml =
            e.spools.length > 1
              ? `<div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${e.spools
                    .map(
                      (sp) => `
                      <span class="spool-chip" style="padding:2px 7px;border-radius:999px;background:rgba(148,163,184,0.12);font-size:12px;">
                        <span class="swatch" style="background:${escapeHtml(sp.hex)};"></span>
                        <span>#${sp.spool_id} (${Number(sp.used_g || 0).toFixed(1)} g)</span>${sp.archived ? `<span class="archive-pill">${this._t('archive_badge')}</span>` : ''}
                      </span>`
                    )
                    .join('')}
                </div>`
              : `<span class="spool-chip">
                  <span class="swatch" style="background:${escapeHtml(e.spools[0]?.hex || '')};"></span>
                  <span>#${e.spools[0]?.spool_id || e.spool_id} · ${escapeHtml(e.spools[0]?.spoolName || '')}</span>${e.spools[0]?.archived ? `<span class="archive-pill">${this._t('archive_badge')}</span>` : ''}
                </span>`;
          return `
          <tr data-hist-idx="${idx}">
            <td>
              ${
                imgSrc
                  ? `<img class="print-thumb" data-img-src="${escapeHtml(imgSrc)}" data-img-title="${escapeHtml(e.job || this._t('print_img_alt'))}" src="${escapeHtml(imgSrc)}" alt="Print" title="${this._t('click_zoom')}" loading="lazy" />`
                  : `<div class="print-thumb-empty" title="${this._t('no_cover')}"><ha-icon icon="mdi:cube-outline" style="--mdc-icon-size:20px;opacity:0.7;"></ha-icon></div>`
              }
            </td>
            <td style="white-space:nowrap;">${escapeHtml(formatDateTime(e.ts))}</td>
            <td style="font-weight:600;">${escapeHtml(e.job || this._t('unknown'))}${e.failed ? `<span class="fail-pill">${this._t('failed')}${e.fail_pct !== null && Number.isFinite(e.fail_pct) ? ` ${e.fail_pct}%` : ''}</span>` : ''}</td>
            <td><span class="printer-pill" style="${this._printerColorStyle(e.printer)}">${escapeHtml(e.printer || '—')}${escapeHtml(slotLabel)}</span></td>
            <td>${spoolsHtml}</td>
            <td style="white-space:nowrap;">${escapeHtml(formatDuration(e.duration_min))}</td>
            <td>${e.layers ? escapeHtml(String(e.layers)) : '—'}</td>
            <td class="used-val">-${Number(e.display_weight_g || 0).toFixed(2)} g</td>
            <td style="white-space:nowrap;">${e.costEur !== null ? escapeHtml(formatEur(e.costEur, haCur)) : '—'}</td>
          </tr>`;
        })
        .join('');

      tbody.querySelectorAll('.print-thumb[data-img-src]').forEach((img) => {
        img.addEventListener('click', (ev) => {
          ev.stopPropagation();
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_image: {
                  src: img.getAttribute('data-img-src'),
                  title: img.getAttribute('data-img-title') || '',
                },
              },
            })
          );
        });
      });

      tbody.querySelectorAll('tr[data-hist-idx]').forEach((row) => {
        row.addEventListener('click', () => {
          const idx = Number(row.getAttribute('data-hist-idx'));
          const entry = filtered[idx];
          if (!entry) return;
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_detail: {
                  spool_id: entry.spool_id,
                  print_entry: entry,
                  title: this._t('hist_title'),
                },
              },
            })
          );
        });
      });
    }
  }

  if (!customElements.get('spoolman-tabs-card')) {
    customElements.define('spoolman-tabs-card', SpoolmanTabsCard);
  }

  class SpoolmanTabsCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._config = {};
      this._hass = null;
      this._built = false;
    }

    setConfig(config) {
      this._config = { ...(config || {}) };
      if (!this._built) this._build();
      this._sync();
    }

    set hass(hass) {
      this._hass = hass;
      if (this._built) this._syncLabels();
    }

    _t(k) {
      const states = this._hass?.states || {};
      const pref =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        'auto';
      const lang = pref !== 'auto' ? pref : String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
    }

    _build() {
      this._built = true;
      this.shadowRoot.innerHTML = `
        <style>
          .ed { display: flex; flex-direction: column; gap: 12px; padding: 6px 0; font-family: var(--ha-font-family, system-ui, sans-serif); }
          .row { display: flex; flex-direction: column; gap: 4px; }
          label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color, #64748b); }
          select { width: 100%; box-sizing: border-box; height: 38px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); padding: 0 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; }
          .note { font-size: 12px; color: var(--secondary-text-color, #64748b); line-height: 1.4; }
        </style>
        <div class="ed">
          <div class="row">
            <label for="ed-tab" id="lbl-tab"></label>
            <select id="ed-tab">
              <option value="last" id="opt-last"></option>
              <option value="printers" id="opt-printers"></option>
              <option value="filaments" id="opt-filaments"></option>
              <option value="history" id="opt-history"></option>
              <option value="drying" id="opt-drying"></option>
              <option value="viewer" id="opt-viewer"></option>
              <option value="flows" id="opt-flows"></option>
            </select>
          </div>
          <div class="note" id="lbl-note"></div>
        </div>`;
      this.shadowRoot.getElementById('ed-tab').onchange = (e) => {
        this._config = { ...this._config, default_tab: e.target.value };
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
      };
      this._syncLabels();
    }

    _syncLabels() {
      const sr = this.shadowRoot;
      const set = (id, k) => { const el = sr.getElementById(id); if (el) el.textContent = this._t(k); };
      set('lbl-tab', 'default_tab_lbl');
      set('opt-last', 'default_tab_last');
      set('opt-printers', 'tab_printers');
      set('opt-filaments', 'tab_filaments');
      set('opt-history', 'tab_history');
      set('opt-drying', 'tab_drying');
      set('opt-viewer', 'tab_viewer');
      set('opt-flows', 'tab_flows');
      set('lbl-note', 'settings_sub');
    }

    _sync() {
      const sel = this.shadowRoot?.getElementById('ed-tab');
      if (sel) sel.value = this._config.default_tab || 'last';
    }
  }

  if (!customElements.get('spoolman-tabs-card-editor')) {
    customElements.define('spoolman-tabs-card-editor', SpoolmanTabsCardEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'spoolman-tabs-card')) {
    window.customCards.push({
      type: 'spoolman-tabs-card',
      name: 'BambuSpool Hub (Tabs)',
      description: 'Complete BambuSpool hub with Printers, Filaments, History, Drying & 3D Viewer',
      preview: true,
    });
  }
})();
