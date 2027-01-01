(() => {
  const FLOW_I18N = {
    nl: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatiseer notificaties, snapshots & acties visueel via Home Assistant',
      deploy: 'Deploy',
      deployed: 'Actief in HA!',
      simulate: 'Simuleer Bambu Event',
      load_tpl: 'Voorbeeld-flow',
      clear_all: 'Leegmaken',
      printer_prefix: 'Printer',
      all_printers: 'Alle printers',
      cat_trigger: 'Triggers (Bambu / HA)',
      cat_logic: 'Logica & Filters',
      cat_action: 'Acties & Notificaties',
      n_trigger_status: 'Bambu Print Status',
      n_trigger_progress: 'Voortgang & Lagen',
      n_trigger_hms: 'AMS & Filament Alert',
      n_trigger_temp: 'Temperatuur drempel',
      n_trigger_door: 'Deur / Verlichting',
      n_trigger_drying: 'AMS Droogsessie',
      n_logic_rbe: 'Status Verandering (RBE)',
      n_logic_if: 'Voorwaarde (If/Else)',
      n_logic_delay: 'Vertraging',
      n_logic_time_window: 'Tijdvenster (If/Else)',
      n_logic_cooldown: 'Cooldown (Rate-limit)',
      n_action_notify_snap: 'HA Notificatie + Snapshot',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA Service Call',
      n_action_ha_event: 'HA Event vuren',
      n_action_debug: 'Debug Console',
      tab_props: 'Eigenschappen',
      tab_vars: 'Variabelen',
      tab_debug: 'Debug',
      vars_hint: 'Klik op een variabele om te kopiëren of direct in te voegen in het geselecteerde veld:',
      vars_copied: 'Gekopieerd:',
      vcat_print: 'Print & Status',
      vcat_temp: 'Temperaturen',
      vcat_hw: 'Hardware & Fans',
      vcat_ams: 'AMS & Spoolman',
      vcat_meta: 'Printer & Tijd',
      lbl_every_pct: 'Trigger elke X % (0 = elke update)',
      lbl_temp_src: 'Temperatuur bron',
      lbl_start_time: 'Starttijd (HH:MM)',
      lbl_end_time: 'Eindtijd (HH:MM)',
      lbl_cooldown: 'Cooldown (seconden)',
      lbl_event_name: 'HA Event naam',
      sel_hint: 'Selecteer een node op het canvas om eigenschappen te bewerken, of sleep nieuwe nodes vanaf links.',
      del_node: 'Node verwijderen',
      lbl_label: 'Naam',
      lbl_prefix: 'Printer',
      lbl_entity: 'Specifieke Entity ID (optioneel)',
      lbl_mode: 'Modus',
      mode_progress: 'Print voortgang (%)',
      mode_layer: 'Huidige laag',
      lbl_expr: 'Voorwaarde (bijv. state == "finish" of progress >= 50)',
      lbl_delay: 'Wachttijd (seconden)',
      lbl_notify: 'Notificatie service',
      lbl_camera: 'Camera entity (voor snapshot)',
      lbl_snap: 'Live camera-snapshot meesturen',
      lbl_title: 'Titel',
      lbl_msg: 'Bericht (variabelen: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'Webhook URL (Discord / Telegram)',
      lbl_service: 'Service (bijv. light.turn_off)',
      lbl_sdata: 'Service data JSON (optioneel)',
      lbl_run_sim: 'Ook uitvoeren bij simulatie',
      sim_title: 'Simuleer Bambu Lab Event',
      sim_sub: 'Test je flow direct met een realistische Home Assistant state_changed payload.',
      sim_p1: 'Print Gestart',
      sim_p2: '50% Voortgang',
      sim_p3: 'HMS Foutcode',
      sim_p4: 'Print Klaar (Snapshot)',
      sim_run: 'Verstuur simulatie',
      sim_close: 'Sluiten',
      sim_sent: 'Simulatie uitgevoerd!',
      no_logs: 'Nog geen flow-gebeurtenissen gelogd.',
      canvas_hint: 'Sleep vanaf een uitgang (●) naar een ingang (○) om te verbinden · Klik op een lijn om te verwijderen · Sleep achtergrond om te pannen',
      ed_title: 'Kaarttitel (optioneel)',
    },
    en: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Visually automate notifications, snapshots & actions via Home Assistant',
      deploy: 'Deploy',
      deployed: 'Deployed to HA!',
      simulate: 'Simulate Bambu Event',
      load_tpl: 'Sample Flow',
      clear_all: 'Clear',
      printer_prefix: 'Printer',
      all_printers: 'All printers',
      cat_trigger: 'Triggers (Bambu / HA)',
      cat_logic: 'Logic & Filters',
      cat_action: 'Actions & Notifications',
      n_trigger_status: 'Bambu Print Status',
      n_trigger_progress: 'Progress & Layers',
      n_trigger_hms: 'AMS & Filament Alert',
      n_trigger_temp: 'Temperature Threshold',
      n_trigger_door: 'Door / Chamber Light',
      n_trigger_drying: 'AMS Drying Session',
      n_logic_rbe: 'Report by Exception (RBE)',
      n_logic_if: 'Condition (If/Else)',
      n_logic_delay: 'Delay',
      n_logic_time_window: 'Time Window (If/Else)',
      n_logic_cooldown: 'Cooldown (Rate-limit)',
      n_action_notify_snap: 'HA Notify + Snapshot',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA Service Call',
      n_action_ha_event: 'Fire HA Event',
      n_action_debug: 'Debug Console',
      tab_props: 'Properties',
      tab_vars: 'Variables',
      tab_debug: 'Debug',
      vars_hint: 'Click any variable to copy it or insert it into the active input field:',
      vars_copied: 'Copied:',
      vcat_print: 'Print & Status',
      vcat_temp: 'Temperatures',
      vcat_hw: 'Hardware & Fans',
      vcat_ams: 'AMS & Spoolman',
      vcat_meta: 'Printer & Time',
      lbl_every_pct: 'Trigger every X % (0 = every update)',
      lbl_temp_src: 'Temperature source',
      lbl_start_time: 'Start time (HH:MM)',
      lbl_end_time: 'End time (HH:MM)',
      lbl_cooldown: 'Cooldown (seconds)',
      lbl_event_name: 'HA Event name',
      sel_hint: 'Select a node on the canvas to configure it, or drag/click nodes from the left palette.',
      del_node: 'Delete node',
      lbl_label: 'Label',
      lbl_prefix: 'Printer',
      lbl_entity: 'Specific Entity ID (optional)',
      lbl_mode: 'Mode',
      mode_progress: 'Print progress (%)',
      mode_layer: 'Current layer',
      lbl_expr: 'Expression (e.g. state == "finish" or progress >= 50)',
      lbl_delay: 'Delay (seconds)',
      lbl_notify: 'Notify service',
      lbl_camera: 'Camera entity (for snapshot)',
      lbl_snap: 'Attach live camera snapshot',
      lbl_title: 'Title',
      lbl_msg: 'Message (vars: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'Webhook URL (Discord / Telegram)',
      lbl_service: 'Service (e.g. light.turn_off)',
      lbl_sdata: 'Service data JSON (optional)',
      lbl_run_sim: 'Also execute on simulation',
      sim_title: 'Simulate Bambu Lab Event',
      sim_sub: 'Test your flow live with a realistic Home Assistant state_changed payload.',
      sim_p1: 'Print Started',
      sim_p2: '50% Progress',
      sim_p3: 'HMS Error',
      sim_p4: 'Print Finished (Snapshot)',
      sim_run: 'Run simulation',
      sim_close: 'Close',
      sim_sent: 'Simulation executed!',
      no_logs: 'No flow events logged yet.',
      canvas_hint: 'Drag from an output (●) to an input (○) to connect · Click a wire to remove · Drag background to pan',
      ed_title: 'Card title (optional)',
    },
    de: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Benachrichtigungen, Snapshots & Aktionen visuell über Home Assistant automatisieren',
      deploy: 'Deploy',
      deployed: 'In HA aktiv!',
      simulate: 'Bambu Event simulieren',
      load_tpl: 'Beispiel-Flow',
      clear_all: 'Leeren',
      printer_prefix: 'Drucker',
      all_printers: 'Alle Drucker',
      cat_trigger: 'Trigger (Bambu / HA)',
      cat_logic: 'Logik & Filter',
      cat_action: 'Aktionen & Meldungen',
      n_trigger_status: 'Bambu Druckstatus',
      n_trigger_progress: 'Fortschritt & Schichten',
      n_trigger_hms: 'AMS & Filament-Alarm',
      n_trigger_temp: 'Temperaturschwelle',
      n_trigger_door: 'Tür / Kammerlicht',
      n_trigger_drying: 'AMS Trocknung',
      n_logic_rbe: 'Statusänderung (RBE)',
      n_logic_if: 'Bedingung (If/Else)',
      n_logic_delay: 'Verzögerung',
      n_logic_time_window: 'Zeitfenster (If/Else)',
      n_logic_cooldown: 'Cooldown (Rate-Limit)',
      n_action_notify_snap: 'HA Meldung + Snapshot',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA Service Call',
      n_action_ha_event: 'HA Event auslösen',
      n_action_debug: 'Debug-Konsole',
      tab_props: 'Eigenschaften',
      tab_vars: 'Variablen',
      tab_debug: 'Debug',
      vars_hint: 'Variable anklicken zum Kopieren oder Einfügen ins aktive Feld:',
      vars_copied: 'Kopiert:',
      vcat_print: 'Druck & Status',
      vcat_temp: 'Temperaturen',
      vcat_hw: 'Hardware & Lüfter',
      vcat_ams: 'AMS & Spoolman',
      vcat_meta: 'Drucker & Zeit',
      lbl_every_pct: 'Alle X % auslösen (0 = jedes Update)',
      lbl_temp_src: 'Temperaturquelle',
      lbl_start_time: 'Startzeit (HH:MM)',
      lbl_end_time: 'Endzeit (HH:MM)',
      lbl_cooldown: 'Cooldown (Sekunden)',
      lbl_event_name: 'HA Event-Name',
      sel_hint: 'Node auf dem Canvas auswählen zum Bearbeiten oder links neue Nodes hinzufügen.',
      del_node: 'Node löschen',
      lbl_label: 'Name',
      lbl_prefix: 'Drucker',
      lbl_entity: 'Entity-ID (optional)',
      lbl_mode: 'Modus',
      mode_progress: 'Druckfortschritt (%)',
      mode_layer: 'Aktuelle Schicht',
      lbl_expr: 'Bedingung (z.B. state == "finish" oder progress >= 50)',
      lbl_delay: 'Verzögerung (Sekunden)',
      lbl_notify: 'Notify-Dienst',
      lbl_camera: 'Kamera-Entity (für Snapshot)',
      lbl_snap: 'Live-Kamera-Snapshot anhängen',
      lbl_title: 'Titel',
      lbl_msg: 'Nachricht (Variablen: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'Webhook-URL (Discord / Telegram)',
      lbl_service: 'Dienst (z.B. light.turn_off)',
      lbl_sdata: 'Service-Daten JSON (optional)',
      lbl_run_sim: 'Auch bei Simulation ausführen',
      sim_title: 'Bambu Lab Event simulieren',
      sim_sub: 'Teste deinen Flow mit einem realistischen state_changed-Payload.',
      sim_p1: 'Druck gestartet',
      sim_p2: '50% Fortschritt',
      sim_p3: 'HMS-Fehlercode',
      sim_p4: 'Druck fertig (Snapshot)',
      sim_run: 'Simulation starten',
      sim_close: 'Schließen',
      sim_sent: 'Simulation ausgeführt!',
      no_logs: 'Noch keine Flow-Ereignisse protokolliert.',
      canvas_hint: 'Von Ausgang (●) zu Eingang (○) ziehen zum Verbinden · Linie anklicken zum Löschen · Hintergrund ziehen zum Verschieben',
      ed_title: 'Kartentitel (optional)',
    },
    fr: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatisez visuellement vos notifications, captures & actions via Home Assistant',
      deploy: 'Déployer',
      deployed: 'Actif dans HA !',
      simulate: 'Simuler un événement',
      load_tpl: 'Exemple',
      clear_all: 'Vider',
      printer_prefix: 'Imprimante',
      all_printers: 'Toutes les imprimantes',
      cat_trigger: 'Déclencheurs (Bambu / HA)',
      cat_logic: 'Logique & Filtres',
      cat_action: 'Actions & Notifications',
      n_trigger_status: 'Statut d’impression',
      n_trigger_progress: 'Progression & Couches',
      n_trigger_hms: 'Alerte AMS & Filament',
      n_trigger_temp: 'Seuil de température',
      n_trigger_door: 'Porte / Éclairage',
      n_trigger_drying: 'Session séchage AMS',
      n_logic_rbe: 'Changement d’état (RBE)',
      n_logic_if: 'Condition (If/Else)',
      n_logic_delay: 'Délai',
      n_logic_time_window: 'Plage horaire (If/Else)',
      n_logic_cooldown: 'Cooldown (Anti-spam)',
      n_action_notify_snap: 'Notif HA + Capture',
      n_action_webhook: 'Webhook Discord / Telegram',
      n_action_service: 'Appel de service HA',
      n_action_ha_event: 'Déclencher un événement HA',
      n_action_debug: 'Console Debug',
      tab_props: 'Propriétés',
      tab_vars: 'Variables',
      tab_debug: 'Debug',
      vars_hint: 'Cliquez sur une variable pour la copier ou l’insérer :',
      vars_copied: 'Copié :',
      vcat_print: 'Impression & Statut',
      vcat_temp: 'Températures',
      vcat_hw: 'Matériel & Ventilateurs',
      vcat_ams: 'AMS & Spoolman',
      vcat_meta: 'Imprimante & Heure',
      lbl_every_pct: 'Déclencher tous les X % (0 = chaque maj)',
      lbl_temp_src: 'Source de température',
      lbl_start_time: 'Heure de début (HH:MM)',
      lbl_end_time: 'Heure de fin (HH:MM)',
      lbl_cooldown: 'Cooldown (secondes)',
      lbl_event_name: 'Nom de l’événement HA',
      sel_hint: 'Sélectionnez un nœud sur le canevas ou ajoutez-en depuis la palette de gauche.',
      del_node: 'Supprimer le nœud',
      lbl_label: 'Nom',
      lbl_prefix: 'Imprimante',
      lbl_entity: 'Entity ID (optionnel)',
      lbl_mode: 'Mode',
      mode_progress: 'Progression (%)',
      mode_layer: 'Couche actuelle',
      lbl_expr: 'Expression (ex. state == "finish" ou progress >= 50)',
      lbl_delay: 'Délai (secondes)',
      lbl_notify: 'Service de notification',
      lbl_camera: 'Entité caméra (capture)',
      lbl_snap: 'Joindre une capture caméra',
      lbl_title: 'Titre',
      lbl_msg: 'Message (vars : {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhook (Discord / Telegram)',
      lbl_service: 'Service (ex. light.turn_off)',
      lbl_sdata: 'Données JSON (optionnel)',
      lbl_run_sim: 'Exécuter aussi en simulation',
      sim_title: 'Simuler un événement Bambu Lab',
      sim_sub: 'Testez votre flux en direct avec un événement state_changed réaliste.',
      sim_p1: 'Impression démarrée',
      sim_p2: 'Progression 50%',
      sim_p3: 'Erreur HMS',
      sim_p4: 'Impression terminée',
      sim_run: 'Lancer la simulation',
      sim_close: 'Fermer',
      sim_sent: 'Simulation exécutée !',
      no_logs: 'Aucun événement enregistré.',
      canvas_hint: 'Glissez d’une sortie (●) vers une entrée (○) · Cliquez un lien pour le supprimer · Glissez le fond pour déplacer',
      ed_title: 'Titre de la carte (optionnel)',
    },
    es: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatiza notificaciones, capturas y acciones visualmente con Home Assistant',
      deploy: 'Desplegar',
      deployed: '¡Activo en HA!',
      simulate: 'Simular evento Bambu',
      load_tpl: 'Flujo de ejemplo',
      clear_all: 'Limpiar',
      printer_prefix: 'Impresora',
      all_printers: 'Todas las impresoras',
      cat_trigger: 'Disparadores (Bambu / HA)',
      cat_logic: 'Lógica y Filtros',
      cat_action: 'Acciones y Notificaciones',
      n_trigger_status: 'Estado de impresión',
      n_trigger_progress: 'Progreso y Capas',
      n_trigger_hms: 'Alerta AMS y Filamento',
      n_trigger_temp: 'Umbral de temperatura',
      n_trigger_door: 'Puerta / Luz de cámara',
      n_trigger_drying: 'Sesión de secado AMS',
      n_logic_rbe: 'Cambio de estado (RBE)',
      n_logic_if: 'Condición (If/Else)',
      n_logic_delay: 'Retardo',
      n_logic_time_window: 'Franja horaria (If/Else)',
      n_logic_cooldown: 'Cooldown (Antispam)',
      n_action_notify_snap: 'Notif HA + Captura',
      n_action_webhook: 'Webhook Discord / Telegram',
      n_action_service: 'Llamada a servicio HA',
      n_action_ha_event: 'Disparar evento HA',
      n_action_debug: 'Consola Debug',
      tab_props: 'Propiedades',
      tab_vars: 'Variables',
      tab_debug: 'Debug',
      vars_hint: 'Haz clic en cualquier variable para copiarla:',
      vars_copied: 'Copiado:',
      vcat_print: 'Impresión y Estado',
      vcat_temp: 'Temperaturas',
      vcat_hw: 'Hardware y Ventiladores',
      vcat_ams: 'AMS y Spoolman',
      vcat_meta: 'Impresora y Hora',
      lbl_every_pct: 'Disparar cada X % (0 = cada cambio)',
      lbl_temp_src: 'Fuente de temperatura',
      lbl_start_time: 'Hora de inicio (HH:MM)',
      lbl_end_time: 'Hora de fin (HH:MM)',
      lbl_cooldown: 'Cooldown (segundos)',
      lbl_event_name: 'Nombre del evento HA',
      sel_hint: 'Selecciona un nodo en el lienzo para configurarlo o arrastra nodos desde la izquierda.',
      del_node: 'Eliminar nodo',
      lbl_label: 'Nombre',
      lbl_prefix: 'Impresora',
      lbl_entity: 'Entity ID (opcional)',
      lbl_mode: 'Modo',
      mode_progress: 'Progreso (%)',
      mode_layer: 'Capa actual',
      lbl_expr: 'Expresión (ej. state == "finish" o progress >= 50)',
      lbl_delay: 'Retardo (segundos)',
      lbl_notify: 'Servicio de notificación',
      lbl_camera: 'Entidad de cámara (captura)',
      lbl_snap: 'Adjuntar captura en vivo',
      lbl_title: 'Título',
      lbl_msg: 'Mensaje (vars: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhook (Discord / Telegram)',
      lbl_service: 'Servicio (ej. light.turn_off)',
      lbl_sdata: 'Datos JSON (opcional)',
      lbl_run_sim: 'Ejecutar también al simular',
      sim_title: 'Simular evento Bambu Lab',
      sim_sub: 'Prueba tu flujo en vivo con un payload state_changed realista.',
      sim_p1: 'Impresión iniciada',
      sim_p2: '50% de progreso',
      sim_p3: 'Error HMS',
      sim_p4: 'Impresión finalizada',
      sim_run: 'Ejecutar simulación',
      sim_close: 'Cerrar',
      sim_sent: '¡Simulación ejecutada!',
      no_logs: 'Aún no hay eventos registrados.',
      canvas_hint: 'Arrastra de una salida (●) a una entrada (○) · Clic en un cable para borrarlo · Arrastra el fondo para mover',
      ed_title: 'Título de la tarjeta (opcional)',
    },
    it: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatizza visivamente notifiche, snapshot e azioni tramite Home Assistant',
      deploy: 'Distribuisci',
      deployed: 'Attivo in HA!',
      simulate: 'Simula evento Bambu',
      load_tpl: 'Flusso di esempio',
      clear_all: 'Pulisci',
      printer_prefix: 'Stampante',
      all_printers: 'Tutte le stampanti',
      cat_trigger: 'Trigger (Bambu / HA)',
      cat_logic: 'Logica e Filtri',
      cat_action: 'Azioni e Notifiche',
      n_trigger_status: 'Stato stampa',
      n_trigger_progress: 'Avanzamento e Layer',
      n_trigger_hms: 'Avviso AMS e Filamento',
      n_trigger_temp: 'Soglia temperatura',
      n_trigger_door: 'Sportello / Luce camera',
      n_trigger_drying: 'Sessione essiccazione AMS',
      n_logic_rbe: 'Cambio di stato (RBE)',
      n_logic_if: 'Condizione (If/Else)',
      n_logic_delay: 'Ritardo',
      n_logic_time_window: 'Fascia oraria (If/Else)',
      n_logic_cooldown: 'Cooldown (Anti-spam)',
      n_action_notify_snap: 'Notifica HA + Snapshot',
      n_action_webhook: 'Webhook Discord / Telegram',
      n_action_service: 'Chiama servizio HA',
      n_action_ha_event: 'Genera evento HA',
      n_action_debug: 'Console Debug',
      tab_props: 'Proprietà',
      tab_vars: 'Variabili',
      tab_debug: 'Debug',
      vars_hint: 'Clicca su una variabile per copiarla:',
      vars_copied: 'Copiato:',
      vcat_print: 'Stampa e Stato',
      vcat_temp: 'Temperature',
      vcat_hw: 'Hardware e Ventole',
      vcat_ams: 'AMS e Spoolman',
      vcat_meta: 'Stampante e Ora',
      lbl_every_pct: 'Attiva ogni X % (0 = ogni aggiornamento)',
      lbl_temp_src: 'Origine temperatura',
      lbl_start_time: 'Ora inizio (HH:MM)',
      lbl_end_time: 'Ora fine (HH:MM)',
      lbl_cooldown: 'Cooldown (secondi)',
      lbl_event_name: 'Nome evento HA',
      sel_hint: 'Seleziona un nodo sul canvas per configurarlo o trascina nuovi nodi da sinistra.',
      del_node: 'Elimina nodo',
      lbl_label: 'Nome',
      lbl_prefix: 'Stampante',
      lbl_entity: 'Entity ID (opzionale)',
      lbl_mode: 'Modalità',
      mode_progress: 'Avanzamento (%)',
      mode_layer: 'Layer attuale',
      lbl_expr: 'Espressione (es. state == "finish" o progress >= 50)',
      lbl_delay: 'Ritardo (secondi)',
      lbl_notify: 'Servizio notifica',
      lbl_camera: 'Entità fotocamera (snapshot)',
      lbl_snap: 'Allega snapshot live',
      lbl_title: 'Titolo',
      lbl_msg: 'Messaggio (var: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhook (Discord / Telegram)',
      lbl_service: 'Servizio (es. light.turn_off)',
      lbl_sdata: 'Dati JSON (opzionale)',
      lbl_run_sim: 'Esegui anche in simulazione',
      sim_title: 'Simula evento Bambu Lab',
      sim_sub: 'Testa il flusso dal vivo con un payload state_changed realistico.',
      sim_p1: 'Stampa avviata',
      sim_p2: 'Avanzamento 50%',
      sim_p3: 'Errore HMS',
      sim_p4: 'Stampa completata',
      sim_run: 'Avvia simulazione',
      sim_close: 'Chiudi',
      sim_sent: 'Simulazione eseguita!',
      no_logs: 'Nessun evento registrato.',
      canvas_hint: 'Trascina da un’uscita (●) a un ingresso (○) · Clicca su un cavo per rimuoverlo · Trascina lo sfondo per spostare',
      ed_title: 'Titolo scheda (opzionale)',
    },
    pl: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Wizualnie automatyzuj powiadomienia, zrzuty z kamery i akcje przez Home Assistant',
      deploy: 'Wdróż',
      deployed: 'Aktywne w HA!',
      simulate: 'Symuluj zdarzenie Bambu',
      load_tpl: 'Przykładowy przepływ',
      clear_all: 'Wyczyść',
      printer_prefix: 'Drukarka',
      all_printers: 'Wszystkie drukarki',
      cat_trigger: 'Wyzwalacze (Bambu / HA)',
      cat_logic: 'Logika i Filtry',
      cat_action: 'Akcje i Powiadomienia',
      n_trigger_status: 'Status druku',
      n_trigger_progress: 'Postęp i Warstwy',
      n_trigger_hms: 'Alert AMS i Filamentu',
      n_trigger_temp: 'Próg temperatury',
      n_trigger_door: 'Drzwi / Oświetlenie',
      n_trigger_drying: 'Sesja suszenia AMS',
      n_logic_rbe: 'Zmiana stanu (RBE)',
      n_logic_if: 'Warunek (If/Else)',
      n_logic_delay: 'Opóźnienie',
      n_logic_time_window: 'Okno czasowe (If/Else)',
      n_logic_cooldown: 'Cooldown (Limit)',
      n_action_notify_snap: 'Powiadomienie HA + Zdjęcie',
      n_action_webhook: 'Webhook Discord / Telegram',
      n_action_service: 'Wywołanie usługi HA',
      n_action_ha_event: 'Wyślij zdarzenie HA',
      n_action_debug: 'Konsola Debug',
      tab_props: 'Właściwości',
      tab_vars: 'Zmienne',
      tab_debug: 'Debug',
      vars_hint: 'Kliknij zmienną, aby ją skopiować:',
      vars_copied: 'Skopiowano:',
      vcat_print: 'Druk i Status',
      vcat_temp: 'Temperatury',
      vcat_hw: 'Sprzęt i Wentylatory',
      vcat_ams: 'AMS i Spoolman',
      vcat_meta: 'Drukarka i Czas',
      lbl_every_pct: 'Wyzwalaj co X % (0 = każda zmiana)',
      lbl_temp_src: 'Źródło temperatury',
      lbl_start_time: 'Czas startu (HH:MM)',
      lbl_end_time: 'Czas końca (HH:MM)',
      lbl_cooldown: 'Cooldown (sekundy)',
      lbl_event_name: 'Nazwa zdarzenia HA',
      sel_hint: 'Wybierz węzeł na planszy, aby go skonfigurować lub przeciągnij nowe z lewej strony.',
      del_node: 'Usuń węzeł',
      lbl_label: 'Nazwa',
      lbl_prefix: 'Drukarka',
      lbl_entity: 'Entity ID (opcjonalnie)',
      lbl_mode: 'Tryb',
      mode_progress: 'Postęp (%)',
      mode_layer: 'Bieżąca warstwa',
      lbl_expr: 'Wyrażenie (np. state == "finish" lub progress >= 50)',
      lbl_delay: 'Opóźnienie (sekundy)',
      lbl_notify: 'Usługa powiadomień',
      lbl_camera: 'Encja kamery (zdjęcie)',
      lbl_snap: 'Dołącz zrzut z kamery',
      lbl_title: 'Tytuł',
      lbl_msg: 'Wiadomość (zmienne: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhooka (Discord / Telegram)',
      lbl_service: 'Usługa (np. light.turn_off)',
      lbl_sdata: 'Dane JSON (opcjonalnie)',
      lbl_run_sim: 'Wykonaj również przy symulacji',
      sim_title: 'Symuluj zdarzenie Bambu Lab',
      sim_sub: 'Przetestuj przepływ na żywo z realistycznym zdarzeniem state_changed.',
      sim_p1: 'Druk rozpoczęty',
      sim_p2: '50% postępu',
      sim_p3: 'Błąd HMS',
      sim_p4: 'Druk ukończony',
      sim_run: 'Uruchom symulację',
      sim_close: 'Zamknij',
      sim_sent: 'Symulacja wykonana!',
      no_logs: 'Brak zarejestrowanych zdarzeń.',
      canvas_hint: 'Przeciągnij z wyjścia (●) do wejścia (○) · Kliknij linię, aby usunąć · Przeciągnij tło, aby przesunąć',
      ed_title: 'Tytuł karty (opcjonalnie)',
    },
    pt: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatize visualmente notificações, capturas e ações via Home Assistant',
      deploy: 'Publicar',
      deployed: 'Ativo no HA!',
      simulate: 'Simular evento Bambu',
      load_tpl: 'Fluxo de exemplo',
      clear_all: 'Limpar',
      printer_prefix: 'Impressora',
      all_printers: 'Todas as impressoras',
      cat_trigger: 'Gatilhos (Bambu / HA)',
      cat_logic: 'Lógica e Filtros',
      cat_action: 'Ações e Notificações',
      n_trigger_status: 'Status da impressão',
      n_trigger_progress: 'Progresso e Camadas',
      n_trigger_hms: 'Alerta AMS e Filamento',
      n_trigger_temp: 'Limite de temperatura',
      n_trigger_door: 'Porta / Luz da câmara',
      n_trigger_drying: 'Sessão de secagem AMS',
      n_logic_rbe: 'Mudança de estado (RBE)',
      n_logic_if: 'Condição (If/Else)',
      n_logic_delay: 'Atraso',
      n_logic_time_window: 'Janela de tempo (If/Else)',
      n_logic_cooldown: 'Cooldown (Limite)',
      n_action_notify_snap: 'Notif HA + Captura',
      n_action_webhook: 'Webhook Discord / Telegram',
      n_action_service: 'Chamar serviço HA',
      n_action_ha_event: 'Disparar evento HA',
      n_action_debug: 'Console Debug',
      tab_props: 'Propriedades',
      tab_vars: 'Variáveis',
      tab_debug: 'Debug',
      vars_hint: 'Clique em qualquer variável para copiar:',
      vars_copied: 'Copiado:',
      vcat_print: 'Impressão e Status',
      vcat_temp: 'Temperaturas',
      vcat_hw: 'Hardware e Ventoinhas',
      vcat_ams: 'AMS e Spoolman',
      vcat_meta: 'Impressora e Hora',
      lbl_every_pct: 'Disparar a cada X % (0 = toda atualização)',
      lbl_temp_src: 'Origem da temperatura',
      lbl_start_time: 'Hora inicial (HH:MM)',
      lbl_end_time: 'Hora final (HH:MM)',
      lbl_cooldown: 'Cooldown (segundos)',
      lbl_event_name: 'Nome do evento HA',
      sel_hint: 'Selecione um nó no canvas para configurar ou arraste novos nós da esquerda.',
      del_node: 'Excluir nó',
      lbl_label: 'Nome',
      lbl_prefix: 'Impressora',
      lbl_entity: 'Entity ID (opcional)',
      lbl_mode: 'Modo',
      mode_progress: 'Progresso (%)',
      mode_layer: 'Camada atual',
      lbl_expr: 'Expressão (ex. state == "finish" ou progress >= 50)',
      lbl_delay: 'Atraso (segundos)',
      lbl_notify: 'Serviço de notificação',
      lbl_camera: 'Entidade da câmera (captura)',
      lbl_snap: 'Anexar captura ao vivo',
      lbl_title: 'Título',
      lbl_msg: 'Mensagem (vars: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhook (Discord / Telegram)',
      lbl_service: 'Serviço (ex. light.turn_off)',
      lbl_sdata: 'Dados JSON (opcional)',
      lbl_run_sim: 'Executar também na simulação',
      sim_title: 'Simular evento Bambu Lab',
      sim_sub: 'Teste seu fluxo ao vivo com um evento state_changed realista.',
      sim_p1: 'Impressão iniciada',
      sim_p2: '50% de progresso',
      sim_p3: 'Erro HMS',
      sim_p4: 'Impressão concluída',
      sim_run: 'Executar simulação',
      sim_close: 'Fechar',
      sim_sent: 'Simulação executada!',
      no_logs: 'Nenhum evento registrado ainda.',
      canvas_hint: 'Arraste de uma saída (●) para uma entrada (○) · Clique em uma linha para remover · Arraste o fundo para mover',
      ed_title: 'Título do cartão (opcional)',
    },
    cs: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Vizuálně automatizujte oznámení, snímky a akce přes Home Assistant',
      deploy: 'Nasadit',
      deployed: 'Aktivní v HA!',
      simulate: 'Simulovat událost Bambu',
      load_tpl: 'Ukázkový tok',
      clear_all: 'Vymazat',
      printer_prefix: 'Tiskárna',
      all_printers: 'Všechny tiskárny',
      cat_trigger: 'Spouštěče (Bambu / HA)',
      cat_logic: 'Logika a Filtry',
      cat_action: 'Akce a Oznámení',
      n_trigger_status: 'Stav tisku',
      n_trigger_progress: 'Průběh a Vrstvy',
      n_trigger_hms: 'Upozornění AMS a Filament',
      n_trigger_temp: 'Teplotní práh',
      n_trigger_door: 'Dvířka / Osvětlení',
      n_trigger_drying: 'Sušicí relace AMS',
      n_logic_rbe: 'Změna stavu (RBE)',
      n_logic_if: 'Podmínka (If/Else)',
      n_logic_delay: 'Zpoždění',
      n_logic_time_window: 'Časové okno (If/Else)',
      n_logic_cooldown: 'Cooldown (Omezení)',
      n_action_notify_snap: 'HA Oznámení + Snímek',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'Volání služby HA',
      n_action_ha_event: 'Vyvolat událost HA',
      n_action_debug: 'Debug konzole',
      tab_props: 'Vlastnosti',
      tab_vars: 'Proměnné',
      tab_debug: 'Debug',
      vars_hint: 'Kliknutím na proměnnou ji zkopírujete:',
      vars_copied: 'Zkopírováno:',
      vcat_print: 'Tisk a Stav',
      vcat_temp: 'Teploty',
      vcat_hw: 'Hardware a Ventilátory',
      vcat_ams: 'AMS a Spoolman',
      vcat_meta: 'Tiskárna a Čas',
      lbl_every_pct: 'Spustit každých X % (0 = každá změna)',
      lbl_temp_src: 'Zdroj teploty',
      lbl_start_time: 'Začátek (HH:MM)',
      lbl_end_time: 'Konec (HH:MM)',
      lbl_cooldown: 'Cooldown (sekundy)',
      lbl_event_name: 'Název události HA',
      sel_hint: 'Vyberte uzel na plátně pro úpravu nebo přetáhněte nové zleva.',
      del_node: 'Smazat uzel',
      lbl_label: 'Název',
      lbl_prefix: 'Tiskárna',
      lbl_entity: 'Entity ID (volitelné)',
      lbl_mode: 'Režim',
      mode_progress: 'Průběh (%)',
      mode_layer: 'Aktuální vrstva',
      lbl_expr: 'Výraz (např. state == "finish" nebo progress >= 50)',
      lbl_delay: 'Zpoždění (sekundy)',
      lbl_notify: 'Služba oznámení',
      lbl_camera: 'Entita kamery (snímek)',
      lbl_snap: 'Přiložit živý snímek',
      lbl_title: 'Nadpis',
      lbl_msg: 'Zpráva (proměnné: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'URL Webhooku (Discord / Telegram)',
      lbl_service: 'Služba (např. light.turn_off)',
      lbl_sdata: 'JSON data (volitelné)',
      lbl_run_sim: 'Spustit i při simulaci',
      sim_title: 'Simulovat událost Bambu Lab',
      sim_sub: 'Otestujte tok živě s realistickou událostí state_changed.',
      sim_p1: 'Tisk spuštěn',
      sim_p2: '50% průběh',
      sim_p3: 'Chyba HMS',
      sim_p4: 'Tisk dokončen',
      sim_run: 'Spustit simulaci',
      sim_close: 'Zavřít',
      sim_sent: 'Simulace provedena!',
      no_logs: 'Zatím žádné události.',
      canvas_hint: 'Táhněte z výstupu (●) do vstupu (○) · Kliknutím na čáru ji smažete · Tažením pozadí posunete plátno',
      ed_title: 'Název karty (volitelné)',
    },
    zh: {
      title: 'Bambu Lab 流程编排器',
      subtitle: '通过 Home Assistant 可视化自动化打印通知、截图与动作',
      deploy: '部署',
      deployed: '已在 HA 中生效！',
      simulate: '模拟 Bambu 事件',
      load_tpl: '示例流程',
      clear_all: '清空',
      printer_prefix: '打印机',
      all_printers: '所有打印机',
      cat_trigger: '触发器 (Bambu / HA)',
      cat_logic: '逻辑与过滤',
      cat_action: '动作与通知',
      n_trigger_status: '打印状态',
      n_trigger_progress: '进度与层数',
      n_trigger_hms: 'AMS 与耗材告警',
      n_trigger_temp: '温度阈值',
      n_trigger_door: '仓门 / 仓灯',
      n_trigger_drying: 'AMS 烘干状态',
      n_logic_rbe: '状态变化过滤 (RBE)',
      n_logic_if: '条件判断 (If/Else)',
      n_logic_delay: '延时',
      n_logic_time_window: '时间窗口 (If/Else)',
      n_logic_cooldown: '冷却防抖 (Cooldown)',
      n_action_notify_snap: 'HA 通知 + 实时截图',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA 服务调用',
      n_action_ha_event: '触发 HA 事件',
      n_action_debug: '调试控制台',
      tab_props: '属性',
      tab_vars: '变量',
      tab_debug: '调试',
      vars_hint: '点击任意变量即可复制：',
      vars_copied: '已复制：',
      vcat_print: '打印与状态',
      vcat_temp: '温度',
      vcat_hw: '硬件与风扇',
      vcat_ams: 'AMS 与 Spoolman',
      vcat_meta: '打印机与时间',
      lbl_every_pct: '每 X % 触发一次 (0 = 每次更新)',
      lbl_temp_src: '温度来源',
      lbl_start_time: '开始时间 (HH:MM)',
      lbl_end_time: '结束时间 (HH:MM)',
      lbl_cooldown: '冷却时间（秒）',
      lbl_event_name: 'HA 事件名称',
      sel_hint: '点击画布上的节点进行配置，或从左侧拖入新节点。',
      del_node: '删除节点',
      lbl_label: '名称',
      lbl_prefix: '打印机',
      lbl_entity: '实体 ID（可选）',
      lbl_mode: '模式',
      mode_progress: '打印进度 (%)',
      mode_layer: '当前层数',
      lbl_expr: '条件表达式（如 state == "finish" 或 progress >= 50）',
      lbl_delay: '延时（秒）',
      lbl_notify: '通知服务',
      lbl_camera: '摄像头实体（截图用）',
      lbl_snap: '附带实时摄像头截图',
      lbl_title: '标题',
      lbl_msg: '消息内容（变量: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}}）',
      lbl_webhook: 'Webhook URL (Discord / Telegram)',
      lbl_service: '服务（如 light.turn_off）',
      lbl_sdata: '服务数据 JSON（可选）',
      lbl_run_sim: '模拟时也执行',
      sim_title: '模拟 Bambu Lab 事件',
      sim_sub: '使用真实的 state_changed 负载实时测试您的流程。',
      sim_p1: '开始打印',
      sim_p2: '50% 进度',
      sim_p3: 'HMS 错误',
      sim_p4: '打印完成（含截图）',
      sim_run: '运行模拟',
      sim_close: '关闭',
      sim_sent: '模拟已执行！',
      no_logs: '暂无流程日志。',
      canvas_hint: '从输出 (●) 拖到输入 (○) 连线 · 点击连线删除 · 拖拽背景平移画布',
      ed_title: '卡片标题（可选）',
    },
    sv: {
      title: 'Bambu Lab Flow Builder',
      subtitle: 'Automatisera aviseringar, ögonblicksbilder och åtgärder visuellt via Home Assistant',
      deploy: 'Driftsätt',
      deployed: 'Aktiv i HA!',
      simulate: 'Simulera Bambu-händelse',
      load_tpl: 'Exempelflöde',
      clear_all: 'Rensa',
      printer_prefix: 'Skrivare',
      all_printers: 'Alla skrivare',
      cat_trigger: 'Utlösare (Bambu / HA)',
      cat_logic: 'Logik & Filter',
      cat_action: 'Åtgärder & Aviseringar',
      n_trigger_status: 'Utskriftsstatus',
      n_trigger_progress: 'Framsteg & Lager',
      n_trigger_hms: 'AMS & Filamentlarm',
      n_trigger_temp: 'Temperaturgräns',
      n_trigger_door: 'Dörr / Kammare-ljus',
      n_trigger_drying: 'AMS Torksession',
      n_logic_rbe: 'Statusändring (RBE)',
      n_logic_if: 'Villkor (If/Else)',
      n_logic_delay: 'Fördröjning',
      n_logic_time_window: 'Tidsfönster (If/Else)',
      n_logic_cooldown: 'Cooldown (Spärrtid)',
      n_action_notify_snap: 'HA Notis + Snapshot',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA Tjänsteanrop',
      n_action_ha_event: 'Skicka HA-händelse',
      n_action_debug: 'Debugkonsol',
      tab_props: 'Egenskaper',
      tab_vars: 'Variabler',
      tab_debug: 'Debug',
      vars_hint: 'Klicka på en variabel för att kopiera den:',
      vars_copied: 'Kopierad:',
      vcat_print: 'Utskrift & Status',
      vcat_temp: 'Temperaturer',
      vcat_hw: 'Hårdvara & Fläktar',
      vcat_ams: 'AMS & Spoolman',
      vcat_meta: 'Skrivare & Tid',
      lbl_every_pct: 'Utlös varje X % (0 = varje uppdatering)',
      lbl_temp_src: 'Temperaturkälla',
      lbl_start_time: 'Starttid (HH:MM)',
      lbl_end_time: 'Sluttid (HH:MM)',
      lbl_cooldown: 'Cooldown (sekunder)',
      lbl_event_name: 'HA-händelsenamn',
      sel_hint: 'Välj en nod på duken för att konfigurera den, eller dra in nya noder från vänster.',
      del_node: 'Ta bort nod',
      lbl_label: 'Namn',
      lbl_prefix: 'Skrivare',
      lbl_entity: 'Entity ID (valfri)',
      lbl_mode: 'Läge',
      mode_progress: 'Framsteg (%)',
      mode_layer: 'Aktuellt lager',
      lbl_expr: 'Uttryck (t.ex. state == "finish" eller progress >= 50)',
      lbl_delay: 'Fördröjning (sekunder)',
      lbl_notify: 'Aviseringstjänst',
      lbl_camera: 'Kameraentitet (snapshot)',
      lbl_snap: 'Bifoga live-snapshot',
      lbl_title: 'Titel',
      lbl_msg: 'Meddelande (var: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'Webhook-URL (Discord / Telegram)',
      lbl_service: 'Tjänst (t.ex. light.turn_off)',
      lbl_sdata: 'JSON-data (valfri)',
      lbl_run_sim: 'Kör även vid simulering',
      sim_title: 'Simulera Bambu Lab-händelse',
      sim_sub: 'Testa ditt flöde live med en realistisk state_changed-payload.',
      sim_p1: 'Utskrift startad',
      sim_p2: '50% framsteg',
      sim_p3: 'HMS-fel',
      sim_p4: 'Utskrift klar (Snapshot)',
      sim_run: 'Kör simulering',
      sim_close: 'Stäng',
      sim_sent: 'Simulering utförd!',
      no_logs: 'Inga flödeshändelser loggade ännu.',
      canvas_hint: 'Dra från utgång (●) till ingång (○) · Klicka på en linje för att ta bort · Dra bakgrunden för att panorera',
      ed_title: 'Korttitel (valfri)',
    },
    tr: {
      title: 'Bambu Lab Akış Oluşturucu',
      subtitle: 'Home Assistant üzerinden bildirimleri, anlık görüntüleri ve eylemleri görsel olarak otomatikleştirin',
      deploy: 'Yayınla',
      deployed: 'HA’da aktif!',
      simulate: 'Bambu Olayı Simüle Et',
      load_tpl: 'Örnek Akış',
      clear_all: 'Temizle',
      printer_prefix: 'Yazıcı',
      all_printers: 'Tüm yazıcılar',
      cat_trigger: 'Tetikleyiciler (Bambu / HA)',
      cat_logic: 'Mantık ve Filtreler',
      cat_action: 'Eylemler ve Bildirimler',
      n_trigger_status: 'Baskı Durumu',
      n_trigger_progress: 'İlerleme ve Katmanlar',
      n_trigger_hms: 'AMS ve Filament Uyarısı',
      n_trigger_temp: 'Sıcaklık Eşiği',
      n_trigger_door: 'Kapak / Kabin Işığı',
      n_trigger_drying: 'AMS Kurutma Oturumu',
      n_logic_rbe: 'Durum Değişikliği (RBE)',
      n_logic_if: 'Koşul (If/Else)',
      n_logic_delay: 'Gecikme',
      n_logic_time_window: 'Zaman Penceresi (If/Else)',
      n_logic_cooldown: 'Bekleme Süresi (Cooldown)',
      n_action_notify_snap: 'HA Bildirim + Anlık Görüntü',
      n_action_webhook: 'Discord / Telegram Webhook',
      n_action_service: 'HA Servis Çağrısı',
      n_action_ha_event: 'HA Olayı Tetikle',
      n_action_debug: 'Hata Ayıklama Konsolu',
      tab_props: 'Özellikler',
      tab_vars: 'Değişkenler',
      tab_debug: 'Hata Ayıklama',
      vars_hint: 'Kopyalamak için bir değişkene tıklayın:',
      vars_copied: 'Kopyalandı:',
      vcat_print: 'Baskı ve Durum',
      vcat_temp: 'Sıcaklıklar',
      vcat_hw: 'Donanım ve Fanlar',
      vcat_ams: 'AMS ve Spoolman',
      vcat_meta: 'Yazıcı ve Zaman',
      lbl_every_pct: 'Her X % tetikle (0 = her güncelleme)',
      lbl_temp_src: 'Sıcaklık kaynağı',
      lbl_start_time: 'Başlangıç saati (HH:MM)',
      lbl_end_time: 'Bitiş saati (HH:MM)',
      lbl_cooldown: 'Bekleme süresi (saniye)',
      lbl_event_name: 'HA Olay adı',
      sel_hint: 'Ayarlamak için tuvaldeki bir düğüme tıklayın veya soldan sürükleyin.',
      del_node: 'Düğümü sil',
      lbl_label: 'Ad',
      lbl_prefix: 'Yazıcı',
      lbl_entity: 'Entity ID (isteğe bağlı)',
      lbl_mode: 'Mod',
      mode_progress: 'İlerleme (%)',
      mode_layer: 'Mevcut katman',
      lbl_expr: 'İfade (örn. state == "finish" veya progress >= 50)',
      lbl_delay: 'Gecikme (saniye)',
      lbl_notify: 'Bildirim servisi',
      lbl_camera: 'Kamera varlığı (anlık görüntü)',
      lbl_snap: 'Canlı kamera görüntüsü ekle',
      lbl_title: 'Başlık',
      lbl_msg: 'Mesaj (değişkenler: {{print_name}}, {{progress}}, {{state}}, {{layer}}, {{remaining_time}})',
      lbl_webhook: 'Webhook URL (Discord / Telegram)',
      lbl_service: 'Servis (örn. light.turn_off)',
      lbl_sdata: 'Servis verisi JSON (isteğe bağlı)',
      lbl_run_sim: 'Simülasyonda da çalıştır',
      sim_title: 'Bambu Lab Olayı Simüle Et',
      sim_sub: 'Akışınızı gerçekçi bir state_changed verisiyle canlı test edin.',
      sim_p1: 'Baskı Başladı',
      sim_p2: '%50 İlerleme',
      sim_p3: 'HMS Hatası',
      sim_p4: 'Baskı Bitti (Görüntülü)',
      sim_run: 'Simülasyonu çalıştır',
      sim_close: 'Kapat',
      sim_sent: 'Simülasyon çalıştırıldı!',
      no_logs: 'Henüz akış olayı kaydedilmedi.',
      canvas_hint: 'Çıkıştan (●) girişe (○) sürükleyin · Silmek için çizgiye tıklayın · Kaydırmak için arka planı sürükleyin',
      ed_title: 'Kart başlığı (isteğe bağlı)',
    },
  };

  const NODE_DEFS = [
    { type: 'trigger_status', cat: 'trigger', color: '#2563eb', icon: 'mdi:printer-3d', hasIn: false, outs: ['out'] },
    { type: 'trigger_progress', cat: 'trigger', color: '#2563eb', icon: 'mdi:progress-check', hasIn: false, outs: ['out'] },
    { type: 'trigger_hms', cat: 'trigger', color: '#2563eb', icon: 'mdi:alert-octagon-outline', hasIn: false, outs: ['out'] },
    { type: 'trigger_temp', cat: 'trigger', color: '#2563eb', icon: 'mdi:thermometer-alert', hasIn: false, outs: ['out'] },
    { type: 'trigger_door', cat: 'trigger', color: '#2563eb', icon: 'mdi:door-open', hasIn: false, outs: ['out'] },
    { type: 'trigger_drying', cat: 'trigger', color: '#2563eb', icon: 'mdi:air-humidifier', hasIn: false, outs: ['out'] },
    { type: 'logic_rbe', cat: 'logic', color: '#d97706', icon: 'mdi:filter-check-outline', hasIn: true, outs: ['out'] },
    { type: 'logic_if', cat: 'logic', color: '#d97706', icon: 'mdi:source-branch', hasIn: true, outs: ['true', 'false'] },
    { type: 'logic_time_window', cat: 'logic', color: '#d97706', icon: 'mdi:clock-outline', hasIn: true, outs: ['true', 'false'] },
    { type: 'logic_delay', cat: 'logic', color: '#d97706', icon: 'mdi:timer-sand', hasIn: true, outs: ['out'] },
    { type: 'logic_cooldown', cat: 'logic', color: '#d97706', icon: 'mdi:shield-refresh-outline', hasIn: true, outs: ['out'] },
    { type: 'action_notify_snap', cat: 'action', color: '#059669', icon: 'mdi:bell-ring-outline', hasIn: true, outs: [] },
    { type: 'action_webhook', cat: 'action', color: '#059669', icon: 'mdi:webhook', hasIn: true, outs: [] },
    { type: 'action_service', cat: 'action', color: '#059669', icon: 'mdi:cog-play-outline', hasIn: true, outs: [] },
    { type: 'action_ha_event', cat: 'action', color: '#059669', icon: 'mdi:flash-outline', hasIn: true, outs: [] },
    { type: 'action_debug', cat: 'action', color: '#059669', icon: 'mdi:bug-outline', hasIn: true, outs: [] },
  ];

  const FLOW_VARS = [
    { cat: 'vcat_print', key: 'print_name', suffix: ['subtask_name', 'gcode_filename'] },
    { cat: 'vcat_print', key: 'state', suffix: ['print_status', 'printstatus'] },
    { cat: 'vcat_print', key: 'old_state', suffix: [] },
    { cat: 'vcat_print', key: 'progress', suffix: ['print_progress', 'voortgang'] },
    { cat: 'vcat_print', key: 'layer', suffix: ['current_layer', 'huidige_laag'] },
    { cat: 'vcat_print', key: 'total_layers', suffix: ['total_layer_count', 'totaal_aantal_lagen'] },
    { cat: 'vcat_print', key: 'remaining_time', suffix: ['remaining_time', 'resterende_tijd'] },
    { cat: 'vcat_print', key: 'finish_time', suffix: ['end_time', 'eindtijd'] },
    { cat: 'vcat_print', key: 'elapsed_time', suffix: ['elapsed_time', 'verstreken_tijd'] },
    { cat: 'vcat_print', key: 'gcode_file', suffix: ['gcode_filename', 'gcode_bestand'] },
    { cat: 'vcat_temp', key: 'nozzle_temp', suffix: ['nozzle_temperature', 'nozzle_temperatuur'] },
    { cat: 'vcat_temp', key: 'nozzle_target', suffix: ['nozzle_target_temperature', 'nozzle_doeltemperatuur'] },
    { cat: 'vcat_temp', key: 'bed_temp', suffix: ['bed_temperature', 'bedtemperatuur'] },
    { cat: 'vcat_temp', key: 'bed_target', suffix: ['bed_target_temperature', 'doeltemperatuur_van_het_printbed'] },
    { cat: 'vcat_temp', key: 'chamber_temp', suffix: ['chamber_temperature', 'kamertemperatuur'] },
    { cat: 'vcat_hw', key: 'speed_profile', suffix: ['speed_profile', 'snelheidsprofiel'] },
    { cat: 'vcat_hw', key: 'part_fan', suffix: ['cooling_fan_speed', 'onderdeelkoelventilator'] },
    { cat: 'vcat_hw', key: 'aux_fan', suffix: ['aux_fan_speed', 'hulpventilator'] },
    { cat: 'vcat_hw', key: 'chamber_fan', suffix: ['chamber_fan_speed', 'kamerventilator'] },
    { cat: 'vcat_hw', key: 'chamber_light', suffix: ['chamber_light', 'kamerverlichting'] },
    { cat: 'vcat_hw', key: 'door_open', suffix: ['door', 'deur'] },
    { cat: 'vcat_hw', key: 'hms_error_count', suffix: [] },
    { cat: 'vcat_hw', key: 'hms_errors', suffix: ['hms_errors', 'hms_fouten'] },
    { cat: 'vcat_ams', key: 'active_ams_slot', suffix: ['active_tray_index', 'actieve_tray'] },
    { cat: 'vcat_ams', key: 'active_tray_type', suffix: [] },
    { cat: 'vcat_ams', key: 'active_tray_color', suffix: [] },
    { cat: 'vcat_ams', key: 'active_spool_id', suffix: [] },
    { cat: 'vcat_ams', key: 'active_spool_name', suffix: [] },
    { cat: 'vcat_ams', key: 'active_spool_remaining_g', suffix: [] },
    { cat: 'vcat_ams', key: 'print_weight_g', suffix: ['print_weight', 'printgewicht'] },
    { cat: 'vcat_meta', key: 'prefix', suffix: [] },
    { cat: 'vcat_meta', key: 'printer_name', suffix: [] },
    { cat: 'vcat_meta', key: 'entity_id', suffix: [] },
    { cat: 'vcat_meta', key: 'timestamp', suffix: [] },
  ];

  const escapeHtml = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  class BambuFlowBuilder extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._hass = null;
      this._config = {};
      this._built = false;
      this._nodes = [];
      this._edges = [];
      this._selectedNodeId = null;
      this._rightTab = 'props';
      this._pan = { x: 20, y: 20 };
      this._zoom = 1;
      this._loadedFromHass = false;
      this._lastTraceId = 0;
      this._lastLogsSig = '';
      this._printerPrefix = '';
      this._wireDrag = null;
      this._flashNodes = new Set();
      this._flashEdges = new Set();
    }

    setConfig(config) {
      this._config = config || {};
      if (this._built) this._syncHeader();
    }

    static getConfigElement() {
      return document.createElement('bambu-flow-builder-editor');
    }

    static getStubConfig() {
      return { title: '' };
    }

    getGridOptions() {
      return { columns: 'full', min_columns: 6, rows: 9, min_rows: 6 };
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._built) {
        this._built = true;
        this._build();
      }
      this._syncFromHass();
    }

    _lang() {
      const states = this._hass?.states || {};
      const pref =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        'auto';
      const raw = pref !== 'auto' ? pref : String(this._hass?.language || navigator.language || 'en');
      const short = raw.slice(0, 2).toLowerCase();
      return FLOW_I18N[short] ? short : 'en';
    }

    _t(k) {
      const l = this._lang();
      return FLOW_I18N[l]?.[k] || FLOW_I18N.en[k] || k;
    }

    _discoverPrefixes() {
      const states = this._hass?.states || {};
      const found = new Set();
      for (const eid of Object.keys(states)) {
        const m = eid.match(/^sensor\.([a-z0-9_]+?)_(?:print_status|printstatus|print_progress|voortgang)$/);
        if (m) found.add(m[1]);
      }
      return Array.from(found);
    }

    _discoverPrinters() {
      const states = this._hass?.states || {};
      const cfgPrinters =
        states['sensor.bambuspool_printers_config']?.attributes?.printers ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.printers ||
        [];
      const nameByPrefix = new Map();
      if (Array.isArray(cfgPrinters)) {
        for (const p of cfgPrinters) {
          if (p?.prefix) nameByPrefix.set(p.prefix, p.name || p.shortName || p.prefix);
        }
      }
      return this._discoverPrefixes().map((prefix) => ({
        prefix,
        name: nameByPrefix.get(prefix) || prefix,
      }));
    }

    _discoverNotifyServices() {
      const out = ['notify.persistent_notification'];
      const notifyObj = this._hass?.services?.notify;
      if (notifyObj) {
        for (const k of Object.keys(notifyObj)) {
          if (k !== 'persistent_notification' && !k.startsWith('send_message')) {
            out.push(`notify.${k}`);
          }
        }
      }
      return out;
    }

    _syncFromHass() {
      if (!this._hass) return;
      const st = this._hass.states?.['sensor.bambuspool_flows'];
      if (!this._loadedFromHass && st?.attributes) {
        this._loadedFromHass = true;
        if (Array.isArray(st.attributes.nodes) && st.attributes.nodes.length) {
          this._nodes = JSON.parse(JSON.stringify(st.attributes.nodes));
          this._edges = JSON.parse(JSON.stringify(st.attributes.edges || []));
          this._renderCanvas();
        }
      }
      const tr = st?.attributes?.last_trace;
      if (tr?.id && tr.id !== this._lastTraceId) {
        this._lastTraceId = tr.id;
        this._flashNodes = new Set(tr.nodes || []);
        this._flashEdges = new Set(tr.edges || []);
        this._renderCanvas();
        setTimeout(() => {
          this._flashNodes.clear();
          this._flashEdges.clear();
          this._renderCanvas();
        }, 1400);
      }
      const logs = st?.attributes?.logs || [];
      const sig = logs.length ? `${logs[0].ts}:${logs.length}` : '0';
      if (sig !== this._lastLogsSig) {
        this._lastLogsSig = sig;
        this._renderDebugLogs();
      }
      this._refreshPrefixSelect();
    }

    _refreshPrefixSelect() {
      const sel = this.shadowRoot?.getElementById('sel-prefix');
      if (!sel) return;
      const printers = this._discoverPrinters();
      const cur = this._printerPrefix || printers[0]?.prefix || '';
      const opts = printers.map((p) => `<option value="${escapeHtml(p.prefix)}" ${p.prefix === cur ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');
      if (sel.innerHTML !== opts) {
        sel.innerHTML = opts || `<option value="">—</option>`;
        if (!this._printerPrefix && printers[0]?.prefix) this._printerPrefix = printers[0].prefix;
      }
    }

    _syncHeader() {
      const sr = this.shadowRoot;
      const t = sr?.getElementById('fb-title');
      if (t) t.textContent = this._config?.title || this._t('title');
    }

    _build() {
      const sr = this.shadowRoot;
      sr.innerHTML = `
        <style>
          :host { display: block; width: 100%; font-family: var(--ha-font-family, system-ui, -apple-system, sans-serif); }
          ha-card { padding: 14px 16px; border-radius: 18px; width: 100%; box-sizing: border-box; overflow: hidden; }
          .topbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
          .tb-left { display: flex; align-items: center; gap: 10px; }
          .tb-left ha-icon { color: #0d7377; --mdc-icon-size: 24px; }
          .title { font-size: 17px; font-weight: 800; }
          .sub { font-size: 12px; color: var(--secondary-text-color, #64748b); }
          .tb-acts { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
          .btn { appearance: none; border: 1px solid rgba(148,163,184,0.28); background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); height: 34px; padding: 0 12px; border-radius: 10px; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
          .btn-primary { background: #0d7377; color: #fff; border-color: #0d7377; }
          .btn-sim { background: #2563eb; color: #fff; border-color: #2563eb; }
          .btn-danger { background: rgba(239,68,68,0.12); color: #ef4444; border-color: rgba(239,68,68,0.3); }
          .sel-prefix { height: 34px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.3); padding: 0 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; font-size: 12.5px; font-weight: 600; }
          .shell { display: grid; grid-template-columns: 220px minmax(0, 1fr) 310px; gap: 12px; height: calc(100vh - 205px); min-height: 460px; }
          @media (max-width: 1020px) { .shell { grid-template-columns: 1fr; height: auto; } .canvas-wrap { height: 420px; } }
          .panel { border-radius: 14px; border: 1px solid rgba(148,163,184,0.22); background: rgba(148,163,184,0.06); padding: 10px; display: flex; flex-direction: column; gap: 8px; overflow-y: auto; }
          .cat-lbl { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; color: var(--secondary-text-color, #64748b); margin-top: 4px; }
          .pal-item { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.22); border-left-width: 4px; font-size: 12px; font-weight: 700; cursor: grab; user-select: none; transition: transform 0.1s; }
          .pal-item:hover { transform: translateX(2px); }
          .pal-item ha-icon { --mdc-icon-size: 17px; flex-shrink: 0; }
          .canvas-wrap { position: relative; border-radius: 14px; border: 1px solid rgba(148,163,184,0.24); background-color: #0b1220; background-image: radial-gradient(rgba(148,163,184,0.2) 1px, transparent 1px); background-size: 20px 20px; overflow: hidden; user-select: none; }
          .canvas-stage { position: absolute; inset: 0; transform-origin: 0 0; }
          svg.wires { position: absolute; inset: 0; width: 4000px; height: 4000px; pointer-events: none; overflow: visible; }
          .wire-path { fill: none; stroke: #64748b; stroke-width: 2.5; pointer-events: stroke; cursor: pointer; transition: stroke 0.2s, stroke-width 0.2s; }
          .wire-path:hover { stroke: #ef4444; stroke-width: 3.5; }
          .wire-path.flash { stroke: #2dd4bf; stroke-width: 4; filter: drop-shadow(0 0 6px #2dd4bf); }
          .wire-draft { fill: none; stroke: #f59e0b; stroke-width: 2.2; stroke-dasharray: 5 4; pointer-events: none; }
          .fnode { position: absolute; width: 204px; border-radius: 12px; background: #1e293b; color: #f8fafc; border: 2px solid rgba(148,163,184,0.28); box-shadow: 0 8px 24px rgba(0,0,0,0.35); cursor: move; }
          .fnode.selected { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.25); }
          .fnode.flash { border-color: #2dd4bf; box-shadow: 0 0 0 4px rgba(45,212,191,0.35); }
          .fnode-hdr { display: flex; align-items: center; gap: 7px; padding: 7px 10px; border-radius: 10px 10px 0 0; font-size: 12px; font-weight: 800; color: #fff; }
          .fnode-hdr ha-icon { --mdc-icon-size: 16px; }
          .fnode-body { padding: 7px 10px; font-size: 11px; color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .port { position: absolute; width: 14px; height: 14px; border-radius: 50%; border: 2px solid #0f172a; cursor: crosshair; z-index: 3; }
          .port-in { left: -8px; top: 24px; background: #94a3b8; }
          .port-in:hover { background: #38bdf8; transform: scale(1.25); }
          .port-out { right: -8px; background: #2dd4bf; }
          .port-out:hover { background: #fbbf24; transform: scale(1.25); }
          .port-lbl { position: absolute; right: 10px; font-size: 9.5px; font-weight: 800; color: #94a3b8; pointer-events: none; }
          .canvas-hint { position: absolute; left: 10px; bottom: 8px; font-size: 11px; color: #94a3b8; background: rgba(15,23,42,0.8); padding: 4px 10px; border-radius: 999px; pointer-events: none; }
          .rtabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
          .rtab { appearance: none; border: none; border-radius: 8px; height: 32px; font: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; background: rgba(148,163,184,0.14); color: var(--primary-text-color, #0f172a); padding: 0 4px; }
          .rtab.active { background: #0d7377; color: #fff; }
          .var-list { display: flex; flex-direction: column; gap: 5px; }
          .var-chip { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 8px; border-radius: 8px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.24); font-size: 11px; cursor: pointer; text-align: left; }
          .var-chip:hover { border-color: #0d7377; background: rgba(13,115,119,0.06); }
          .var-code { font-family: monospace; font-weight: 700; color: #0d7377; }
          .var-val { color: var(--secondary-text-color, #64748b); max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px; }
          .field label { font-size: 11px; font-weight: 700; color: var(--secondary-text-color, #64748b); }
          .field input, .field select, .field textarea { width: 100%; box-sizing: border-box; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); padding: 6px 8px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; font-size: 12px; }
          .log-item { padding: 7px 8px; border-radius: 8px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.2); font-size: 11px; display: flex; flex-direction: column; gap: 3px; }
          .log-badge { display: inline-block; padding: 1px 6px; border-radius: 5px; font-size: 10px; font-weight: 800; text-transform: uppercase; margin-right: 5px; }
          .lvl-sim { background: rgba(37,99,235,0.15); color: #2563eb; }
          .lvl-action { background: rgba(22,163,74,0.15); color: #16a34a; }
          .lvl-debug, .lvl-info { background: rgba(100,116,139,0.15); color: #475569; }
          .lvl-warn, .lvl-error { background: rgba(239,68,68,0.15); color: #ef4444; }
          .sim-ov { position: fixed; inset: 0; z-index: 9999; background: rgba(15,23,42,0.62); display: flex; align-items: center; justify-content: center; padding: 16px; }
          .sim-box { width: min(480px, 100%); background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px rgba(0,0,0,0.35); display: flex; flex-direction: column; gap: 10px; }
          .sim-presets { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        </style>
        <ha-card>
          <div class="topbar">
            <div class="tb-left">
              <ha-icon icon="mdi:sitemap-outline"></ha-icon>
              <div>
                <div class="title" id="fb-title">${escapeHtml(this._config?.title || this._t('title'))}</div>
                <div class="sub">${escapeHtml(this._t('subtitle'))}</div>
              </div>
            </div>
            <div class="tb-acts">
              <select class="sel-prefix" id="sel-prefix" title="${escapeHtml(this._t('printer_prefix'))}"></select>
              <button class="btn" id="btn-tpl" type="button"><ha-icon icon="mdi:auto-fix" style="--mdc-icon-size:16px;"></ha-icon><span>${escapeHtml(this._t('load_tpl'))}</span></button>
              <button class="btn" id="btn-clear" type="button"><span>${escapeHtml(this._t('clear_all'))}</span></button>
              <button class="btn btn-sim" id="btn-sim" type="button"><ha-icon icon="mdi:play-circle-outline" style="--mdc-icon-size:16px;"></ha-icon><span>${escapeHtml(this._t('simulate'))}</span></button>
              <button class="btn btn-primary" id="btn-deploy" type="button"><ha-icon icon="mdi:rocket-launch-outline" style="--mdc-icon-size:16px;"></ha-icon><span>${escapeHtml(this._t('deploy'))}</span></button>
              <span id="fb-status" style="font-size:12px;font-weight:700;color:#16a34a;"></span>
            </div>
          </div>
          <div class="shell">
            <div class="panel" id="palette">
              ${['trigger', 'logic', 'action'].map((cat) => `
                <div class="cat-lbl">${escapeHtml(this._t(`cat_${cat}`))}</div>
                ${NODE_DEFS.filter((d) => d.cat === cat).map((d) => `
                  <div class="pal-item" draggable="true" data-ntype="${d.type}" style="border-left-color:${d.color};">
                    <ha-icon icon="${d.icon}" style="color:${d.color};"></ha-icon>
                    <span>${escapeHtml(this._t(`n_${d.type}`))}</span>
                  </div>
                `).join('')}
              `).join('')}
            </div>
            <div class="canvas-wrap" id="canvas-wrap">
              <div class="canvas-stage" id="canvas-stage">
                <svg class="wires" id="wires-svg"></svg>
                <div id="nodes-layer"></div>
              </div>
              <div class="canvas-hint">${escapeHtml(this._t('canvas_hint'))}</div>
            </div>
            <div class="panel">
              <div class="rtabs">
                <button class="rtab active" id="rtab-props" type="button">${escapeHtml(this._t('tab_props'))}</button>
                <button class="rtab" id="rtab-vars" type="button">${escapeHtml(this._t('tab_vars'))}</button>
                <button class="rtab" id="rtab-debug" type="button">${escapeHtml(this._t('tab_debug'))}</button>
              </div>
              <div id="pane-props"></div>
              <div id="pane-vars" style="display:none;flex-direction:column;gap:6px;"></div>
              <div id="pane-debug" style="display:none;flex-direction:column;gap:6px;"></div>
            </div>
          </div>
        </ha-card>`;

      this._bindEvents();
      this._renderCanvas();
      this._renderInspector();
      this._renderDebugLogs();
    }

    _addNode(type, x, y) {
      const id = `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const prefix = this._printerPrefix || this._discoverPrefixes()[0] || '';
      const defaults = {
        label: this._t(`n_${type}`),
        printer_prefix: prefix,
      };
      if (type === 'trigger_progress') { defaults.mode = 'progress'; defaults.every_pct = 0; }
      if (type === 'trigger_temp') defaults.temp_source = 'any';
      if (type === 'logic_if') defaults.expression = 'state == "finish"';
      if (type === 'logic_time_window') { defaults.start_time = '07:00'; defaults.end_time = '23:00'; }
      if (type === 'logic_delay') defaults.delay_sec = 10;
      if (type === 'logic_cooldown') defaults.cooldown_sec = 60;
      if (type === 'action_ha_event') defaults.event_name = 'bambuspool_flow_event';
      if (type === 'action_notify_snap') {
        defaults.notify_service = this._discoverNotifyServices()[0] || 'notify.persistent_notification';
        defaults.camera_entity = prefix ? `camera.${prefix}_camera` : '';
        defaults.include_snapshot = true;
        defaults.title = 'Bambu Lab: {{print_name}}';
        defaults.message = 'Status: {{state}} ({{progress}}%)';
      }
      if (type === 'action_webhook') defaults.message = '**{{print_name}}** — {{state}} ({{progress}}%)';
      if (type === 'action_service') defaults.service = 'light.turn_off';
      this._nodes.push({ id, type, x: Math.round(x), y: Math.round(y), data: defaults });
      this._selectedNodeId = id;
      this._renderCanvas();
      this._renderInspector();
    }

    _loadSampleFlow() {
      const p = this._printerPrefix || this._discoverPrefixes()[0] || 'bambu';
      const notify = this._discoverNotifyServices()[0] || 'notify.persistent_notification';
      this._nodes = [
        { id: 'n1', type: 'trigger_status', x: 30, y: 110, data: { label: this._t('n_trigger_status'), printer_prefix: p } },
        { id: 'n2', type: 'logic_rbe', x: 280, y: 110, data: { label: this._t('n_logic_rbe') } },
        { id: 'n3', type: 'logic_if', x: 530, y: 110, data: { label: 'Print Finish?', expression: 'state == "finish"' } },
        { id: 'n4', type: 'action_notify_snap', x: 800, y: 40, data: { label: this._t('n_action_notify_snap'), notify_service: notify, camera_entity: `camera.${p}_camera`, include_snapshot: true, title: 'Print klaar: {{print_name}}', message: 'Status: {{state}} ({{progress}}%)', run_on_sim: true } },
        { id: 'n5', type: 'action_debug', x: 800, y: 200, data: { label: 'Debug Log' } },
      ];
      this._edges = [
        { id: 'e1', source: 'n1', sourceHandle: 'out', target: 'n2' },
        { id: 'e2', source: 'n2', sourceHandle: 'out', target: 'n3' },
        { id: 'e3', source: 'n3', sourceHandle: 'true', target: 'n4' },
        { id: 'e4', source: 'n3', sourceHandle: 'false', target: 'n5' },
      ];
      this._selectedNodeId = 'n3';
      this._renderCanvas();
      this._renderInspector();
    }

    _bindEvents() {
      const sr = this.shadowRoot;
      const wrap = sr.getElementById('canvas-wrap');
      sr.getElementById('sel-prefix').onchange = (e) => { this._printerPrefix = e.target.value; };
      sr.getElementById('btn-tpl').onclick = () => this._loadSampleFlow();
      sr.getElementById('btn-clear').onclick = () => {
        this._nodes = []; this._edges = []; this._selectedNodeId = null;
        this._renderCanvas(); this._renderInspector();
      };
      sr.getElementById('btn-deploy').onclick = () => this._deploy();
      sr.getElementById('btn-sim').onclick = () => this._openSimulator();

      const switchRightTab = (tab) => {
        this._rightTab = tab;
        ['props', 'vars', 'debug'].forEach((t) => {
          sr.getElementById(`rtab-${t}`)?.classList.toggle('active', t === tab);
          const p = sr.getElementById(`pane-${t}`);
          if (p) p.style.display = t === tab ? (t === 'props' ? 'block' : 'flex') : 'none';
        });
        if (tab === 'vars') this._renderVarsMenu();
      };
      sr.getElementById('rtab-props').onclick = () => switchRightTab('props');
      sr.getElementById('rtab-vars').onclick = () => switchRightTab('vars');
      sr.getElementById('rtab-debug').onclick = () => switchRightTab('debug');

      sr.querySelectorAll('.pal-item').forEach((item) => {
        item.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', item.getAttribute('data-ntype') || '');
        });
        item.addEventListener('click', () => {
          const ntype = item.getAttribute('data-ntype');
          if (ntype) this._addNode(ntype, 60 + this._nodes.length * 26, 60 + (this._nodes.length % 4) * 70);
        });
      });

      wrap.addEventListener('dragover', (e) => e.preventDefault());
      wrap.addEventListener('drop', (e) => {
        e.preventDefault();
        const ntype = e.dataTransfer.getData('text/plain');
        if (!ntype) return;
        const rect = wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left - this._pan.x) / this._zoom;
        const y = (e.clientY - rect.top - this._pan.y) / this._zoom;
        this._addNode(ntype, x - 90, y - 24);
      });

      let panning = false;
      let panStart = { x: 0, y: 0 };
      wrap.addEventListener('pointerdown', (e) => {
        if (e.target === wrap || e.target.id === 'canvas-stage' || e.target.id === 'nodes-layer') {
          panning = true;
          panStart = { x: e.clientX - this._pan.x, y: e.clientY - this._pan.y };
        }
      });
      window.addEventListener('pointermove', (e) => {
        if (panning) {
          this._pan = { x: e.clientX - panStart.x, y: e.clientY - panStart.y };
          this._applyStageTransform();
        } else if (this._wireDrag) {
          const rect = wrap.getBoundingClientRect();
          this._wireDrag.mx = (e.clientX - rect.left - this._pan.x) / this._zoom;
          this._wireDrag.my = (e.clientY - rect.top - this._pan.y) / this._zoom;
          this._renderWires();
        }
      });
      window.addEventListener('pointerup', () => {
        panning = false;
        if (this._wireDrag) {
          this._wireDrag = null;
          this._renderWires();
        }
      });
      wrap.addEventListener('wheel', (e) => {
        e.preventDefault();
        this._zoom = Math.max(0.55, Math.min(1.6, this._zoom * (e.deltaY > 0 ? 0.92 : 1.08)));
        this._applyStageTransform();
      }, { passive: false });
    }

    _applyStageTransform() {
      const st = this.shadowRoot?.getElementById('canvas-stage');
      if (st) st.style.transform = `translate(${this._pan.x}px, ${this._pan.y}px) scale(${this._zoom})`;
    }

    _renderCanvas() {
      const sr = this.shadowRoot;
      const layer = sr?.getElementById('nodes-layer');
      if (!layer) return;
      this._applyStageTransform();
      layer.innerHTML = this._nodes.map((n) => {
        const def = NODE_DEFS.find((d) => d.type === n.type) || NODE_DEFS[0];
        const sel = n.id === this._selectedNodeId ? 'selected' : '';
        const fl = this._flashNodes.has(n.id) ? 'flash' : '';
        const sub = n.data?.expression || n.data?.entity_id || n.data?.printer_prefix || n.data?.service || '';
        const outsHtml = def.outs.map((oh, idx) => {
          const top = def.outs.length > 1 ? (idx === 0 ? 18 : 42) : 24;
          const lbl = def.outs.length > 1 ? `<span class="port-lbl" style="top:${top - 1}px;">${oh === 'true' ? 'T' : 'F'}</span>` : '';
          return `${lbl}<div class="port port-out" data-nid="${n.id}" data-handle="${oh}" style="top:${top}px;"></div>`;
        }).join('');
        return `
          <div class="fnode ${sel} ${fl}" data-nid="${n.id}" style="left:${n.x}px;top:${n.y}px;">
            ${def.hasIn ? `<div class="port port-in" data-nid="${n.id}"></div>` : ''}
            <div class="fnode-hdr" style="background:${def.color};">
              <ha-icon icon="${def.icon}"></ha-icon>
              <span>${escapeHtml(n.data?.label || this._t(`n_${n.type}`))}</span>
            </div>
            <div class="fnode-body">${escapeHtml(sub || n.type)}</div>
            ${outsHtml}
          </div>`;
      }).join('');

      layer.querySelectorAll('.fnode').forEach((el) => {
        const nid = el.getAttribute('data-nid');
        el.addEventListener('pointerdown', (e) => {
          if (e.target.classList.contains('port')) return;
          e.stopPropagation();
          this._selectedNodeId = nid;
          this._renderInspector();
          layer.querySelectorAll('.fnode').forEach((x) => x.classList.toggle('selected', x.getAttribute('data-nid') === nid));
          const node = this._nodes.find((n) => n.id === nid);
          if (!node) return;
          const sx = e.clientX, sy = e.clientY;
          const ox = node.x, oy = node.y;
          const onMove = (me) => {
            node.x = Math.round(ox + (me.clientX - sx) / this._zoom);
            node.y = Math.round(oy + (me.clientY - sy) / this._zoom);
            el.style.left = `${node.x}px`;
            el.style.top = `${node.y}px`;
            this._renderWires();
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });
      });

      layer.querySelectorAll('.port-out').forEach((p) => {
        p.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          const wrap = sr.getElementById('canvas-wrap').getBoundingClientRect();
          const sid = p.getAttribute('data-nid');
          const sh = p.getAttribute('data-handle') || 'out';
          const sp = this._portPos(sid, 'out', sh);
          this._wireDrag = {
            source: sid,
            sourceHandle: sh,
            sx: sp.x,
            sy: sp.y,
            mx: (e.clientX - wrap.left - this._pan.x) / this._zoom,
            my: (e.clientY - wrap.top - this._pan.y) / this._zoom,
          };
        });
      });

      layer.querySelectorAll('.port-in').forEach((p) => {
        p.addEventListener('pointerup', (e) => {
          e.stopPropagation();
          if (!this._wireDrag) return;
          const tid = p.getAttribute('data-nid');
          if (tid && tid !== this._wireDrag.source) {
            const exists = this._edges.some((ed) => ed.source === this._wireDrag.source && ed.sourceHandle === this._wireDrag.sourceHandle && ed.target === tid);
            if (!exists) {
              this._edges.push({
                id: `e_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
                source: this._wireDrag.source,
                sourceHandle: this._wireDrag.sourceHandle,
                target: tid,
              });
            }
          }
          this._wireDrag = null;
          this._renderWires();
        });
      });

      this._renderWires();
    }

    _portPos(nid, kind, handle) {
      const n = this._nodes.find((x) => x.id === nid);
      if (!n) return { x: 0, y: 0 };
      if (kind === 'in') return { x: n.x, y: n.y + 31 };
      const def = NODE_DEFS.find((d) => d.type === n.type);
      const multi = def && def.outs.length > 1;
      const top = multi ? (handle === 'false' ? 49 : 25) : 31;
      return { x: n.x + 204, y: n.y + top };
    }

    _renderWires() {
      const svg = this.shadowRoot?.getElementById('wires-svg');
      if (!svg) return;
      const bezier = (x1, y1, x2, y2) => {
        const dx = Math.max(45, Math.abs(x2 - x1) * 0.5);
        return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      };
      let html = this._edges.map((ed) => {
        const a = this._portPos(ed.source, 'out', ed.sourceHandle);
        const b = this._portPos(ed.target, 'in');
        const fl = this._flashEdges.has(ed.id) ? 'flash' : '';
        return `<path class="wire-path ${fl}" data-eid="${ed.id}" d="${bezier(a.x, a.y, b.x, b.y)}"></path>`;
      }).join('');
      if (this._wireDrag) {
        html += `<path class="wire-draft" d="${bezier(this._wireDrag.sx, this._wireDrag.sy, this._wireDrag.mx, this._wireDrag.my)}"></path>`;
      }
      svg.innerHTML = html;
      svg.querySelectorAll('.wire-path').forEach((p) => {
        p.addEventListener('click', (e) => {
          e.stopPropagation();
          const eid = p.getAttribute('data-eid');
          this._edges = this._edges.filter((x) => x.id !== eid);
          this._renderWires();
        });
      });
    }

    _renderInspector() {
      const pane = this.shadowRoot?.getElementById('pane-props');
      if (!pane) return;
      const n = this._nodes.find((x) => x.id === this._selectedNodeId);
      if (!n) {
        pane.innerHTML = `<div style="font-size:12px;color:var(--secondary-text-color);line-height:1.45;">${escapeHtml(this._t('sel_hint'))}</div>`;
        return;
      }
      const d = n.data || {};
      const f = (id, lbl, val, ph = '') => `<div class="field"><label>${escapeHtml(this._t(lbl))}</label><input id="${id}" type="text" value="${escapeHtml(val || '')}" placeholder="${escapeHtml(ph)}"></div>`;
      let extra = '';
      if (n.type.startsWith('trigger_')) {
        const printers = this._discoverPrinters();
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_prefix'))}</label><select id="p-prefix"><option value="" ${!d.printer_prefix ? 'selected' : ''}>${escapeHtml(this._t('all_printers'))}</option>${printers.map((p) => `<option value="${escapeHtml(p.prefix)}" ${d.printer_prefix === p.prefix ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}</select></div>`;
        extra += f('p-entity', 'lbl_entity', d.entity_id, 'sensor.printer_print_status');
        if (n.type === 'trigger_progress') {
          extra += `<div class="field"><label>${escapeHtml(this._t('lbl_mode'))}</label><select id="p-mode"><option value="progress" ${d.mode !== 'layer' ? 'selected' : ''}>${escapeHtml(this._t('mode_progress'))}</option><option value="layer" ${d.mode === 'layer' ? 'selected' : ''}>${escapeHtml(this._t('mode_layer'))}</option></select></div>`;
          extra += `<div class="field"><label>${escapeHtml(this._t('lbl_every_pct'))}</label><input id="p-every" type="number" min="0" max="100" value="${Number(d.every_pct || 0)}"></div>`;
        } else if (n.type === 'trigger_temp') {
          extra += `<div class="field"><label>${escapeHtml(this._t('lbl_temp_src'))}</label><select id="p-tsrc"><option value="any" ${d.temp_source === 'any' ? 'selected' : ''}>All (Nozzle/Bed/Chamber)</option><option value="nozzle" ${d.temp_source === 'nozzle' ? 'selected' : ''}>Nozzle</option><option value="bed" ${d.temp_source === 'bed' ? 'selected' : ''}>Bed</option><option value="chamber" ${d.temp_source === 'chamber' ? 'selected' : ''}>Chamber</option></select></div>`;
        }
      } else if (n.type === 'logic_if') {
        extra += f('p-expr', 'lbl_expr', d.expression, 'state == "finish"');
      } else if (n.type === 'logic_time_window') {
        extra += f('p-tstart', 'lbl_start_time', d.start_time || '07:00', '07:00');
        extra += f('p-tend', 'lbl_end_time', d.end_time || '23:00', '23:00');
      } else if (n.type === 'logic_delay') {
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_delay'))}</label><input id="p-delay" type="number" min="0" value="${Number(d.delay_sec || 0)}"></div>`;
      } else if (n.type === 'logic_cooldown') {
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_cooldown'))}</label><input id="p-cd" type="number" min="1" value="${Number(d.cooldown_sec || 60)}"></div>`;
      } else if (n.type === 'action_ha_event') {
        extra += f('p-evname', 'lbl_event_name', d.event_name || 'bambuspool_flow_event');
        extra += `<div class="field" style="flex-direction:row;align-items:center;justify-content:space-between;"><label style="margin:0;">${escapeHtml(this._t('lbl_run_sim'))}</label><input id="p-sim" type="checkbox" style="width:auto;" ${d.run_on_sim ? 'checked' : ''}></div>`;
      } else if (n.type === 'action_notify_snap') {
        const svcs = this._discoverNotifyServices();
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_notify'))}</label><select id="p-notify">${svcs.map((s) => `<option value="${escapeHtml(s)}" ${d.notify_service === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}</select></div>`;
        extra += f('p-cam', 'lbl_camera', d.camera_entity, 'camera.printer_camera');
        extra += `<div class="field" style="flex-direction:row;align-items:center;justify-content:space-between;"><label style="margin:0;">${escapeHtml(this._t('lbl_snap'))}</label><input id="p-snap" type="checkbox" style="width:auto;" ${d.include_snapshot !== false ? 'checked' : ''}></div>`;
        extra += f('p-title', 'lbl_title', d.title);
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_msg'))}</label><textarea id="p-msg" rows="2">${escapeHtml(d.message || '')}</textarea></div>`;
        extra += `<div class="field" style="flex-direction:row;align-items:center;justify-content:space-between;"><label style="margin:0;">${escapeHtml(this._t('lbl_run_sim'))}</label><input id="p-sim" type="checkbox" style="width:auto;" ${d.run_on_sim ? 'checked' : ''}></div>`;
      } else if (n.type === 'action_webhook') {
        extra += f('p-hook', 'lbl_webhook', d.webhook_url, 'https://discord.com/api/webhooks/...');
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_msg'))}</label><textarea id="p-msg" rows="2">${escapeHtml(d.message || '')}</textarea></div>`;
        extra += `<div class="field" style="flex-direction:row;align-items:center;justify-content:space-between;"><label style="margin:0;">${escapeHtml(this._t('lbl_run_sim'))}</label><input id="p-sim" type="checkbox" style="width:auto;" ${d.run_on_sim ? 'checked' : ''}></div>`;
      } else if (n.type === 'action_service') {
        extra += f('p-svc', 'lbl_service', d.service, 'light.turn_off');
        extra += f('p-entity', 'lbl_entity', d.entity_id, 'light.printer_chamber_light');
        extra += `<div class="field"><label>${escapeHtml(this._t('lbl_sdata'))}</label><textarea id="p-sdata" rows="2">${escapeHtml(d.service_data || '')}</textarea></div>`;
      }

      pane.innerHTML = `${f('p-label', 'lbl_label', d.label)}${extra}<button class="btn btn-danger" id="btn-del-node" type="button" style="width:100%;justify-content:center;margin-top:6px;">${escapeHtml(this._t('del_node'))}</button>`;

      const bind = (id, key, prop = 'value', cast = (v) => v) => {
        const el = pane.querySelector(`#${id}`);
        if (!el) return;
        el.oninput = el.onchange = () => {
          n.data[key] = cast(el[prop]);
          this._renderCanvas();
        };
      };
      bind('p-label', 'label');
      bind('p-prefix', 'printer_prefix');
      bind('p-entity', 'entity_id');
      bind('p-mode', 'mode');
      bind('p-every', 'every_pct', 'value', Number);
      bind('p-tsrc', 'temp_source');
      bind('p-expr', 'expression');
      bind('p-tstart', 'start_time');
      bind('p-tend', 'end_time');
      bind('p-delay', 'delay_sec', 'value', Number);
      bind('p-cd', 'cooldown_sec', 'value', Number);
      bind('p-evname', 'event_name');
      bind('p-notify', 'notify_service');
      bind('p-cam', 'camera_entity');
      bind('p-snap', 'include_snapshot', 'checked', Boolean);
      bind('p-title', 'title');
      bind('p-msg', 'message');
      bind('p-hook', 'webhook_url');
      bind('p-svc', 'service');
      bind('p-sdata', 'service_data');
      bind('p-sim', 'run_on_sim', 'checked', Boolean);

      pane.querySelector('#btn-del-node').onclick = () => {
        this._nodes = this._nodes.filter((x) => x.id !== n.id);
        this._edges = this._edges.filter((e) => e.source !== n.id && e.target !== n.id);
        this._selectedNodeId = null;
        this._renderCanvas();
        this._renderInspector();
      };
    }

    _renderVarsMenu() {
      const pane = this.shadowRoot?.getElementById('pane-vars');
      if (!pane) return;
      const p = this._printerPrefix || this._discoverPrefixes()[0] || '';
      const states = this._hass?.states || {};
      const liveVal = (v) => {
        if (!p || !v.suffix.length) return '';
        for (const s of v.suffix) {
          const st = states[`sensor.${p}_${s}`] || states[`binary_sensor.${p}_${s}`] || states[`light.${p}_${s}`] || states[`select.${p}_${s}`] || states[`fan.${p}_${s}`];
          if (st && st.state !== 'unavailable') return st.state;
        }
        return '';
      };
      const cats = ['vcat_print', 'vcat_temp', 'vcat_hw', 'vcat_ams', 'vcat_meta'];
      pane.innerHTML = `<div style="font-size:11.5px;color:var(--secondary-text-color);line-height:1.4;">${escapeHtml(this._t('vars_hint'))}</div><div id="var-copy-msg" style="font-size:11.5px;font-weight:700;color:#16a34a;min-height:16px;"></div>` +
        cats.map((cat) => `
          <div class="cat-lbl">${escapeHtml(this._t(cat))}</div>
          <div class="var-list">
            ${FLOW_VARS.filter((v) => v.cat === cat).map((v) => {
              const lv = liveVal(v);
              return `<button class="var-chip" data-vkey="${v.key}" type="button"><span class="var-code">{{${v.key}}}</span><span class="var-val">${escapeHtml(lv)}</span></button>`;
            }).join('')}
          </div>
        `).join('');
      pane.querySelectorAll('.var-chip').forEach((btn) => {
        btn.onclick = () => {
          const token = `{{${btn.getAttribute('data-vkey')}}}`;
          navigator.clipboard?.writeText(token).catch(() => {});
          const msg = pane.querySelector('#var-copy-msg');
          if (msg) {
            msg.textContent = `${this._t('vars_copied')} ${token}`;
            setTimeout(() => { if (msg) msg.textContent = ''; }, 2000);
          }
        };
      });
    }

    _renderDebugLogs() {
      const pane = this.shadowRoot?.getElementById('pane-debug');
      if (!pane) return;
      const logs = this._hass?.states?.['sensor.bambuspool_flows']?.attributes?.logs || [];
      if (!logs.length) {
        pane.innerHTML = `<div style="font-size:12px;color:var(--secondary-text-color);">${escapeHtml(this._t('no_logs'))}</div>`;
        return;
      }
      pane.innerHTML = logs.slice(0, 25).map((l) => {
        const tm = l.ts ? new Date(l.ts).toLocaleTimeString() : '';
        return `<div class="log-item"><div><span class="log-badge lvl-${escapeHtml(l.level || 'info')}">${escapeHtml(l.level || 'info')}</span><b>${escapeHtml(tm)}</b></div><div>${escapeHtml(l.message || '')}</div></div>`;
      }).join('');
    }

    async _deploy() {
      if (!this._hass) return;
      const stEl = this.shadowRoot.getElementById('fb-status');
      try {
        await this._hass.callService('bambuspool', 'save_flows', {
          nodes: this._nodes,
          edges: this._edges,
        });
        stEl.style.color = '#16a34a';
        stEl.textContent = this._t('deployed');
        setTimeout(() => { if (stEl) stEl.textContent = ''; }, 2500);
      } catch (err) {
        stEl.style.color = '#ef4444';
        stEl.textContent = err?.message || String(err);
      }
    }

    _openSimulator() {
      const p = this._printerPrefix || this._discoverPrefixes()[0] || 'bambu';
      const ov = document.createElement('div');
      ov.className = 'sim-ov';
      ov.innerHTML = `
        <div class="sim-box">
          <div style="font-size:16px;font-weight:800;">${escapeHtml(this._t('sim_title'))}</div>
          <div style="font-size:12px;color:var(--secondary-text-color);">${escapeHtml(this._t('sim_sub'))}</div>
          <div class="sim-presets">
            <button class="btn" id="sp-1" type="button">${escapeHtml(this._t('sim_p1'))}</button>
            <button class="btn" id="sp-2" type="button">${escapeHtml(this._t('sim_p2'))}</button>
            <button class="btn" id="sp-3" type="button">${escapeHtml(this._t('sim_p3'))}</button>
            <button class="btn" id="sp-4" type="button">${escapeHtml(this._t('sim_p4'))}</button>
          </div>
          <div class="field"><label>Entity ID</label><input id="sim-eid" type="text" value="sensor.${escapeHtml(p)}_print_status"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="field"><label>New State</label><input id="sim-st" type="text" value="finish"></div>
            <div class="field"><label>Old State</label><input id="sim-old" type="text" value="running"></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="field"><label>Print Name</label><input id="sim-name" type="text" value="Bambu_Test_Model.3mf"></div>
            <div class="field"><label>Progress (%)</label><input id="sim-prog" type="number" value="100"></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <span id="sim-msg" style="font-size:12px;font-weight:700;color:#16a34a;align-self:center;margin-right:auto;"></span>
            <button class="btn" id="sim-close" type="button">${escapeHtml(this._t('sim_close'))}</button>
            <button class="btn btn-sim" id="sim-run" type="button">${escapeHtml(this._t('sim_run'))}</button>
          </div>
        </div>`;
      const setPreset = (eid, st, old, prog) => {
        ov.querySelector('#sim-eid').value = eid;
        ov.querySelector('#sim-st').value = st;
        ov.querySelector('#sim-old').value = old;
        ov.querySelector('#sim-prog').value = prog;
      };
      ov.querySelector('#sp-1').onclick = () => setPreset(`sensor.${p}_print_status`, 'running', 'idle', 1);
      ov.querySelector('#sp-2').onclick = () => setPreset(`sensor.${p}_print_progress`, '50', '49', 50);
      ov.querySelector('#sp-3').onclick = () => setPreset(`binary_sensor.${p}_hms_errors`, 'on', 'off', 37);
      ov.querySelector('#sp-4').onclick = () => setPreset(`sensor.${p}_print_status`, 'finish', 'running', 100);
      ov.querySelector('#sim-close').onclick = () => ov.remove();
      ov.querySelector('#sim-run').onclick = async () => {
        if (!this._hass) return;
        if (this._nodes.length) {
          await this._hass.callService('bambuspool', 'save_flows', {
            nodes: this._nodes,
            edges: this._edges,
          });
        }
        await this._hass.callService('bambuspool', 'simulate_flow', {
          entity_id: ov.querySelector('#sim-eid').value.trim(),
          state: ov.querySelector('#sim-st').value.trim(),
          old_state: ov.querySelector('#sim-old').value.trim(),
          attributes: {
            print_name: ov.querySelector('#sim-name').value.trim(),
            progress: Number(ov.querySelector('#sim-prog').value || 0),
          },
        });
        ov.querySelector('#sim-msg').textContent = this._t('sim_sent');
      };
      this.shadowRoot.appendChild(ov);
    }
  }

  if (!customElements.get('bambu-flow-builder')) {
    customElements.define('bambu-flow-builder', BambuFlowBuilder);
  }

  class BambuFlowBuilderEditor extends HTMLElement {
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
      const inp = this.shadowRoot?.getElementById('ed-title');
      if (inp) inp.value = this._config.title || '';
    }

    set hass(hass) {
      this._hass = hass;
      if (this._built) this._syncLabel();
    }

    _syncLabel() {
      const states = this._hass?.states || {};
      const pref = states['sensor.bambuspool_printers_config']?.attributes?.settings?.language || 'auto';
      const lang = pref !== 'auto' ? pref : String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      const lbl = this.shadowRoot?.getElementById('lbl-title');
      if (lbl) lbl.textContent = (FLOW_I18N[lang] || FLOW_I18N.en).ed_title;
    }

    _build() {
      this._built = true;
      this.shadowRoot.innerHTML = `<div style="display:flex;flex-direction:column;gap:4px;padding:6px 0;font-family:var(--ha-font-family,system-ui,sans-serif);"><label id="lbl-title" style="font-size:12px;font-weight:600;color:var(--secondary-text-color,#64748b);"></label><input id="ed-title" type="text" style="width:100%;box-sizing:border-box;height:38px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);padding:0 10px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#0f172a);font:inherit;"></div>`;
      this.shadowRoot.getElementById('ed-title').oninput = (e) => {
        this._config = { ...this._config, title: e.target.value };
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
      };
      this._syncLabel();
    }
  }

  if (!customElements.get('bambu-flow-builder-editor')) {
    customElements.define('bambu-flow-builder-editor', BambuFlowBuilderEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'bambu-flow-builder')) {
    window.customCards.push({
      type: 'bambu-flow-builder',
      name: 'Bambu Lab Flow Builder',
      description: 'Visual Node-RED style automation flow builder for Bambu Lab printers in Home Assistant',
      preview: true,
    });
  }
})();
