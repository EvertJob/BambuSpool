(() => {
  const I18N = {
    nl: {
      tab_printers: 'Printers',
      tab_filaments: 'Filamenten',
      tab_history: 'Geschiedenis',
      tab_drying: 'Droogsessies',
      tab_viewer: '3D Viewer',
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
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
            align-items: start;
          }
          .printers-grid.single {
            grid-template-columns: minmax(0, 1fr);
            max-width: 720px;
            margin: 0 auto;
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
          .ams-slot-sub {
            font-size: 12px;
            color: var(--secondary-text-color);
            margin-top: 2px;
            line-height: 1.35;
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
            <ha-icon icon="mdi:hair-dryer"></ha-icon>
            <span id="lbl-tab-drying">${this._t('tab_drying')}</span>
          </button>
          <button class="tab-btn" data-tab="viewer" type="button">
            <ha-icon icon="mdi:cube-scan"></ha-icon>
            <span id="lbl-tab-viewer">${this._t('tab_viewer')}</span>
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
                <ha-icon icon="mdi:hair-dryer"></ha-icon>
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
      const initTab = gCfg.defaultTab && gCfg.defaultTab !== 'last' ? gCfg.defaultTab : this._activeTab;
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

    async _loadPrintersDb() {
      if (window.__bambuPrintersDb) {
        this._printersDb = window.__bambuPrintersDb;
        return this._printersDb;
      }
      for (const url of ['/bambuspool_static/bambu_printers.json?v=2', '/local/printers/bambu_printers.json?v=2']) {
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
      return {
        language: saved?.language || 'auto',
        spoolmanUrl: saved?.spoolmanUrl || autoSpoolman,
        scaleHost: saved?.scaleHost || '',
        defaultTab: saved?.defaultTab || 'last',
        showPhotoOverlays: saved?.showPhotoOverlays !== false,
        hideArchived: saved?.hideArchived === true,
        notifyHmsError: saved?.notifyHmsError !== false,
        notifyPrintDone: saved?.notifyPrintDone === true,
        notifyDryDone: saved?.notifyDryDone === true,
        abrasiveCheck: saved?.abrasiveCheck !== false,
        lowStockG: Number.isFinite(Number(saved?.lowStockG)) ? Number(saved.lowStockG) : 100,
        notifyLowStock: saved?.notifyLowStock !== false,
        notifyInsufficient: saved?.notifyInsufficient !== false,
        deductOnFail: saved?.deductOnFail !== false,
        notifyServices: saved?.notifyServices || '',
        maintenanceKg: Number.isFinite(Number(saved?.maintenanceKg)) ? Number(saved.maintenanceKg) : 10,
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

          const stEid = pick('sensor', ['printstatus', 'print_status']);
          const progEid = pick('sensor', ['printvoortgang', 'print_progress']);
          const remEid = pick('sensor', ['resterende_tijd', 'remaining_time']);
          const endEid = pick('sensor', ['eindtijd', 'end_time']);
          const clEid = pick('sensor', ['huidige_laag', 'current_layer']);
          const tlEid = pick('sensor', ['hoeveelheid_lagen', 'total_layers']);
          const phaseEid = pick('sensor', ['huidige_fase', 'current_stage']);
          const nozTempEid = pick('sensor', ['nozzle_temperatuur', 'nozzle_temperature']);
          const nozTgtEid = pick('sensor', ['doeltemperatuur_nozzle', 'target_nozzle_temperature']);
          const bedTempEid = pick('sensor', ['bedtemperatuur', 'bed_temperature']);
          const bedTgtEid = pick('sensor', ['doeltemperatuur_bed', 'target_bed_temperature']);
          const chambTempEid = pick('sensor', ['kamertemperatuur', 'chamber_temperature']);
          const chambTgtEid = pick('sensor', ['doeltemperatuur_kamer', 'target_chamber_temperature']);
          const weightEid = pick('sensor', ['gewicht_van_print', 'print_weight']);
          const lightEid = pick('light', ['kamerlicht', 'chamber_light']);
          const hmsEid = pick('binary_sensor', ['hms_fouten', 'hms_errors']);
          const printErrEid = pick('binary_sensor', ['printfout', 'print_error']);
          const doorEid = pick('binary_sensor', ['enclosure_deur', 'door_open']);
          const nozSizeEid = pick('sensor', ['nozzle_grootte', 'nozzle_size']);
          const nozTypeEid = pick('sensor', ['nozzle_type']);
          const bedTypeEid = pick('sensor', ['printbed_type', 'bed_type']);
          const actNozEid = pick('sensor', ['actief_mondstuk', 'active_nozzle']);
          const airDuctEid = pick('sensor', ['luchtkanaalmodus', 'air_duct_mode']);
          const totalUsedEid = pick('sensor', ['totaalgebruik', 'total_usage']);
          const skippedEid = pick('sensor', ['objecten_overgeslagen', 'skipped_objects']);
          const printableEid = pick('sensor', ['printbare_objecten', 'printable_objects']);
          const jobEid = pick('sensor', ['taaknaam', 'task_name']);
          const coverEid = pick('image', ['cover_afbeelding', 'cover_image']);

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
          const totalUsedG = Number(states[totalUsedEid]?.state || 0);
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
                      : amsNum === 1 && states[`sensor.${shortPrefix}_ams_slot_${slot}_spool`]
                        ? `sensor.${shortPrefix}_ams_slot_${slot}_spool`
                        : amsNum === 1 && states[`sensor.${px}_ams_slot_${slot}_spool`]
                          ? `sensor.${px}_ams_slot_${slot}_spool`
                          : `input_number.ams_${px}_ams_${amsNum}_slot_${slot}_spool_id`;
                  const trayEid = `sensor.${px}_ams_${amsNum}_tray_${slot}`;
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

                  let subText = this._t('empty');
                  if (sid > 0) {
                    if (sp) {
                      const restG = Math.round(Number(sp.state || 0));
                      subText = `#${sid} · ${vendor} ${filName} (${mat}) — ${restG} g`;
                    } else {
                      const wg = states[slotEid]?.attributes?.weight_g ?? 0;
                      subText = `#${sid} · ${wg} g`;
                    }
                  }

                  const cardStyle = activePrintHere
                    ? `background: color-mix(in srgb, ${hx || '#16a34a'} 34%, var(--card-background-color, #1c1c1c));`
                    : hx && sid > 0
                      ? `background: color-mix(in srgb, ${hx} 28%, var(--card-background-color, #1c1c1c)); border-color: ${hx};`
                      : '';
                  const iconColor = sid > 0 ? hx || '#16a34a' : '#94a3b8';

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
                        </div>
                        <div class="ams-slot-sub">${escapeHtml(subText)}</div>
                      </div>
                    </div>`;
                })
                .join('');

              return `
                <div class="ams-heading">
                  <ha-icon icon="mdi:tray-full"></ha-icon>
                  <span>${escapeHtml(p.shortName)} ${escapeHtml(amsCfg.label)}${activeAmsUnits.length > 1 ? ` ${amsNum}` : ''} Slots</span>
                </div>
                ${unitSlotsHtml}`;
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

          return `
            <div class="printer-col">
              <div class="printer-hdr">
                <span class="printer-hdr-left">
                  <ha-icon icon="mdi:printer-3d"></ha-icon>
                  <span>${escapeHtml(p.name)}</span>
                </span>
                <span class="printer-hdr-right">
                  <ha-icon icon="${escapeHtml(hdrIcon)}"></ha-icon>
                  <span>${escapeHtml(hdrTxt)}</span>
                </span>
              </div>
              ${alertsHtml}
              <div class="printer-photo-card">
                <img src="${escapeHtml(model.image || svgFallback)}"
                     alt="${escapeHtml(p.name)}"
                     onerror="if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${escapeHtml(model.fallback_image || svgFallback)}';}else{this.src='${svgFallback}';}" />
                ${overlaysHtml}
              </div>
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
              ${amsSectionsHtml}
            </div>`;
        })
        .join('');

      pane.innerHTML = `<div class="printers-grid ${activePrinters.length === 1 ? 'single' : ''}">${cardsHtml}</div>`;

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
                        <span>AMS ${u}</span>
                      </label>`
                    )
                    .join('')}
                  <div style="display:flex;gap:8px;margin-left:auto;">
                    <button type="button" class="maint-reset-btn" data-maint-prefix="${escapeHtml(p.prefix)}" data-maint-g="${Number(p.lastMaintenanceG || 0)}" title="${this._t('maint_reset_tip')}">${this._t('maint_reset')}</button>
                    <button type="button" class="prn-del-btn" data-del-prefix="${escapeHtml(p.prefix)}" data-del-name="${escapeHtml(p.name)}" style="height:28px;padding:0 10px;border-radius:8px;border:1px solid rgba(239,68,68,0.35);background:rgba(239,68,68,0.1);color:#ef4444;font:inherit;font-size:12px;font-weight:700;cursor:pointer;">${this._t('del_btn')}</button>
                  </div>
                </div>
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
                        <label for="inp-default-tab">${this._t('default_tab_lbl')}</label>
                        <select class="input-txt" id="inp-default-tab" style="width:min(260px,100%);box-sizing:border-box;">
                          <option value="last" ${gSettings.defaultTab === 'last' ? 'selected' : ''}>${this._t('default_tab_last')}</option>
                          <option value="printers" ${gSettings.defaultTab === 'printers' ? 'selected' : ''}>${this._t('tab_printers')}</option>
                          <option value="filaments" ${gSettings.defaultTab === 'filaments' ? 'selected' : ''}>${this._t('tab_filaments')}</option>
                          <option value="history" ${gSettings.defaultTab === 'history' ? 'selected' : ''}>${this._t('tab_history')}</option>
                          <option value="drying" ${gSettings.defaultTab === 'drying' ? 'selected' : ''}>${this._t('tab_drying')}</option>
                          <option value="viewer" ${gSettings.defaultTab === 'viewer' ? 'selected' : ''}>${this._t('tab_viewer')}</option>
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
                      <div class="row">
                        <label for="inp-maint-kg">${this._t('maint_kg_lbl')}</label>
                        <input class="input-num" id="inp-maint-kg" type="number" min="0" max="100" step="1" value="${gSettings.maintenanceKg}" />
                      </div>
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
                      <div class="btn-group" style="justify-content:flex-end;">
                        <button class="test-btn" id="btn-export-copy" type="button">${this._t('copy_json_btn')}</button>
                        <button class="save-btn" id="btn-export-dl" type="button">${this._t('dl_json_btn')}</button>
                      </div>
                      <span class="save-msg" id="export-msg" style="text-align:right;"></span>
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
          const amsAvailability = {};
          const amsSlotsLinked = {};
          for (const u of p.detectedAmsUnits || [1]) {
            amsAvailability[`ams_${u}`] = [1, 2, 3, 4].map((slot) => Boolean(st[`sensor.${px}_ams_${u}_tray_${slot}`]));
            amsSlotsLinked[`ams_${u}`] = [1, 2, 3, 4].map((slot) => {
              const slotEid =
                st[`sensor.bambuspool_${px}_ams_${u}_slot_${slot}_spool`]
                  ? `sensor.bambuspool_${px}_ams_${u}_slot_${slot}_spool`
                  : u === 1 && st[`sensor.${shortPrefix}_ams_slot_${slot}_spool`]
                    ? `sensor.${shortPrefix}_ams_slot_${slot}_spool`
                    : `input_number.ams_${px}_ams_${u}_slot_${slot}_spool_id`;
              return Number(st[slotEid]?.state || 0) > 0;
            });
          }
          return {
            anon_id: `printer_${idx + 1}`,
            enabled: p.enabled,
            modelId: p.modelId,
            amsType: p.amsType,
            amsUnits: p.amsUnits,
            lastMaintenanceG: p.lastMaintenanceG || 0,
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
          integration_version: '1.0.0',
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
            showPhotoOverlays: g.showPhotoOverlays,
            maintenanceKg: g.maintenanceKg,
            notifyHmsError: g.notifyHmsError,
            notifyPrintDone: g.notifyPrintDone,
            notifyDryDone: g.notifyDryDone,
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
            mqtt_recent_topics: mqttTopics,
          },
          custom_elements_registered: {
            'spoolman-tabs-card': Boolean(customElements.get('spoolman-tabs-card')),
            'spoolman-library-card': Boolean(customElements.get('spoolman-library-card')),
            'spoolman-drying-chart': Boolean(customElements.get('spoolman-drying-chart')),
            'spool-detail-popup': Boolean(window.__spoolDetailPopupRegistered),
          },
          printers,
        };
      };

      shadow.getElementById('btn-export-copy').addEventListener('click', async () => {
        const expMsg = shadow.getElementById('export-msg');
        try {
          const jsonStr = JSON.stringify(buildSafeDiagnostics(), null, 2);
          await navigator.clipboard.writeText(jsonStr);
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
                await this._hass.callService('mqtt', 'publish', {
                  topic: 'spoolmanscale/printers/config',
                  retain: true,
                  payload: JSON.stringify(payloadObj),
                });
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
          await this._hass.callService('mqtt', 'publish', {
            topic: 'spoolmanscale/printers/config',
            retain: true,
            payload: JSON.stringify(payloadObj),
          });
          this._lastPrintersSig = '';
          this._renderPrinters();
          this._closeSettingsModal();
          this._openSettingsModal();
        });
      });

      shadow.querySelectorAll('.maint-reset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const px = btn.getAttribute('data-maint-prefix');
          const curTotal = Number(
            (this._hass?.states?.[`sensor.${px}_totaalgebruik`] || this._hass?.states?.[`sensor.${px}_total_usage`])?.state || 0
          );
          btn.setAttribute('data-maint-g', String(curTotal));
          btn.textContent = this._t('reset_saved');
          btn.style.borderColor = '#16a34a';
          btn.style.color = '#16a34a';
        });
      });

      shadow.getElementById('btn-tare-scale').addEventListener('click', async () => {
        if (!this._hass) return;
        const msgEl = shadow.getElementById('save-msg');
        try {
          await this._hass.callService('mqtt', 'publish', {
            topic: 'spoolmanscale/scale/command',
            retain: false,
            payload: JSON.stringify({ cmd: 'tare' }),
          });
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
            const maintBtn = row.querySelector('.maint-reset-btn');
            const lastMaintG = Number(maintBtn?.getAttribute('data-maint-g') || 0);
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
            });
          });
          const settingsObj = {
            language: shadow.getElementById('inp-lang')?.value || 'auto',
            spoolmanUrl: shadow.getElementById('inp-spoolman-url')?.value?.trim() || gSettings.spoolmanUrl,
            scaleHost: shadow.getElementById('inp-scale-host')?.value?.trim() || '',
            defaultTab: shadow.getElementById('inp-default-tab')?.value || 'last',
            showPhotoOverlays: shadow.getElementById('inp-photo-overlays')?.checked !== false,
            hideArchived: shadow.getElementById('inp-hide-archived')?.checked === true,
            maintenanceKg: Math.max(0, Number(shadow.getElementById('inp-maint-kg')?.value ?? 10)),
            notifyHmsError: shadow.getElementById('inp-hms-on')?.checked !== false,
            notifyPrintDone: shadow.getElementById('inp-done-on')?.checked === true,
            notifyDryDone: shadow.getElementById('inp-dry-done-on')?.checked === true,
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
          await this._hass.callService('mqtt', 'publish', {
            topic: 'spoolmanscale/printers/config',
            retain: true,
            payload: JSON.stringify(payloadObj),
          });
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

      this._refreshSettingsMqttFeed();
      document.body.appendChild(host);
    }

    _switchTab(tab) {
      const valid = ['printers', 'filaments', 'history', 'drying', 'viewer'].includes(tab) ? tab : 'printers';
      this._activeTab = valid;
      sessionStorage.setItem(STORAGE_KEY, valid);
      const sr = this.shadowRoot;
      sr.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tab') === valid);
      });
      ['printers', 'filaments', 'history', 'drying', 'viewer'].forEach((p) => {
        sr.getElementById(`pane-${p}`)?.classList.toggle('active', p === valid);
      });
      const viewerEl = sr.getElementById('stl-viewer-el');
      if (viewerEl && this._hass) viewerEl.hass = this._hass;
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
              <ha-icon icon="mdi:hair-dryer" style="--mdc-icon-size:18px;opacity:0.7;"></ha-icon>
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
            await this._hass.callService('mqtt', 'publish', {
              topic: 'spoolmanscale/dry_log',
              retain: true,
              payload: JSON.stringify({
                logs: prevLogs,
                sessions: newSessions,
              }),
            });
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
})();
