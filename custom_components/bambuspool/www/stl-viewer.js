(() => {
  const VIEWER_I18N = {
    nl: {
      title: '3D Model Viewer',
      subtitle: 'Bekijk .STL of .3MF bestanden lokaal in 3D · 360° draaien, zoomen & spoelkleuren kiezen',
      drop_title: 'Sleep een .STL of .3MF bestand hierheen',
      drop_sub: 'of klik om een bestand te kiezen (100% lokaal in je browser)',
      pick_file: 'Bestand kiezen',
      spool_color: 'Spoelkleur uit Spoolman',
      custom_color: 'Eigen kleur',
      no_spool: 'Geen spoel (eigen kleur)',
      infill_lbl: 'Infill schatting',
      wireframe: 'Wireframe',
      grid: 'Bouwplaat',
      autorotate: 'Draaien',
      reset_cam: 'Reset camera',
      dims: 'Afmetingen',
      volume: 'Volume (massief)',
      est_weight: 'Geschat gewicht',
      est_cost: 'Geschatte kosten',
      est_time: 'Geschatte printtijd',
      slicer_time: 'Printtijd (Slicer)',
      layer_height: 'Laaghoogte',
      ed_layer: 'Standaard laaghoogte (mm)',
      triangles: 'Driehoeken',
      bed_fit_ok: 'Past op bouwplaat',
      bed_fit_no: 'Te groot voor bouwplaat',
      hint: 'Slepen = 360° draaien · Scroll = zoomen · Shift+slepen = verplaatsen',
      err_parse: 'Kon het 3D-bestand niet lezen',
      loading: '3D-model laden...',
      ed_title: 'Kaarttitel (optioneel)',
      ed_color: 'Standaard kleur',
      ed_infill: 'Standaard infill (%)',
      ed_bed: 'Bouwplaat (mm)',
      ed_height: '3D-venster hoogte (px)',
      ed_grid: 'Bouwplaat-grid tonen',
      ed_wire: 'Standaard wireframe',
      ed_spin: 'Standaard automatisch draaien',
      ed_stats: 'Statistieken & kleurpaneel tonen',
      measure_btn: 'Meten',
      meas_dist: 'Afstand (2 pt)',
      meas_diam: 'Diameter (3 pt)',
      meas_area: 'Oppervlakte (3+ pt)',
      meas_angle: 'Hoek (3 pt)',
      meas_off: 'Uit',
      meas_finish: 'Sluiten & berekenen',
      meas_name_ph: 'Naam meting...',
      meas_save: 'Opslaan',
      export_pdf: 'Tekening PDF',
      meas_title: 'Eigen metingen',
      meas_empty: 'Kies een optie bij "Meten" en klik op het model.',
      meas_pick_p2: 'Klik tweede punt op het model...',
      meas_pick_diam: 'Klik punt {n}/3 op de cirkel...',
      meas_pick_diam_smart: 'Klik 1× op cirkelrand (of 3 punten)...',
      snap_center: 'Middelpunt',
      snap_vertex: 'Hoekpunt',
      snap_mid: 'Midden',
      meas_pick_area: 'Klik hoekpunten ({n} gekozen, min 3)...',
      meas_pick_angle: 'Klik punt {n}/3 (hoekpunt bij 2)...',
      pdf_front: 'VOORAANZICHT',
      pdf_side: 'ZIJAANZICHT RECHTS',
      pdf_top: 'BOVENAANZICHT',
      pdf_iso: 'ISOMETRISCH 3D',
      pdf_unit: 'Eenheid: mm',
      pdf_custom_meas: 'EIGEN METINGEN',
      recent_title: 'Eerdere modellen',
      recent_empty: 'Nog geen bestanden ingeladen.',
      spool_search_ph: 'Zoek spoel (bijv. white, #28, PLA)...',
    },
    en: {
      title: '3D Model Viewer',
      subtitle: 'Inspect .STL or .3MF files locally in 3D · 360° orbit, zoom & spool colors',
      drop_title: 'Drop an .STL or .3MF file here',
      drop_sub: 'or click to browse (100% local in your browser)',
      pick_file: 'Choose file',
      spool_color: 'Spoolman spool color',
      custom_color: 'Custom color',
      no_spool: 'No spool (custom color)',
      infill_lbl: 'Infill estimate',
      wireframe: 'Wireframe',
      grid: 'Build plate',
      autorotate: 'Spin',
      reset_cam: 'Reset camera',
      dims: 'Dimensions',
      volume: 'Volume (solid)',
      est_weight: 'Est. weight',
      est_cost: 'Est. cost',
      est_time: 'Est. print time',
      slicer_time: 'Print time (Slicer)',
      layer_height: 'Layer height',
      ed_layer: 'Default layer height (mm)',
      triangles: 'Triangles',
      bed_fit_ok: 'Fits build plate',
      bed_fit_no: 'Exceeds build plate',
      hint: 'Drag = 360° orbit · Scroll = zoom · Shift+drag = pan',
      err_parse: 'Could not parse 3D file',
      loading: 'Loading 3D model...',
      ed_title: 'Card title (optional)',
      ed_color: 'Default color',
      ed_infill: 'Default infill (%)',
      ed_bed: 'Build plate size (mm)',
      ed_height: '3D viewport height (px)',
      ed_grid: 'Show build plate grid',
      ed_wire: 'Wireframe by default',
      ed_spin: 'Auto-spin by default',
      ed_stats: 'Show stats & color panel',
      measure_btn: 'Measure',
      meas_dist: 'Distance (2 pts)',
      meas_diam: 'Diameter (3 pts)',
      meas_area: 'Area (3+ pts)',
      meas_angle: 'Angle (3 pts)',
      meas_off: 'Off',
      meas_finish: 'Close & calculate',
      meas_name_ph: 'Measurement name...',
      meas_save: 'Save',
      export_pdf: 'Drawing PDF',
      meas_title: 'Custom measurements',
      meas_empty: 'Choose an option in "Measure" and click on the model.',
      meas_pick_p2: 'Click second point on the model...',
      meas_pick_diam: 'Click point {n}/3 on the circle...',
      meas_pick_diam_smart: 'Click 1× on circle edge (or 3 pts)...',
      snap_center: 'Center',
      snap_vertex: 'Vertex',
      snap_mid: 'Midpoint',
      meas_pick_area: 'Click vertices ({n} picked, min 3)...',
      meas_pick_angle: 'Click point {n}/3 (vertex at 2)...',
      pdf_front: 'FRONT VIEW',
      pdf_side: 'RIGHT VIEW',
      pdf_top: 'TOP VIEW',
      pdf_iso: 'ISOMETRIC 3D',
      pdf_unit: 'Unit: mm',
      pdf_custom_meas: 'CUSTOM MEASUREMENTS',
      recent_title: 'Recent models',
      recent_empty: 'No files loaded yet.',
      spool_search_ph: 'Search spool (e.g. white, #28, PLA)...',
    },
    de: {
      title: '3D-Modell-Viewer',
      subtitle: '.STL- oder .3MF-Dateien lokal in 3D ansehen · 360° drehen, zoomen & Spulenfarben',
      drop_title: '.STL- oder .3MF-Datei hierher ziehen',
      drop_sub: 'oder klicken zum Auswählen (100% lokal im Browser)',
      pick_file: 'Datei wählen',
      spool_color: 'Spoolman-Spulenfarbe',
      custom_color: 'Eigene Farbe',
      no_spool: 'Keine Spule (eigene Farbe)',
      infill_lbl: 'Infill-Schätzung',
      wireframe: 'Drahtgitter',
      grid: 'Druckbett',
      autorotate: 'Drehen',
      reset_cam: 'Kamera zurücksetzen',
      dims: 'Abmessungen',
      volume: 'Volumen (voll)',
      est_weight: 'Gesch. Gewicht',
      est_cost: 'Gesch. Kosten',
      est_time: 'Gesch. Druckzeit',
      slicer_time: 'Druckzeit (Slicer)',
      layer_height: 'Schichthöhe',
      ed_layer: 'Standard-Schichthöhe (mm)',
      triangles: 'Dreiecke',
      bed_fit_ok: 'Passt aufs Druckbett',
      bed_fit_no: 'Zu groß für Druckbett',
      hint: 'Ziehen = 360° drehen · Scrollen = zoomen · Shift+Ziehen = verschieben',
      err_parse: '3D-Datei konnte nicht gelesen werden',
      loading: '3D-Modell wird geladen...',
      ed_title: 'Kartentitel (optional)',
      ed_color: 'Standardfarbe',
      ed_infill: 'Standard-Infill (%)',
      ed_bed: 'Druckbettgröße (mm)',
      ed_height: '3D-Ansicht Höhe (px)',
      ed_grid: 'Druckbett-Raster anzeigen',
      ed_wire: 'Standardmäßig Drahtgitter',
      ed_spin: 'Automatisch drehen',
      ed_stats: 'Statistik- & Farbpanel anzeigen',
      measure_btn: 'Messen',
      meas_dist: 'Abstand (2 Pkt)',
      meas_diam: 'Durchmesser (3 Pkt)',
      meas_area: 'Fläche (3+ Pkt)',
      meas_angle: 'Winkel (3 Pkt)',
      meas_off: 'Aus',
      meas_finish: 'Schließen & berechnen',
      meas_name_ph: 'Messungsname...',
      meas_save: 'Speichern',
      export_pdf: 'Zeichnung PDF',
      meas_title: 'Eigene Messungen',
      meas_empty: 'Option bei "Messen" wählen und aufs Modell klicken.',
      meas_pick_p2: 'Zweiten Punkt auf dem Modell anklicken...',
      meas_pick_diam: 'Punkt {n}/3 auf dem Kreis anklicken...',
      meas_pick_diam_smart: '1× auf Kreisrand klicken (oder 3 Pkt)...',
      snap_center: 'Mittelpunkt',
      snap_vertex: 'Eckpunkt',
      snap_mid: 'Mitte',
      meas_pick_area: 'Eckpunkte anklicken ({n} gewählt, min. 3)...',
      meas_pick_angle: 'Punkt {n}/3 anklicken (Scheitel bei 2)...',
      pdf_front: 'VORDERANSICHT',
      pdf_side: 'SEITENANSICHT RECHTS',
      pdf_top: 'DRAUFSICHT',
      pdf_iso: 'ISOMETRISCH 3D',
      pdf_unit: 'Einheit: mm',
      pdf_custom_meas: 'EIGENE MESSUNGEN',
      recent_title: 'Letzte Modelle',
      recent_empty: 'Noch keine Dateien geladen.',
      spool_search_ph: 'Spule suchen (z. B. white, #28, PLA)...',
    },
    fr: {
      title: 'Visionneuse 3D',
      subtitle: 'Visualisez des fichiers .STL ou .3MF localement en 3D · rotation 360°, zoom & couleurs',
      drop_title: 'Déposez un fichier .STL ou .3MF ici',
      drop_sub: 'ou cliquez pour parcourir (100% local dans le navigateur)',
      pick_file: 'Choisir un fichier',
      spool_color: 'Couleur de bobine Spoolman',
      custom_color: 'Couleur personnalisée',
      no_spool: 'Aucune bobine (personnalisée)',
      infill_lbl: 'Remplissage estimé',
      wireframe: 'Filaire',
      grid: 'Plateau',
      autorotate: 'Rotation',
      reset_cam: 'Réinitialiser',
      dims: 'Dimensions',
      volume: 'Volume (plein)',
      est_weight: 'Poids estimé',
      est_cost: 'Coût estimé',
      est_time: 'Temps estimé',
      slicer_time: 'Temps (Slicer)',
      layer_height: 'Hauteur de couche',
      ed_layer: 'Hauteur de couche (mm)',
      triangles: 'Triangles',
      bed_fit_ok: 'Tient sur le plateau',
      bed_fit_no: 'Dépasse le plateau',
      hint: 'Glisser = rotation 360° · Molette = zoom · Maj+glisser = déplacer',
      err_parse: 'Impossible de lire le fichier 3D',
      loading: 'Chargement du modèle 3D...',
      ed_title: 'Titre de la carte (optionnel)',
      ed_color: 'Couleur par défaut',
      ed_infill: 'Remplissage par défaut (%)',
      ed_bed: 'Taille du plateau (mm)',
      ed_height: 'Hauteur vue 3D (px)',
      ed_grid: 'Afficher le plateau',
      ed_wire: 'Filaire par défaut',
      ed_spin: 'Rotation automatique',
      ed_stats: 'Afficher statistiques & couleurs',
      measure_btn: 'Mesurer',
      meas_dist: 'Distance (2 pts)',
      meas_diam: 'Diamètre (3 pts)',
      meas_area: 'Surface (3+ pts)',
      meas_angle: 'Angle (3 pts)',
      meas_off: 'Désactiver',
      meas_finish: 'Fermer & calculer',
      meas_name_ph: 'Nom de la mesure...',
      meas_save: 'Enregistrer',
      export_pdf: 'Plan PDF',
      meas_title: 'Mesures personnalisées',
      meas_empty: 'Choisissez une option dans "Mesurer" et cliquez le modèle.',
      meas_pick_p2: 'Cliquez le second point sur le modèle...',
      meas_pick_diam: 'Cliquez le point {n}/3 sur le cercle...',
      meas_pick_diam_smart: 'Cliquez 1× sur le bord (ou 3 pts)...',
      snap_center: 'Centre',
      snap_vertex: 'Sommet',
      snap_mid: 'Milieu',
      meas_pick_area: 'Cliquez les sommets ({n} choisis, min 3)...',
      meas_pick_angle: 'Cliquez le point {n}/3 (sommet en 2)...',
      pdf_front: 'VUE DE FACE',
      pdf_side: 'VUE DE DROITE',
      pdf_top: 'VUE DE DESSUS',
      pdf_iso: 'ISOMÉTRIQUE 3D',
      pdf_unit: 'Unité : mm',
      pdf_custom_meas: 'MESURES PERSONNALISÉES',
      recent_title: 'Modèles récents',
      recent_empty: 'Aucun fichier chargé.',
      spool_search_ph: 'Rechercher bobine (ex. white, #28, PLA)...',
    },
    es: {
      title: 'Visor de Modelos 3D',
      subtitle: 'Inspecciona archivos .STL o .3MF localmente en 3D · órbita 360°, zoom y colores',
      drop_title: 'Arrastra un archivo .STL o .3MF aquí',
      drop_sub: 'o haz clic para elegir (100% local en tu navegador)',
      pick_file: 'Elegir archivo',
      spool_color: 'Color de bobina Spoolman',
      custom_color: 'Color personalizado',
      no_spool: 'Sin bobina (color propio)',
      infill_lbl: 'Relleno estimado',
      wireframe: 'Malla',
      grid: 'Cama',
      autorotate: 'Girar',
      reset_cam: 'Restablecer',
      dims: 'Dimensiones',
      volume: 'Volumen (sólido)',
      est_weight: 'Peso est.',
      est_cost: 'Coste est.',
      est_time: 'Tiempo est.',
      slicer_time: 'Tiempo (Slicer)',
      layer_height: 'Altura de capa',
      ed_layer: 'Altura de capa predeterminada (mm)',
      triangles: 'Triángulos',
      bed_fit_ok: 'Cabe en la cama',
      bed_fit_no: 'Excede la cama',
      hint: 'Arrastrar = girar 360° · Rueda = zoom · Shift+arrastrar = mover',
      err_parse: 'No se pudo leer el archivo 3D',
      loading: 'Cargando modelo 3D...',
      ed_title: 'Título de la tarjeta (opcional)',
      ed_color: 'Color predeterminado',
      ed_infill: 'Relleno predeterminado (%)',
      ed_bed: 'Tamaño de cama (mm)',
      ed_height: 'Altura del visor 3D (px)',
      ed_grid: 'Mostrar cuadrícula de cama',
      ed_wire: 'Malla por defecto',
      ed_spin: 'Giro automático por defecto',
      ed_stats: 'Mostrar panel de estadísticas y color',
      measure_btn: 'Medir',
      meas_dist: 'Distancia (2 pts)',
      meas_diam: 'Diámetro (3 pts)',
      meas_area: 'Área (3+ pts)',
      meas_angle: 'Ángulo (3 pts)',
      meas_off: 'Desactivar',
      meas_finish: 'Cerrar y calcular',
      meas_name_ph: 'Nombre de medición...',
      meas_save: 'Guardar',
      export_pdf: 'Plano PDF',
      meas_title: 'Mediciones personalizadas',
      meas_empty: 'Elige una opción en "Medir" y haz clic en el modelo.',
      meas_pick_p2: 'Haz clic en el segundo punto...',
      meas_pick_diam: 'Haz clic en el punto {n}/3 del círculo...',
      meas_pick_diam_smart: 'Haz clic 1× en el borde (o 3 pts)...',
      snap_center: 'Centro',
      snap_vertex: 'Vértice',
      snap_mid: 'Punto medio',
      meas_pick_area: 'Haz clic en vértices ({n} elegidos, mín 3)...',
      meas_pick_angle: 'Haz clic en el punto {n}/3 (vértice en 2)...',
      pdf_front: 'VISTA FRONTAL',
      pdf_side: 'VISTA DERECHA',
      pdf_top: 'VISTA SUPERIOR',
      pdf_iso: 'ISOMÉTRICA 3D',
      pdf_unit: 'Unidad: mm',
      pdf_custom_meas: 'MEDICIONES PERSONALIZADAS',
      recent_title: 'Modelos recientes',
      recent_empty: 'Aún no hay archivos cargados.',
      spool_search_ph: 'Buscar bobina (ej. white, #28, PLA)...',
    },
    it: {
      title: 'Visualizzatore Modelli 3D',
      subtitle: 'Esplora file .STL o .3MF localmente in 3D · orbita 360°, zoom e colori',
      drop_title: 'Trascina qui un file .STL o .3MF',
      drop_sub: 'o clicca per scegliere (100% locale nel browser)',
      pick_file: 'Scegli file',
      spool_color: 'Colore bobina Spoolman',
      custom_color: 'Colore personalizzato',
      no_spool: 'Nessuna bobina (colore proprio)',
      infill_lbl: 'Riempimento stimato',
      wireframe: 'Wireframe',
      grid: 'Piatto',
      autorotate: 'Ruota',
      reset_cam: 'Ripristina',
      dims: 'Dimensioni',
      volume: 'Volume (solido)',
      est_weight: 'Peso stim.',
      est_cost: 'Costo stim.',
      est_time: 'Tempo stim.',
      slicer_time: 'Tempo (Slicer)',
      layer_height: 'Altezza layer',
      ed_layer: 'Altezza layer predefinita (mm)',
      triangles: 'Triangoli',
      bed_fit_ok: 'Entra nel piatto',
      bed_fit_no: 'Supera il piatto',
      hint: 'Trascina = orbita 360° · Rotella = zoom · Shift+trascina = sposta',
      err_parse: 'Impossibile leggere il file 3D',
      loading: 'Caricamento modello 3D...',
      ed_title: 'Titolo scheda (opzionale)',
      ed_color: 'Colore predefinito',
      ed_infill: 'Riempimento predefinito (%)',
      ed_bed: 'Dimensione piatto (mm)',
      ed_height: 'Altezza vista 3D (px)',
      ed_grid: 'Mostra griglia piatto',
      ed_wire: 'Wireframe predefinito',
      ed_spin: 'Rotazione automatica',
      ed_stats: 'Mostra pannello statistiche e colore',
      measure_btn: 'Misura',
      meas_dist: 'Distanza (2 pt)',
      meas_diam: 'Diametro (3 pt)',
      meas_area: 'Area (3+ pt)',
      meas_angle: 'Angolo (3 pt)',
      meas_off: 'Disattiva',
      meas_finish: 'Chiudi e calcola',
      meas_name_ph: 'Nome misura...',
      meas_save: 'Salva',
      export_pdf: 'Disegno PDF',
      meas_title: 'Misure personalizzate',
      meas_empty: 'Scegli un’opzione in "Misura" e clicca sul modello.',
      meas_pick_p2: 'Clicca il secondo punto sul modello...',
      meas_pick_diam: 'Clicca il punto {n}/3 sul cerchio...',
      meas_pick_diam_smart: 'Clicca 1× sul bordo (o 3 pt)...',
      snap_center: 'Centro',
      snap_vertex: 'Vertice',
      snap_mid: 'Punto medio',
      meas_pick_area: 'Clicca i vertici ({n} scelti, min 3)...',
      meas_pick_angle: 'Clicca il punto {n}/3 (vertice al 2)...',
      pdf_front: 'VISTA FRONTALE',
      pdf_side: 'VISTA DESTRA',
      pdf_top: 'VISTA DALL’ALTO',
      pdf_iso: 'ISOMETRICA 3D',
      pdf_unit: 'Unità: mm',
      pdf_custom_meas: 'MISURE PERSONALIZZATE',
      recent_title: 'Modelli recenti',
      recent_empty: 'Nessun file caricato.',
      spool_search_ph: 'Cerca bobina (es. white, #28, PLA)...',
    },
    pl: {
      title: 'Przeglądarka Modeli 3D',
      subtitle: 'Oglądaj pliki .STL lub .3MF lokalnie w 3D · obrót 360°, zoom i kolory',
      drop_title: 'Upuść plik .STL lub .3MF tutaj',
      drop_sub: 'lub kliknij, aby wybrać (100% lokalnie w przeglądarce)',
      pick_file: 'Wybierz plik',
      spool_color: 'Kolor szpuli Spoolman',
      custom_color: 'Własny kolor',
      no_spool: 'Brak szpuli (własny kolor)',
      infill_lbl: 'Szacowane wypełnienie',
      wireframe: 'Siatka',
      grid: 'Stół',
      autorotate: 'Obrót',
      reset_cam: 'Resetuj',
      dims: 'Wymiary',
      volume: 'Objętość (pełna)',
      est_weight: 'Szac. waga',
      est_cost: 'Szac. koszt',
      est_time: 'Szac. czas',
      slicer_time: 'Czas (Slicer)',
      layer_height: 'Wysokość warstwy',
      ed_layer: 'Domyślna wysokość warstwy (mm)',
      triangles: 'Trójkąty',
      bed_fit_ok: 'Mieści się na stole',
      bed_fit_no: 'Za duży na stół',
      hint: 'Przeciągnij = obrót 360° · Kółko = zoom · Shift+przeciągnij = przesuń',
      err_parse: 'Nie można odczytać pliku 3D',
      loading: 'Ładowanie modelu 3D...',
      ed_title: 'Tytuł karty (opcjonalnie)',
      ed_color: 'Domyślny kolor',
      ed_infill: 'Domyślne wypełnienie (%)',
      ed_bed: 'Rozmiar stołu (mm)',
      ed_height: 'Wysokość widoku 3D (px)',
      ed_grid: 'Pokaż siatkę stołu',
      ed_wire: 'Domyślnie siatka',
      ed_spin: 'Automatyczny obrót',
      ed_stats: 'Pokaż panel statystyk i kolorów',
      measure_btn: 'Zmierz',
      meas_dist: 'Odległość (2 pkt)',
      meas_diam: 'Średnica (3 pkt)',
      meas_area: 'Powierzchnia (3+ pkt)',
      meas_angle: 'Kąt (3 pkt)',
      meas_off: 'Wyłącz',
      meas_finish: 'Zamknij i oblicz',
      meas_name_ph: 'Nazwa pomiaru...',
      meas_save: 'Zapisz',
      export_pdf: 'Rysunek PDF',
      meas_title: 'Własne pomiary',
      meas_empty: 'Wybierz opcję w "Zmierz" i kliknij na model.',
      meas_pick_p2: 'Kliknij drugi punkt na modelu...',
      meas_pick_diam: 'Kliknij punkt {n}/3 na okręgu...',
      meas_pick_diam_smart: 'Kliknij 1× na krawędź (lub 3 pkt)...',
      snap_center: 'Środek',
      snap_vertex: 'Wierzchołek',
      snap_mid: 'Środek krawędzi',
      meas_pick_area: 'Kliknij wierzchołki ({n} wybrano, min 3)...',
      meas_pick_angle: 'Kliknij punkt {n}/3 (wierzchołek w 2)...',
      pdf_front: 'WIDOK Z PRZODU',
      pdf_side: 'WIDOK Z PRAWEJ',
      pdf_top: 'WIDOK Z GÓRY',
      pdf_iso: 'IZOMETRIA 3D',
      pdf_unit: 'Jednostka: mm',
      pdf_custom_meas: 'WŁASNE POMIARY',
      recent_title: 'Ostatnie modele',
      recent_empty: 'Nie wczytano jeszcze żadnych plików.',
      spool_search_ph: 'Szukaj szpuli (np. white, #28, PLA)...',
    },
    pt: {
      title: 'Visualizador 3D',
      subtitle: 'Inspecione arquivos .STL ou .3MF localmente em 3D · órbita 360°, zoom e cores',
      drop_title: 'Solte um arquivo .STL ou .3MF aqui',
      drop_sub: 'ou clique para escolher (100% local no navegador)',
      pick_file: 'Escolher arquivo',
      spool_color: 'Cor da bobina Spoolman',
      custom_color: 'Cor personalizada',
      no_spool: 'Sem bobina (cor própria)',
      infill_lbl: 'Preenchimento est.',
      wireframe: 'Malha',
      grid: 'Mesa',
      autorotate: 'Girar',
      reset_cam: 'Redefinir',
      dims: 'Dimensões',
      volume: 'Volume (sólido)',
      est_weight: 'Peso est.',
      est_cost: 'Custo est.',
      est_time: 'Tempo est.',
      slicer_time: 'Tempo (Slicer)',
      layer_height: 'Altura da camada',
      ed_layer: 'Altura padrão da camada (mm)',
      triangles: 'Triângulos',
      bed_fit_ok: 'Cabe na mesa',
      bed_fit_no: 'Excede a mesa',
      hint: 'Arrastar = girar 360° · Roda = zoom · Shift+arrastar = mover',
      err_parse: 'Não foi possível ler o arquivo 3D',
      loading: 'Carregando modelo 3D...',
      ed_title: 'Título do cartão (opcional)',
      ed_color: 'Cor padrão',
      ed_infill: 'Preenchimento padrão (%)',
      ed_bed: 'Tamanho da mesa (mm)',
      ed_height: 'Altura da vista 3D (px)',
      ed_grid: 'Mostrar grade da mesa',
      ed_wire: 'Malha por padrão',
      ed_spin: 'Giro automático',
      ed_stats: 'Mostrar painel de estatísticas e cor',
      measure_btn: 'Medir',
      meas_dist: 'Distância (2 pts)',
      meas_diam: 'Diâmetro (3 pts)',
      meas_area: 'Área (3+ pts)',
      meas_angle: 'Ângulo (3 pts)',
      meas_off: 'Desativar',
      meas_finish: 'Fechar e calcular',
      meas_name_ph: 'Nome da medição...',
      meas_save: 'Salvar',
      export_pdf: 'Desenho PDF',
      meas_title: 'Medições personalizadas',
      meas_empty: 'Escolha uma opção em "Medir" e clique no modelo.',
      meas_pick_p2: 'Clique no segundo ponto...',
      meas_pick_diam: 'Clique no ponto {n}/3 do círculo...',
      meas_pick_diam_smart: 'Clique 1× na borda (ou 3 pts)...',
      snap_center: 'Centro',
      snap_vertex: 'Vértice',
      snap_mid: 'Ponto médio',
      meas_pick_area: 'Clique nos vértices ({n} escolhidos, mín 3)...',
      meas_pick_angle: 'Clique no ponto {n}/3 (vértice no 2)...',
      pdf_front: 'VISTA FRONTAL',
      pdf_side: 'VISTA DIREITA',
      pdf_top: 'VISTA SUPERIOR',
      pdf_iso: 'ISOMÉTRICA 3D',
      pdf_unit: 'Unidade: mm',
      pdf_custom_meas: 'MEDIÇÕES PERSONALIZADAS',
      recent_title: 'Modelos recentes',
      recent_empty: 'Nenhum arquivo carregado.',
      spool_search_ph: 'Buscar bobina (ex. white, #28, PLA)...',
    },
    cs: {
      title: '3D Prohlížeč Modelů',
      subtitle: 'Prohlížejte soubory .STL nebo .3MF lokálně ve 3D · 360° otáčení, zoom a barvy',
      drop_title: 'Přetáhněte soubor .STL nebo .3MF sem',
      drop_sub: 'nebo klikněte pro výběr (100% lokálně v prohlížeči)',
      pick_file: 'Vybrat soubor',
      spool_color: 'Barva cívky Spoolman',
      custom_color: 'Vlastní barva',
      no_spool: 'Bez cívky (vlastní barva)',
      infill_lbl: 'Odhad výplně',
      wireframe: 'Drátěný model',
      grid: 'Podložka',
      autorotate: 'Otáčet',
      reset_cam: 'Reset kamery',
      dims: 'Rozměry',
      volume: 'Objem (plný)',
      est_weight: 'Odhad hmotnosti',
      est_cost: 'Odhad ceny',
      est_time: 'Odhad času',
      slicer_time: 'Čas (Slicer)',
      layer_height: 'Výška vrstvy',
      ed_layer: 'Výchozí výška vrstvy (mm)',
      triangles: 'Trojúhelníky',
      bed_fit_ok: 'Vejde se na podložku',
      bed_fit_no: 'Přesahuje podložku',
      hint: 'Tažení = 360° · Kolečko = zoom · Shift+tažení = posun',
      err_parse: 'Nepodařilo se načíst 3D soubor',
      loading: 'Načítání 3D modelu...',
      ed_title: 'Název karty (volitelné)',
      ed_color: 'Výchozí barva',
      ed_infill: 'Výchozí výplň (%)',
      ed_bed: 'Velikost podložky (mm)',
      ed_height: 'Výška 3D okna (px)',
      ed_grid: 'Zobrazit mřížku podložky',
      ed_wire: 'Výchozí drátěný model',
      ed_spin: 'Automatické otáčení',
      ed_stats: 'Zobrazit panel statistik a barev',
      measure_btn: 'Měřit',
      meas_dist: 'Vzdálenost (2 b.)',
      meas_diam: 'Průměr (3 b.)',
      meas_area: 'Plocha (3+ b.)',
      meas_angle: 'Úhel (3 b.)',
      meas_off: 'Vypnout',
      meas_finish: 'Uzavřít a spočítat',
      meas_name_ph: 'Název měření...',
      meas_save: 'Uložit',
      export_pdf: 'Výkres PDF',
      meas_title: 'Vlastní měření',
      meas_empty: 'Vyberte možnost v "Měřit" a klikněte na model.',
      meas_pick_p2: 'Klikněte na druhý bod...',
      meas_pick_diam: 'Klikněte na bod {n}/3 na kružnici...',
      meas_pick_diam_smart: 'Klikněte 1× na hranu (nebo 3 b.)...',
      snap_center: 'Střed',
      snap_vertex: 'Vrchol',
      snap_mid: 'Střed hrany',
      meas_pick_area: 'Klikněte na vrcholy ({n} vybráno, min 3)...',
      meas_pick_angle: 'Klikněte na bod {n}/3 (vrchol u 2)...',
      pdf_front: 'PŘEDNÍ POHLED',
      pdf_side: 'PRAVÝ POHLED',
      pdf_top: 'HORNÍ POHLED',
      pdf_iso: 'IZOMETRICKÝ 3D',
      pdf_unit: 'Jednotka: mm',
      pdf_custom_meas: 'VLASTNÍ MĚŘENÍ',
      recent_title: 'Nedávné modely',
      recent_empty: 'Zatím nebyly načteny žádné soubory.',
      spool_search_ph: 'Hledat cívku (např. white, #28, PLA)...',
    },
    zh: {
      title: '3D 模型查看器',
      subtitle: '在本地 3D 查看 .STL 或 .3MF 文件 · 360° 旋转、缩放与耗材配色',
      drop_title: '将 .STL 或 .3MF 文件拖放到此处',
      drop_sub: '或点击选择文件（100% 本地浏览器处理）',
      pick_file: '选择文件',
      spool_color: 'Spoolman 料盘颜色',
      custom_color: '自定义颜色',
      no_spool: '无料盘（自定义颜色）',
      infill_lbl: '预估填充率',
      wireframe: '线框',
      grid: '热床网格',
      autorotate: '旋转',
      reset_cam: '重置视角',
      dims: '尺寸',
      volume: '体积（实体）',
      est_weight: '预估重量',
      est_cost: '预估成本',
      est_time: '预估打印时间',
      slicer_time: '打印时间（切片）',
      layer_height: '层高',
      ed_layer: '默认层高 (mm)',
      triangles: '三角面数',
      bed_fit_ok: '适合热床尺寸',
      bed_fit_no: '超出热床尺寸',
      hint: '拖拽 = 360° 旋转 · 滚轮 = 缩放 · Shift+拖拽 = 平移',
      err_parse: '无法解析 3D 文件',
      loading: '正在加载 3D 模型...',
      ed_title: '卡片标题（可选）',
      ed_color: '默认颜色',
      ed_infill: '默认填充率 (%)',
      ed_bed: '热床尺寸 (mm)',
      ed_height: '3D 视口高度 (px)',
      ed_grid: '显示热床网格',
      ed_wire: '默认显示线框',
      ed_spin: '默认自动旋转',
      ed_stats: '显示统计与颜色面板',
      measure_btn: '测量',
      meas_dist: '距离 (2点)',
      meas_diam: '直径 (3点)',
      meas_area: '面积 (3+点)',
      meas_angle: '角度 (3点)',
      meas_off: '关闭',
      meas_finish: '闭合计算',
      meas_name_ph: '测量名称...',
      meas_save: '保存',
      export_pdf: '工程图 PDF',
      meas_title: '自定义测量',
      meas_empty: '在“测量”中选择模式并点击模型。',
      meas_pick_p2: '请在模型上点击第二个点...',
      meas_pick_diam: '请在圆周上点击第 {n}/3 点...',
      meas_pick_diam_smart: '点击圆边 1 次（或选 3 点）...',
      snap_center: '圆心',
      snap_vertex: '顶点',
      snap_mid: '中点',
      meas_pick_area: '点击顶点（已选 {n} 个，至少 3 个）...',
      meas_pick_angle: '点击第 {n}/3 点（第 2 点为顶点）...',
      pdf_front: '前视图',
      pdf_side: '右视图',
      pdf_top: '俯视图',
      pdf_iso: '等轴测 3D',
      pdf_unit: '单位: mm',
      pdf_custom_meas: '自定义测量',
      recent_title: '最近模型',
      recent_empty: '尚未加载任何文件。',
      spool_search_ph: '搜索料盘（如 white, #28, PLA）...',
    },
    sv: {
      title: '3D-modellvisare',
      subtitle: 'Granska .STL- eller .3MF-filer lokalt i 3D · 360° rotation, zoom & spolfärger',
      drop_title: 'Släpp en .STL- eller .3MF-fil här',
      drop_sub: 'eller klicka för att välja (100% lokalt i webbläsaren)',
      pick_file: 'Välj fil',
      spool_color: 'Spoolman-spolfärg',
      custom_color: 'Egen färg',
      no_spool: 'Ingen spole (egen färg)',
      infill_lbl: 'Uppskattad fyllning',
      wireframe: 'Trådram',
      grid: 'Byggplatta',
      autorotate: 'Rotera',
      reset_cam: 'Återställ kamera',
      dims: 'Mått',
      volume: 'Volym (solid)',
      est_weight: 'Ber. vikt',
      est_cost: 'Ber. kostnad',
      est_time: 'Ber. utskriftstid',
      slicer_time: 'Utskriftstid (Slicer)',
      layer_height: 'Lagerhöjd',
      ed_layer: 'Standard lagerhöjd (mm)',
      triangles: 'Trianglar',
      bed_fit_ok: 'Får plats på plattan',
      bed_fit_no: 'För stor för plattan',
      hint: 'Dra = 360° · Skroll = zoom · Shift+dra = panorera',
      err_parse: 'Kunde inte läsa 3D-filen',
      loading: 'Läser in 3D-modell...',
      ed_title: 'Korttitel (valfri)',
      ed_color: 'Standardfärg',
      ed_infill: 'Standard fyllning (%)',
      ed_bed: 'Byggplattans storlek (mm)',
      ed_height: '3D-vyns höjd (px)',
      ed_grid: 'Visa byggplattans rutnät',
      ed_wire: 'Trådram som standard',
      ed_spin: 'Automatisk rotation',
      ed_stats: 'Visa statistik- & färgpanel',
      measure_btn: 'Mät',
      meas_dist: 'Avstånd (2 pkt)',
      meas_diam: 'Diameter (3 pkt)',
      meas_area: 'Area (3+ pkt)',
      meas_angle: 'Vinkel (3 pkt)',
      meas_off: 'Av',
      meas_finish: 'Stäng & beräkna',
      meas_name_ph: 'Mätnamn...',
      meas_save: 'Spara',
      export_pdf: 'Ritning PDF',
      meas_title: 'Egna mätningar',
      meas_empty: 'Välj ett alternativ under "Mät" och klicka på modellen.',
      meas_pick_p2: 'Klicka på andra punkten...',
      meas_pick_diam: 'Klicka punkt {n}/3 på cirkeln...',
      meas_pick_diam_smart: 'Klicka 1× på cirkelkant (eller 3 pkt)...',
      snap_center: 'Centrum',
      snap_vertex: 'Hörn',
      snap_mid: 'Mittpunkt',
      meas_pick_area: 'Klicka på hörn ({n} valda, min 3)...',
      meas_pick_angle: 'Klicka punkt {n}/3 (hörn vid 2)...',
      pdf_front: 'FRAMVY',
      pdf_side: 'HÖGERVY',
      pdf_top: 'OVANVY',
      pdf_iso: 'ISOMETRISK 3D',
      pdf_unit: 'Enhet: mm',
      pdf_custom_meas: 'EGNA MÄTNINGAR',
      recent_title: 'Senaste modeller',
      recent_empty: 'Inga filer inlästa ännu.',
      spool_search_ph: 'Sök spole (t.ex. white, #28, PLA)...',
    },
    tr: {
      title: '3D Model Görüntüleyici',
      subtitle: '.STL veya .3MF dosyalarını yerel olarak 3D inceleyin · 360° döndürme, yakınlaştırma ve makara renkleri',
      drop_title: 'Buraya bir .STL veya .3MF dosyası bırakın',
      drop_sub: 'veya seçmek için tıklayın (tarayıcıda %100 yerel)',
      pick_file: 'Dosya seç',
      spool_color: 'Spoolman makara rengi',
      custom_color: 'Özel renk',
      no_spool: 'Makara yok (özel renk)',
      infill_lbl: 'Tahmini doluluk',
      wireframe: 'Tel kafes',
      grid: 'Baskı tablası',
      autorotate: 'Döndür',
      reset_cam: 'Kamerayı sıfırla',
      dims: 'Boyutlar',
      volume: 'Hacim (katı)',
      est_weight: 'Tah. ağırlık',
      est_cost: 'Tah. maliyet',
      est_time: 'Tah. baskı süresi',
      slicer_time: 'Baskı süresi (Slicer)',
      layer_height: 'Katman yüksekliği',
      ed_layer: 'Varsayılan katman yüksekliği (mm)',
      triangles: 'Üçgenler',
      bed_fit_ok: 'Tablaya sığıyor',
      bed_fit_no: 'Tabladan büyük',
      hint: 'Sürükle = 360° · Tekerlek = yakınlaştır · Shift+sürükle = kaydır',
      err_parse: '3D dosya okunamadı',
      loading: '3D model yükleniyor...',
      ed_title: 'Kart başlığı (isteğe bağlı)',
      ed_color: 'Varsayılan renk',
      ed_infill: 'Varsayılan doluluk (%)',
      ed_bed: 'Tabla boyutu (mm)',
      ed_height: '3D görünüm yüksekliği (px)',
      ed_grid: 'Tabla ızgarasını göster',
      ed_wire: 'Varsayılan tel kafes',
      ed_spin: 'Varsayılan otomatik döndürme',
      ed_stats: 'İstatistik ve renk panelini göster',
      measure_btn: 'Ölç',
      meas_dist: 'Mesafe (2 nokta)',
      meas_diam: 'Çap (3 nokta)',
      meas_area: 'Alan (3+ nokta)',
      meas_angle: 'Açı (3 nokta)',
      meas_off: 'Kapalı',
      meas_finish: 'Kapat ve hesapla',
      meas_name_ph: 'Ölçüm adı...',
      meas_save: 'Kaydet',
      export_pdf: 'Teknik Çizim PDF',
      meas_title: 'Özel ölçümler',
      meas_empty: '"Ölç" menüsünden bir mod seçin ve modele tıklayın.',
      meas_pick_p2: 'Model üzerinde ikinci noktaya tıklayın...',
      meas_pick_diam: 'Çember üzerinde {n}/3 noktasına tıklayın...',
      meas_pick_diam_smart: 'Çember kenarına 1× tıklayın (veya 3 nokta)...',
      snap_center: 'Merkez',
      snap_vertex: 'Köşe',
      snap_mid: 'Orta nokta',
      meas_pick_area: 'Köşelere tıklayın ({n} seçildi, en az 3)...',
      meas_pick_angle: '{n}/3 noktasına tıklayın (2. nokta köşe)...',
      pdf_front: 'ÖN GÖRÜNÜM',
      pdf_side: 'SAĞ GÖRÜNÜM',
      pdf_top: 'ÜST GÖRÜNÜM',
      pdf_iso: 'İZOMETRİK 3D',
      pdf_unit: 'Birim: mm',
      pdf_custom_meas: 'ÖZEL ÖLÇÜMLER',
      recent_title: 'Son modeller',
      recent_empty: 'Henüz dosya yüklenmedi.',
      spool_search_ph: 'Makara ara (örn. white, #28, PLA)...',
    },
  };

  const normalizeHex = (raw) => {
    if (!raw || typeof raw !== 'string') return '#0D7377';
    const c = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(c)) return `#${c.toUpperCase()}`;
    if (/^[0-9a-fA-F]{8}$/.test(c)) return `#${c.slice(0, 6).toUpperCase()}`;
    return '#0D7377';
  };

  const hexToRgb01 = (hex) => {
    const h = normalizeHex(hex);
    return [
      parseInt(h.slice(1, 3), 16) / 255,
      parseInt(h.slice(3, 5), 16) / 255,
      parseInt(h.slice(5, 7), 16) / 255,
    ];
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // --- Geometry helpers ---
  const finalizeGeometry = (positions) => {
    const triCount = Math.floor(positions.length / 9);
    if (triCount === 0) throw new Error('Empty mesh');

    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    let signedVol = 0;

    for (let i = 0; i < triCount * 9; i += 9) {
      const ax = positions[i], ay = positions[i + 1], az = positions[i + 2];
      const bx = positions[i + 3], by = positions[i + 4], bz = positions[i + 5];
      const cx = positions[i + 6], cy = positions[i + 7], cz = positions[i + 8];

      if (ax < minX) minX = ax; if (ax > maxX) maxX = ax;
      if (ay < minY) minY = ay; if (ay > maxY) maxY = ay;
      if (az < minZ) minZ = az; if (az > maxZ) maxZ = az;

      if (bx < minX) minX = bx; if (bx > maxX) maxX = bx;
      if (by < minY) minY = by; if (by > maxY) maxY = by;
      if (bz < minZ) minZ = bz; if (bz > maxZ) maxZ = bz;

      if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
      if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
      if (cz < minZ) minZ = cz; if (cz > maxZ) maxZ = cz;

      // Signed tetrahedron volume
      signedVol +=
        (ax * (by * cz - bz * cy) -
          ay * (bx * cz - bz * cx) +
          az * (bx * cy - by * cx)) /
        6.0;
    }

    const sizeX = maxX - minX;
    const sizeY = maxY - minY;
    const sizeZ = maxZ - minZ;
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = minZ; // rest on build plate Z = 0

    // Center X/Y, sit Z=0 on bed, and compute per-face normals
    const centered = new Float32Array(triCount * 9);
    const normals = new Float32Array(triCount * 9);
    for (let i = 0; i < triCount * 9; i += 9) {
      const ax = positions[i] - cx, ay = positions[i + 1] - cy, az = positions[i + 2] - cz;
      const bx = positions[i + 3] - cx, by = positions[i + 4] - cy, bz = positions[i + 5] - cz;
      const cpx = positions[i + 6] - cx, cpy = positions[i + 7] - cy, cpz = positions[i + 8] - cz;

      centered[i] = ax; centered[i + 1] = ay; centered[i + 2] = az;
      centered[i + 3] = bx; centered[i + 4] = by; centered[i + 5] = bz;
      centered[i + 6] = cpx; centered[i + 7] = cpy; centered[i + 8] = cpz;

      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const vx = cpx - ax, vy = cpy - ay, vz = cpz - az;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;

      normals[i] = nx; normals[i + 1] = ny; normals[i + 2] = nz;
      normals[i + 3] = nx; normals[i + 4] = ny; normals[i + 5] = nz;
      normals[i + 6] = nx; normals[i + 7] = ny; normals[i + 8] = nz;
    }

    return {
      positions: centered,
      normals,
      triCount,
      sizeX,
      sizeY,
      sizeZ,
      volumeCm3: Math.abs(signedVol) / 1000.0,
    };
  };

  const parseSTL = (buffer) => {
    const view = new DataView(buffer);
    const len = buffer.byteLength;
    if (len >= 84) {
      const triCount = view.getUint32(80, true);
      if (84 + triCount * 50 === len || (triCount > 0 && 84 + triCount * 50 <= len && !new TextDecoder().decode(buffer.slice(0, 80)).trimStart().startsWith('solid'))) {
        const pos = new Float32Array(triCount * 9);
        let off = 84;
        for (let i = 0; i < triCount; i++) {
          const p = i * 9;
          pos[p] = view.getFloat32(off + 12, true);
          pos[p + 1] = view.getFloat32(off + 16, true);
          pos[p + 2] = view.getFloat32(off + 20, true);
          pos[p + 3] = view.getFloat32(off + 24, true);
          pos[p + 4] = view.getFloat32(off + 28, true);
          pos[p + 5] = view.getFloat32(off + 32, true);
          pos[p + 6] = view.getFloat32(off + 36, true);
          pos[p + 7] = view.getFloat32(off + 40, true);
          pos[p + 8] = view.getFloat32(off + 44, true);
          off += 50;
        }
        return finalizeGeometry(pos);
      }
    }
    // ASCII STL fallback
    const text = new TextDecoder().decode(buffer);
    const verts = [];
    const re = /vertex\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      verts.push(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
    }
    return finalizeGeometry(new Float32Array(verts));
  };

  const unzipEntries = async (buffer) => {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    // Find End of Central Directory (0x06054b50)
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) throw new Error('Invalid 3MF/ZIP');
    const cdSize = view.getUint32(eocd + 12, true);
    const cdOffset = view.getUint32(eocd + 16, true);
    const out = {};
    let off = cdOffset;
    const dec = new TextDecoder();
    while (off < cdOffset + cdSize) {
      if (view.getUint32(off, true) !== 0x02014b50) break;
      const compMethod = view.getUint16(off + 10, true);
      const compSize = view.getUint32(off + 20, true);
      const fnLen = view.getUint16(off + 28, true);
      const exLen = view.getUint16(off + 30, true);
      const cmLen = view.getUint16(off + 32, true);
      const localHdrOff = view.getUint32(off + 42, true);
      const name = dec.decode(bytes.slice(off + 46, off + 46 + fnLen));
      off += 46 + fnLen + exLen + cmLen;

      if (!name.toLowerCase().endsWith('.model') && !name.toLowerCase().endsWith('slice_info.config')) continue;
      const lFnLen = view.getUint16(localHdrOff + 26, true);
      const lExLen = view.getUint16(localHdrOff + 28, true);
      const dataStart = localHdrOff + 30 + lFnLen + lExLen;
      const slice = bytes.slice(dataStart, dataStart + compSize);
      if (compMethod === 0) {
        out[name] = dec.decode(slice);
      } else if (compMethod === 8 && typeof DecompressionStream !== 'undefined') {
        const ds = new DecompressionStream('deflate-raw');
        const writer = ds.writable.getWriter();
        writer.write(slice);
        writer.close();
        const ab = await new Response(ds.readable).arrayBuffer();
        out[name] = dec.decode(ab);
      }
    }
    return out;
  };

  const parse3MF = async (buffer) => {
    const entries = await unzipEntries(buffer);
    const parser = new DOMParser();
    const pos = [];
    let slicerTimeSec = 0;
    let slicerWeightG = 0;
    for (const [name, content] of Object.entries(entries)) {
      const lower = name.toLowerCase();
      if (lower.endsWith('slice_info.config')) {
        const predM = content.match(/key="prediction"\s+value="(\d+(?:\.\d+)?)"/);
        if (predM) slicerTimeSec = Math.max(slicerTimeSec, Number(predM[1]) || 0);
        const wM = content.match(/key="weight"\s+value="(\d+(?:\.\d+)?)"/);
        if (wM) slicerWeightG = Math.max(slicerWeightG, Number(wM[1]) || 0);
        continue;
      }
      if (!lower.endsWith('.model')) continue;
      const doc = parser.parseFromString(content, 'application/xml');
      const objs = doc.getElementsByTagName('object');
      for (const obj of objs) {
        const verts = [];
        const vEls = obj.getElementsByTagName('vertex');
        for (const v of vEls) {
          verts.push(
            parseFloat(v.getAttribute('x') || '0'),
            parseFloat(v.getAttribute('y') || '0'),
            parseFloat(v.getAttribute('z') || '0')
          );
        }
        const tEls = obj.getElementsByTagName('triangle');
        for (const t of tEls) {
          const i1 = parseInt(t.getAttribute('v1') || '0', 10) * 3;
          const i2 = parseInt(t.getAttribute('v2') || '0', 10) * 3;
          const i3 = parseInt(t.getAttribute('v3') || '0', 10) * 3;
          if (i1 + 2 < verts.length && i2 + 2 < verts.length && i3 + 2 < verts.length) {
            pos.push(
              verts[i1], verts[i1 + 1], verts[i1 + 2],
              verts[i2], verts[i2 + 1], verts[i2 + 2],
              verts[i3], verts[i3 + 1], verts[i3 + 2]
            );
          }
        }
      }
    }
    const mesh = finalizeGeometry(new Float32Array(pos));
    mesh.slicerTimeSec = slicerTimeSec;
    mesh.slicerWeightG = slicerWeightG;
    return mesh;
  };

  // --- Minimal 4x4 Matrix helpers (column-major) ---
  const mat4Mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        o[c * 4 + r] =
          a[r] * b[c * 4] +
          a[4 + r] * b[c * 4 + 1] +
          a[8 + r] * b[c * 4 + 2] +
          a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  };

  const mat4Perspective = (fovy, aspect, near, far) => {
    const f = 1.0 / Math.tan(fovy / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  };

  const mat4Ortho = (left, right, bottom, top, near, far) => {
    const lr = 1 / (left - right);
    const bt = 1 / (bottom - top);
    const nf = 1 / (near - far);
    return new Float32Array([
      -2 * lr, 0, 0, 0,
      0, -2 * bt, 0, 0,
      0, 0, 2 * nf, 0,
      (left + right) * lr, (top + bottom) * bt, (far + near) * nf, 1,
    ]);
  };

  const projectPoint = (p, mvp, w, h) => {
    const x = p[0], y = p[1], z = p[2];
    const cx = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
    const cy = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
    const cw = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15];
    if (Math.abs(cw) < 1e-6) return null;
    const ndcX = cx / cw;
    const ndcY = cy / cw;
    return [(ndcX * 0.5 + 0.5) * w, (0.5 - ndcY * 0.5) * h];
  };

  const rayTriangleIntersect = (orig, dir, ax, ay, az, bx, by, bz, cx, cy, cz) => {
    const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
    const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
    const px = dir[1] * e2z - dir[2] * e2y;
    const py = dir[2] * e2x - dir[0] * e2z;
    const pz = dir[0] * e2y - dir[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz;
    if (Math.abs(det) < 1e-7) return null;
    const invDet = 1 / det;
    const tx = orig[0] - ax, ty = orig[1] - ay, tz = orig[2] - az;
    const u = (tx * px + ty * py + tz * pz) * invDet;
    if (u < 0 || u > 1) return null;
    const qx = ty * e1z - tz * e1y;
    const qy = tz * e1x - tx * e1z;
    const qz = tx * e1y - ty * e1x;
    const v = (dir[0] * qx + dir[1] * qy + dir[2] * qz) * invDet;
    if (v < 0 || u + v > 1) return null;
    const t = (e2x * qx + e2y * qy + e2z * qz) * invDet;
    if (t <= 0) return null;
    return [orig[0] + dir[0] * t, orig[1] + dir[1] * t, orig[2] + dir[2] * t, t];
  };

  const buildPdfFromJpeg = (jpegBytes, imgW, imgH) => {
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [];
    let pos = 0;
    const pushStr = (s) => { const b = enc.encode(s); parts.push(b); pos += b.length; };
    const pushBytes = (b) => { parts.push(b); pos += b.length; };
    const startObj = (n) => { offsets[n] = pos; pushStr(`${n} 0 obj\n`); };

    // A4 Landscape in PDF points (72 DPI): 841.89 x 595.28
    const pw = 841.89;
    const ph = 595.28;
    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    startObj(1); pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    startObj(2); pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    startObj(3); pushStr(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);
    startObj(4);
    pushStr(`<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');
    const contentStream = `q\n${pw} 0 0 ${ph} 0 0 cm\n/Im0 Do\nQ\n`;
    startObj(5);
    pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

    const xrefPos = pos;
    pushStr(`xref\n0 6\n0000000000 65535 f \n`);
    for (let i = 1; i <= 5; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);

    const total = new Uint8Array(pos);
    let cur = 0;
    for (const p of parts) { total.set(p, cur); cur += p.length; }
    return total;
  };

  const mat4LookAt = (eye, center, up) => {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1,
    ]);
  };

  const SPOOL_FIT_I18N = {
    nl: { spool_fit_ok: 'Voldoende op spoel', spool_fit_no: 'Onvoldoende op spoel' },
    en: { spool_fit_ok: 'Enough on spool', spool_fit_no: 'Not enough on spool' },
    de: { spool_fit_ok: 'Genug auf der Spule', spool_fit_no: 'Nicht genug auf Spule' },
    fr: { spool_fit_ok: 'Assez sur la bobine', spool_fit_no: 'Pas assez sur la bobine' },
    es: { spool_fit_ok: 'Suficiente en bobina', spool_fit_no: 'Insuficiente en bobina' },
    it: { spool_fit_ok: 'Sufficiente su bobina', spool_fit_no: 'Insufficiente su bobina' },
    pl: { spool_fit_ok: 'Wystarczy na szpuli', spool_fit_no: 'Za mało na szpuli' },
    pt: { spool_fit_ok: 'Suficiente na bobina', spool_fit_no: 'Insuficiente na bobina' },
    cs: { spool_fit_ok: 'Dostatek na cívce', spool_fit_no: 'Nedostatek na cívce' },
    zh: { spool_fit_ok: '料盘余量充足', spool_fit_no: '料盘余量不足' },
    sv: { spool_fit_ok: 'Tillräckligt på spole', spool_fit_no: 'Otillräckligt på spole' },
    tr: { spool_fit_ok: 'Makarada yeterli', spool_fit_no: 'Makarada yetersiz' },
  };
  for (const _k of Object.keys(SPOOL_FIT_I18N)) {
    if (VIEWER_I18N[_k]) Object.assign(VIEWER_I18N[_k], SPOOL_FIT_I18N[_k]);
  }

  class SpoolmanStlViewer extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._hass = null;
      this._built = false;
      this._mesh = null;
      this._fileName = '';
      this._color = '#0D7377';
      this._selectedSpoolId = '';
      this._infillPct = 15;
      this._wireframe = false;
      this._showGrid = true;
      this._autoRotate = false;
      this._yaw = 0.7;
      this._pitch = 0.55;
      this._dist = 180;
      this._panX = 0;
      this._panY = 0;
      this._panZ = 0;
      this._gl = null;
      this._prog = null;
      this._gridProg = null;
      this._posBuf = null;
      this._normBuf = null;
      this._gridBuf = null;
      this._gridCount = 0;
      this._rafId = 0;
      this._bedSize = 256;
      this._heightPx = 470;
      this._showStats = true;
      this._customTitle = '';
      this._layerHeight = 0.2;
      this._measureType = 'off';
      this._pendingPoints = [];
      this._measurements = [];
      this._editingMeasIdx = -1;
      this._snapGraph = null;
      this._hoverSnap = null;
      this._lastHoverMs = 0;
      this._lastMvp = null;
      this._spoolSearch = '';
    }

    static getConfigElement() {
      return document.createElement('spoolman-stl-viewer-editor');
    }

    static getStubConfig() {
      return {
        default_color: '#0D7377',
        default_infill: 15,
        default_layer_height: 0.2,
        bed_size: 256,
        height: 470,
        show_grid: true,
        wireframe: false,
        auto_rotate: false,
        show_stats: true,
      };
    }

    setConfig(config) {
      this._config = config || {};
      this._color = normalizeHex(this._config.default_color || '#0D7377');
      this._infillPct = Math.max(5, Math.min(100, Number(this._config.default_infill ?? 15)));
      this._layerHeight = Math.max(0.08, Math.min(0.28, Number(this._config.default_layer_height ?? 0.2)));
      this._bedSize = Math.max(100, Math.min(500, Number(this._config.bed_size ?? 256)));
      this._heightPx = Math.max(240, Math.min(900, Number(this._config.height ?? 470)));
      this._showGrid = this._config.show_grid !== false;
      this._wireframe = this._config.wireframe === true;
      this._autoRotate = this._config.auto_rotate === true;
      this._showStats = this._config.show_stats !== false;
      this._customTitle = String(this._config.title || '').trim();
      if (this._built) {
        this._applyConfigToDom();
      }
    }

    getCardSize() {
      return 6;
    }

    getGridOptions() {
      return {
        columns: 'full',
        min_columns: 6,
        rows: 8,
        min_rows: 5,
      };
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._built) {
        this._build();
      } else {
        this._refreshLanguage();
        this._refreshSpools();
        this._updateStats();
      }
    }

    connectedCallback() {
      if (!this._built) this._build();
      this._startLoop();
    }

    disconnectedCallback() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      this._rafId = 0;
    }

    _lang() {
      const st = this._hass?.states || {};
      const pref =
        st['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        st['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        localStorage.getItem('bambuspool_lang') ||
        'auto';
      const raw =
        pref && pref !== 'auto'
          ? pref
          : String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      return VIEWER_I18N[raw] ? raw : 'en';
    }

    _t(k) {
      return VIEWER_I18N[this._lang()]?.[k] || VIEWER_I18N.en[k] || k;
    }

    _getSpools() {
      const st = this._hass?.states || {};
      const out = [];
      for (const k of Object.keys(st)) {
        if (!/^sensor\.spoolman_spool_\d+$/.test(k)) continue;
        const a = st[k]?.attributes || {};
        if (a.archived === true) continue;
        const id = Number(a.id ?? k.replace('sensor.spoolman_spool_', ''));
        if (!Number.isFinite(id) || id <= 0) continue;
        out.push({
          id,
          name: `${a.filament_vendor_name ? `${a.filament_vendor_name} · ` : ''}${a.filament_name || `#${id}`}`,
          material: a.filament_material || 'PLA',
          hex: normalizeHex(a.filament_color_hex),
          density: Number(a.filament_density || 1.24),
          price: Number(a.filament_price ?? a.price ?? 0),
          initial: Number(a.initial_weight || 1000),
          remaining: Number(a.remaining_weight ?? st[k]?.state ?? 0),
        });
      }
      return out.sort((a, b) => a.id - b.id);
    }

    _build() {
      this._built = true;
      const sr = this.shadowRoot;
      sr.innerHTML = `
        <style>
          :host { display: block; width: 100%; container-type: inline-size; font-family: var(--ha-font-family, system-ui, -apple-system, sans-serif); }
          ha-card { padding: 14px 16px; border-radius: 18px; width: 100%; box-sizing: border-box; }
          .hdr { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
          .hdr-left { display: flex; align-items: center; gap: 10px; }
          .hdr-left ha-icon { color: #0d7377; --mdc-icon-size: 24px; }
          .title { font-size: 17px; font-weight: 800; }
          .sub { font-size: 12px; color: var(--secondary-text-color, #64748b); }
          .layout { display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 14px; align-items: stretch; height: calc(100vh - 165px); min-height: 420px; }
          .layout.no-stats { grid-template-columns: 1fr; }
          @container (max-width: 680px) { .layout { grid-template-columns: 1fr; height: auto; min-height: 0; align-items: start; } }
          .stage-wrap { position: relative; border-radius: 16px; overflow: hidden; border: 1px solid rgba(148,163,184,0.24); background: radial-gradient(circle at 50% 35%, #1e293b 0%, #0f172a 100%); height: 100%; min-height: 0; }
          @container (max-width: 680px) { .stage-wrap { height: min(${this._heightPx}px, 340px); } }
          canvas { width: 100%; height: 100%; display: block; touch-action: none; cursor: grab; }
          canvas:active { cursor: grabbing; }
          .drop-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; padding: 24px; color: #e2e8f0; background: rgba(15,23,42,0.72); backdrop-filter: blur(4px); cursor: pointer; transition: background 0.15s; }
          .drop-overlay.drag { background: rgba(13,115,119,0.45); outline: 2px dashed #2dd4bf; outline-offset: -12px; }
          .drop-overlay.hidden { display: none; }
          .drop-overlay ha-icon { --mdc-icon-size: 46px; color: #2dd4bf; }
          .drop-title { font-size: 16px; font-weight: 700; }
          .drop-sub { font-size: 12.5px; color: #94a3b8; }
          .toolbar { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; pointer-events: none; }
          .tb-group { display: flex; gap: 6px; flex-wrap: wrap; pointer-events: auto; }
          .tb-btn { appearance: none; border: 1px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.78); color: #f8fafc; height: 32px; padding: 0 11px; border-radius: 999px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; backdrop-filter: blur(6px); }
          .tb-btn.active { background: #0d7377; border-color: #14b8a6; }
          .hint-pill { font-size: 11px; color: #cbd5e1; background: rgba(15,23,42,0.72); padding: 4px 10px; border-radius: 999px; pointer-events: auto; }
          .side { display: flex; flex-direction: column; gap: 10px; height: 100%; min-height: 0; overflow-y: auto; padding-right: 2px; }
          .box { padding: 10px 12px; border-radius: 12px; background: rgba(148,163,184,0.08); border: 1px solid rgba(148,163,184,0.18); display: flex; flex-direction: column; gap: 8px; }
          .lbl { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: var(--secondary-text-color, #64748b); }
          select, input[type="range"], input[type="search"] { width: 100%; box-sizing: border-box; font: inherit; }
          select, input[type="search"] { height: 36px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.3); padding: 0 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font-size: 13px; }
          .color-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
          input[type="color"] { width: 42px; height: 32px; padding: 0; border: 1px solid rgba(148,163,184,0.35); border-radius: 8px; background: transparent; cursor: pointer; }
          .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .stat { padding: 9px 10px; border-radius: 10px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.16); }
          .stat-k { font-size: 10.5px; font-weight: 700; text-transform: uppercase; color: var(--secondary-text-color, #64748b); }
          .stat-v { font-size: 13.5px; font-weight: 700; margin-top: 2px; word-break: break-word; }
          .fit-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
          .fit-ok { background: rgba(34,197,94,0.14); color: #16a34a; }
          .fit-no { background: rgba(239,68,68,0.14); color: #ef4444; }
          .pick-btn { appearance: none; border: none; background: #0d7377; color: #fff; height: 36px; padding: 0 14px; border-radius: 10px; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
          .err-msg { color: #ef4444; font-size: 12.5px; font-weight: 600; }
          #overlay-2d { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
          .meas-wrap { position: relative; display: inline-flex; }
          .meas-menu { position: absolute; bottom: 38px; left: 0; min-width: 175px; background: rgba(15,23,42,0.94); border: 1px solid rgba(255,255,255,0.18); border-radius: 12px; padding: 5px; display: flex; flex-direction: column; gap: 3px; backdrop-filter: blur(8px); box-shadow: 0 10px 25px rgba(0,0,0,0.35); z-index: 10; }
          .meas-menu.hidden { display: none; }
          .meas-opt { appearance: none; border: none; background: transparent; color: #f8fafc; font: inherit; font-size: 12px; font-weight: 600; text-align: left; padding: 7px 10px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: space-between; }
          .meas-opt:hover { background: rgba(255,255,255,0.1); }
          .meas-opt.active { background: #0d7377; color: #fff; }
          .meas-done-btn { appearance: none; border: none; background: #f59e0b; color: #0f172a; font: inherit; font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 8px; cursor: pointer; margin-bottom: 4px; }
          .meas-list { display: flex; flex-direction: column; gap: 6px; }
          .meas-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 9px; border-radius: 8px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.2); font-size: 12px; font-weight: 600; }
          .meas-row-acts { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
          .meas-edit { appearance: none; border: none; background: rgba(13,115,119,0.12); color: #0d7377; width: 22px; height: 22px; border-radius: 6px; cursor: pointer; font-size: 12px; display: inline-flex; align-items: center; justify-content: center; }
          .meas-name-inp { flex: 1; min-width: 0; height: 26px; border-radius: 6px; border: 1px solid #0d7377; padding: 0 7px; font: inherit; font-size: 12px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); }
          .meas-save { appearance: none; border: none; background: #0d7377; color: #fff; height: 26px; padding: 0 8px; border-radius: 6px; font: inherit; font-size: 11px; font-weight: 700; cursor: pointer; flex-shrink: 0; }
          .meas-del { appearance: none; border: none; background: rgba(239,68,68,0.12); color: #ef4444; width: 22px; height: 22px; border-radius: 6px; cursor: pointer; font-weight: 700; }
          .recent-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 9px; border-radius: 8px; background: var(--card-background-color, #fff); border: 1px solid rgba(148,163,184,0.2); font-size: 12px; cursor: pointer; transition: border-color 0.15s; }
          .recent-row:hover { border-color: #0d7377; }
          .recent-row.active { border-color: #0d7377; background: rgba(13,115,119,0.08); }
          .recent-name { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; flex: 1; }
          .recent-meta { font-size: 10.5px; color: var(--secondary-text-color, #64748b); white-space: nowrap; }
        </style>
        <ha-card>
          <div class="hdr">
            <div class="hdr-left">
              <ha-icon icon="mdi:cube-scan"></ha-icon>
              <div>
                <div class="title" id="v-title"></div>
                <div class="sub" id="v-sub"></div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="pick-btn" id="btn-pdf" type="button" style="background:#334155;" disabled>
                <ha-icon icon="mdi:file-pdf-box" style="--mdc-icon-size:17px;"></ha-icon>
                <span id="lbl-pdf"></span>
              </button>
              <button class="pick-btn" id="btn-pick" type="button">
                <ha-icon icon="mdi:folder-open-outline" style="--mdc-icon-size:17px;"></ha-icon>
                <span id="lbl-pick"></span>
              </button>
            </div>
            <input id="inp-file" type="file" accept=".stl,.3mf" style="display:none;" />
          </div>
          <div class="layout">
            <div class="stage-wrap" id="stage-wrap">
              <canvas id="gl-canvas"></canvas>
              <canvas id="overlay-2d"></canvas>
              <div class="drop-overlay" id="drop-overlay">
                <ha-icon icon="mdi:cube-outline"></ha-icon>
                <div class="drop-title" id="lbl-drop-title"></div>
                <div class="drop-sub" id="lbl-drop-sub"></div>
              </div>
              <div class="toolbar">
                <div class="tb-group">
                  <button class="tb-btn" id="btn-reset" type="button"></button>
                  <button class="tb-btn" id="btn-wire" type="button"></button>
                  <button class="tb-btn active" id="btn-grid" type="button"></button>
                  <button class="tb-btn" id="btn-spin" type="button"></button>
                  <div class="meas-wrap">
                    <button class="tb-btn" id="btn-measure" type="button"></button>
                    <div class="meas-menu hidden" id="measure-menu">
                      <button class="meas-opt" data-mtype="dist" type="button"></button>
                      <button class="meas-opt" data-mtype="diam" type="button"></button>
                      <button class="meas-opt" data-mtype="area" type="button"></button>
                      <button class="meas-opt" data-mtype="angle" type="button"></button>
                      <button class="meas-opt" data-mtype="off" type="button"></button>
                    </div>
                  </div>
                </div>
                <span class="hint-pill" id="lbl-hint"></span>
              </div>
            </div>
            <div class="side">
              <div class="box">
                <div class="lbl" id="lbl-spool-col"></div>
                <input id="inp-spool-search" type="search" />
                <select id="sel-spool"></select>
                <div class="color-row">
                  <span class="lbl" id="lbl-custom-col" style="margin:0;"></span>
                  <input id="inp-color" type="color" value="${this._color}" />
                </div>
                <div>
                  <div class="color-row" style="margin-bottom:4px;">
                    <span class="lbl" id="lbl-infill"></span>
                    <span id="val-infill" style="font-size:12.5px;font-weight:700;">15%</span>
                  </div>
                  <input id="inp-infill" type="range" min="5" max="100" step="5" value="15" />
                </div>
                <div>
                  <div class="lbl" id="lbl-layer" style="margin-bottom:4px;"></div>
                  <select id="sel-layer">
                    <option value="0.08">0.08 mm (Extra Fine)</option>
                    <option value="0.12">0.12 mm (Fine)</option>
                    <option value="0.16">0.16 mm (Optimal)</option>
                    <option value="0.20" selected>0.20 mm (Standard)</option>
                    <option value="0.24">0.24 mm (Draft)</option>
                    <option value="0.28">0.28 mm (Extra Draft)</option>
                  </select>
                </div>
              </div>
              <div class="box" id="stats-box">
                <div class="stat-grid">
                  <div class="stat" style="grid-column:span 2;">
                    <div class="stat-k" id="k-dims"></div>
                    <div class="stat-v" id="v-dims">—</div>
                  </div>
                  <div class="stat" style="grid-column:span 2;">
                    <div class="stat-k" id="k-time"></div>
                    <div class="stat-v" id="v-time">—</div>
                  </div>
                  <div class="stat">
                    <div class="stat-k" id="k-vol"></div>
                    <div class="stat-v" id="v-vol">—</div>
                  </div>
                  <div class="stat">
                    <div class="stat-k" id="k-tri"></div>
                    <div class="stat-v" id="v-tri">—</div>
                  </div>
                  <div class="stat">
                    <div class="stat-k" id="k-weight"></div>
                    <div class="stat-v" id="v-weight">—</div>
                  </div>
                  <div class="stat">
                    <div class="stat-k" id="k-cost"></div>
                    <div class="stat-v" id="v-cost">—</div>
                  </div>
                </div>
                <div id="fit-badge"></div>
                <div id="spool-fit-badge" style="margin-top:6px;"></div>
                <div class="err-msg" id="err-msg"></div>
              </div>
              <div class="box" id="meas-box">
                <div class="lbl" id="lbl-meas-title"></div>
                <div class="meas-list" id="meas-list"></div>
              </div>
              <div class="box" id="recent-box">
                <div class="lbl" id="lbl-recent-title"></div>
                <div class="meas-list" id="recent-list"></div>
              </div>
            </div>
          </div>
        </ha-card>
      `;

      this._initGL();
      this._bindEvents();
      this._applyConfigToDom();
      this._refreshLanguage();
      this._refreshSpools();
      this._updateStats();
      this._renderMeasList();
      this._refreshRecentList();
    }

    _applyConfigToDom() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const layout = sr.querySelector('.layout');
      const side = sr.querySelector('.side');
      const wrap = sr.getElementById('stage-wrap');
      if (layout) layout.classList.toggle('no-stats', !this._showStats);
      if (side) side.style.display = this._showStats ? '' : 'none';
      if (wrap) wrap.style.minHeight = '';
      const colInp = sr.getElementById('inp-color');
      if (colInp) colInp.value = this._color;
      const infInp = sr.getElementById('inp-infill');
      const infVal = sr.getElementById('val-infill');
      if (infInp) infInp.value = String(this._infillPct);
      if (infVal) infVal.textContent = `${this._infillPct}%`;
      const laySel = sr.getElementById('sel-layer');
      if (laySel) laySel.value = this._layerHeight.toFixed(2);
      sr.getElementById('btn-grid')?.classList.toggle('active', this._showGrid);
      sr.getElementById('btn-wire')?.classList.toggle('active', this._wireframe);
      sr.getElementById('btn-spin')?.classList.toggle('active', this._autoRotate);
      this._rebuildGridBuffer();
      this._refreshLanguage();
      this._updateStats();
    }

    _refreshLanguage() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const set = (id, k) => {
        const el = sr.getElementById(id);
        if (el) el.textContent = this._t(k);
      };
      set('v-title', 'title');
      if (this._customTitle) {
        const tEl = sr.getElementById('v-title');
        if (tEl) tEl.textContent = this._customTitle;
      }
      set('v-sub', 'subtitle');
      set('lbl-pick', 'pick_file');
      set('lbl-pdf', 'export_pdf');
      set('lbl-drop-title', 'drop_title');
      set('lbl-drop-sub', 'drop_sub');
      set('btn-reset', 'reset_cam');
      set('btn-wire', 'wireframe');
      set('btn-grid', 'grid');
      set('btn-spin', 'autorotate');
      set('btn-measure', 'measure_btn');
      sr.querySelectorAll('.meas-opt').forEach((opt) => {
        const mt = opt.getAttribute('data-mtype');
        opt.textContent = this._t(`meas_${mt}`);
      });
      set('lbl-meas-title', 'meas_title');
      set('lbl-recent-title', 'recent_title');
      const spSearch = sr.getElementById('inp-spool-search');
      if (spSearch) spSearch.placeholder = this._t('spool_search_ph');
      set('lbl-hint', 'hint');
      set('lbl-spool-col', 'spool_color');
      set('lbl-custom-col', 'custom_color');
      set('lbl-infill', 'infill_lbl');
      set('lbl-layer', 'layer_height');
      set('k-dims', 'dims');
      set('k-time', this._mesh?.slicerTimeSec > 0 ? 'slicer_time' : 'est_time');
      set('k-vol', 'volume');
      set('k-tri', 'triangles');
      set('k-weight', 'est_weight');
      set('k-cost', 'est_cost');
    }

    _refreshSpools() {
      const sr = this.shadowRoot;
      const sel = sr?.getElementById('sel-spool');
      if (!sel) return;
      const spools = this._getSpools().filter((s) => {
        if (!this._spoolSearch) return true;
        const hay = `#${s.id} ${s.name} ${s.material}`.toLowerCase();
        return hay.includes(this._spoolSearch);
      });
      const prev = this._selectedSpoolId;
      sel.innerHTML =
        `<option value="">${escapeHtml(this._t('no_spool'))}</option>` +
        spools
          .map(
            (s) =>
              `<option value="${s.id}" data-hex="${escapeHtml(s.hex)}">#${s.id} · ${escapeHtml(s.name)} (${escapeHtml(s.material)})</option>`
          )
          .join('');
      if (prev && spools.some((s) => String(s.id) === String(prev))) {
        sel.value = String(prev);
      } else if (this._spoolSearch && spools.length === 1) {
        sel.value = String(spools[0].id);
        this._selectedSpoolId = String(spools[0].id);
        this._color = spools[0].hex;
        const ci = sr.getElementById('inp-color');
        if (ci) ci.value = spools[0].hex;
      }
    }

    _bindEvents() {
      const sr = this.shadowRoot;
      const fileInp = sr.getElementById('inp-file');
      const dropOv = sr.getElementById('drop-overlay');
      const wrap = sr.getElementById('stage-wrap');
      const canvas = sr.getElementById('gl-canvas');

      sr.getElementById('btn-pick').onclick = () => fileInp.click();
      dropOv.onclick = () => fileInp.click();
      fileInp.onchange = (e) => {
        const f = e.target.files?.[0];
        if (f) this._loadFile(f);
      };

      wrap.ondragover = (e) => {
        e.preventDefault();
        dropOv.classList.remove('hidden');
        dropOv.classList.add('drag');
      };
      wrap.ondragleave = () => {
        dropOv.classList.remove('drag');
        if (this._mesh) dropOv.classList.add('hidden');
      };
      wrap.ondrop = (e) => {
        e.preventDefault();
        dropOv.classList.remove('drag');
        const f = e.dataTransfer?.files?.[0];
        if (f) this._loadFile(f);
      };

      sr.getElementById('inp-spool-search').oninput = (e) => {
        this._spoolSearch = e.target.value.trim().toLowerCase();
        this._refreshSpools();
        this._updateStats();
      };

      sr.getElementById('sel-spool').onchange = (e) => {
        this._selectedSpoolId = e.target.value;
        const opt = e.target.selectedOptions?.[0];
        const hex = opt?.getAttribute('data-hex');
        if (hex) {
          this._color = hex;
          sr.getElementById('inp-color').value = hex;
        }
        this._updateStats();
      };

      sr.getElementById('inp-color').oninput = (e) => {
        this._color = normalizeHex(e.target.value);
      };

      sr.getElementById('inp-infill').oninput = (e) => {
        this._infillPct = Number(e.target.value || 15);
        sr.getElementById('val-infill').textContent = `${this._infillPct}%`;
        this._updateStats();
      };

      sr.getElementById('sel-layer').onchange = (e) => {
        this._layerHeight = Number(e.target.value || 0.2);
        this._updateStats();
      };

      sr.getElementById('btn-reset').onclick = () => this._fitCamera();
      sr.getElementById('btn-wire').onclick = (e) => {
        this._wireframe = !this._wireframe;
        e.currentTarget.classList.toggle('active', this._wireframe);
      };
      sr.getElementById('btn-grid').onclick = (e) => {
        this._showGrid = !this._showGrid;
        e.currentTarget.classList.toggle('active', this._showGrid);
      };
      sr.getElementById('btn-spin').onclick = (e) => {
        this._autoRotate = !this._autoRotate;
        e.currentTarget.classList.toggle('active', this._autoRotate);
      };
      const measBtn = sr.getElementById('btn-measure');
      const measMenu = sr.getElementById('measure-menu');
      const setMeasureType = (mt) => {
        this._measureType = mt;
        this._pendingPoints = [];
        this._hoverSnap = null;
        const active = mt !== 'off';
        measBtn.classList.toggle('active', active);
        measBtn.textContent = active ? `${this._t('measure_btn')}: ${this._t('meas_' + mt).split(' ')[0]}` : this._t('measure_btn');
        measMenu.querySelectorAll('.meas-opt').forEach((o) => {
          o.classList.toggle('active', o.getAttribute('data-mtype') === mt);
        });
        measMenu.classList.add('hidden');
        canvas.style.cursor = active ? 'crosshair' : 'grab';
        this._renderMeasList();
      };
      measBtn.onclick = (e) => {
        e.stopPropagation();
        measMenu.classList.toggle('hidden');
      };
      measMenu.querySelectorAll('.meas-opt').forEach((opt) => {
        opt.onclick = (e) => {
          e.stopPropagation();
          setMeasureType(opt.getAttribute('data-mtype') || 'off');
        };
      });
      sr.addEventListener('click', () => measMenu.classList.add('hidden'));
      sr.getElementById('btn-pdf').onclick = () => this._exportTechnicalDrawingPdf();

      // Pointer orbit / pan / zoom + Measure click
      let dragging = false;
      let moved = false;
      let panning = false;
      let downX = 0, downY = 0;
      let lx = 0, ly = 0;
      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        moved = false;
        panning = e.shiftKey || e.button === 2;
        downX = lx = e.clientX;
        downY = ly = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) {
          if (this._measureType !== 'off' && this._mesh && this._lastMvp) {
            const now = performance.now();
            if (now - this._lastHoverMs > 35) {
              this._lastHoverMs = now;
              this._hoverSnap = this._findSmartSnap(e);
            }
          }
          return;
        }
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) moved = true;
        lx = e.clientX;
        ly = e.clientY;
        if (panning) {
          const scale = this._dist * 0.0018;
          this._panX -= dx * scale * Math.sin(this._yaw) + dy * scale * Math.cos(this._yaw) * 0.3;
          this._panY += dx * scale * Math.cos(this._yaw);
          this._panZ += dy * scale;
        } else {
          this._yaw -= dx * 0.008;
          this._pitch = Math.max(-1.45, Math.min(1.45, this._pitch + dy * 0.008));
        }
      });
      canvas.addEventListener('pointerup', (e) => {
        dragging = false;
        if (!moved && this._measureType !== 'off' && this._mesh && e.button === 0) {
          this._handleMeasureClick(e);
        }
      });
      canvas.addEventListener('pointercancel', () => { dragging = false; });
      canvas.addEventListener('pointerleave', () => { this._hoverSnap = null; });
      canvas.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          this._dist = Math.max(20, Math.min(1200, this._dist * (e.deltaY > 0 ? 1.1 : 0.9)));
        },
        { passive: false }
      );
    }

    async _openIdb() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open('bambuspool_stl_cache', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('models')) {
            db.createObjectStore('models', { keyPath: 'name' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async _saveCachedModel(name, buffer, measurements) {
      try {
        const db = await this._openIdb();
        const tx = db.transaction('models', 'readwrite');
        const store = tx.objectStore('models');
        store.put({ name, buffer, size: buffer.byteLength, measurements: measurements || [], savedAt: Date.now() });
        await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = rej; });
        const all = await this._listCachedModels();
        if (all.length > 20) {
          const tx2 = db.transaction('models', 'readwrite');
          const st2 = tx2.objectStore('models');
          for (const old of all.slice(20)) st2.delete(old.name);
        }
        db.close();
      } catch (_e) {}
    }

    async _listCachedModels() {
      try {
        const db = await this._openIdb();
        const tx = db.transaction('models', 'readonly');
        const store = tx.objectStore('models');
        const items = await new Promise((res, rej) => {
          const r = store.getAll();
          r.onsuccess = () => res(r.result || []);
          r.onerror = () => rej(r.error);
        });
        db.close();
        return items.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
      } catch (_e) {
        return [];
      }
    }

    async _deleteCachedModel(name) {
      try {
        const db = await this._openIdb();
        const tx = db.transaction('models', 'readwrite');
        tx.objectStore('models').delete(name);
        await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = rej; });
        db.close();
      } catch (_e) {}
      this._refreshRecentList();
    }

    async _refreshRecentList() {
      const listEl = this.shadowRoot?.getElementById('recent-list');
      if (!listEl) return;
      const items = await this._listCachedModels();
      if (!items.length) {
        listEl.innerHTML = `<div style="font-size:12px;color:var(--secondary-text-color);">${escapeHtml(this._t('recent_empty'))}</div>`;
        return;
      }
      listEl.innerHTML = items
        .map((it) => {
          const sz = it.size >= 1048576 ? `${(it.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(it.size / 1024))} KB`;
          const active = it.name === this._fileName ? 'active' : '';
          return `
            <div class="recent-row ${active}" data-rec-name="${escapeHtml(it.name)}">
              <span class="recent-name" title="${escapeHtml(it.name)}">${escapeHtml(it.name)}</span>
              <span class="recent-meta">${sz}</span>
              <button class="meas-del recent-del" data-del-name="${escapeHtml(it.name)}" type="button">&times;</button>
            </div>`;
        })
        .join('');
      listEl.querySelectorAll('.recent-row').forEach((row) => {
        row.onclick = async (ev) => {
          if (ev.target.closest('.recent-del')) return;
          const nm = row.getAttribute('data-rec-name');
          const all = await this._listCachedModels();
          const hit = all.find((x) => x.name === nm);
          if (hit?.buffer) {
            await this._loadBuffer(hit.name, hit.buffer, hit.measurements || [], false);
          }
        };
      });
      listEl.querySelectorAll('.recent-del').forEach((btn) => {
        btn.onclick = (ev) => {
          ev.stopPropagation();
          this._deleteCachedModel(btn.getAttribute('data-del-name'));
        };
      });
    }

    async _loadBuffer(name, buf, savedMeasurements = [], saveToIdb = true) {
      const sr = this.shadowRoot;
      const errEl = sr.getElementById('err-msg');
      const dropOv = sr.getElementById('drop-overlay');
      errEl.textContent = '';
      try {
        const lower = name.toLowerCase();
        const mesh = lower.endsWith('.3mf') ? await parse3MF(buf) : parseSTL(buf);
        this._mesh = mesh;
        this._fileName = name;
        this._lastBuf = buf;
        this._measurements = Array.isArray(savedMeasurements) ? savedMeasurements : [];
        this._editingMeasIdx = -1;
        this._pendingPoints = [];
        this._uploadMesh(mesh);
        this._snapGraph = this._buildSnapGraph(mesh);
        this._hoverSnap = null;
        this._fitCamera();
        dropOv.classList.add('hidden');
        const pdfBtn = sr.getElementById('btn-pdf');
        if (pdfBtn) pdfBtn.disabled = false;
        this._renderMeasList();
        this._updateStats();
        if (saveToIdb) {
          await this._saveCachedModel(name, buf, this._measurements);
        }
        await this._refreshRecentList();
      } catch (err) {
        errEl.textContent = `${this._t('err_parse')}: ${err?.message || err}`;
      }
    }

    async _loadFile(file) {
      const buf = await file.arrayBuffer();
      await this._loadBuffer(file.name, buf, [], true);
    }

    _fitCamera() {
      if (!this._mesh) {
        this._yaw = 0.7;
        this._pitch = 0.55;
        this._dist = 220;
        this._panX = 0; this._panY = 0; this._panZ = 0;
        return;
      }
      const maxDim = Math.max(this._mesh.sizeX, this._mesh.sizeY, this._mesh.sizeZ, 20);
      this._dist = maxDim * 1.9;
      this._panX = 0;
      this._panY = 0;
      this._panZ = this._mesh.sizeZ * 0.45;
      this._yaw = 0.7;
      this._pitch = 0.52;
    }

    _updateStats() {
      const sr = this.shadowRoot;
      if (!sr) return;
      if (!this._mesh) return;
      const m = this._mesh;
      sr.getElementById('v-dims').textContent = `${m.sizeX.toFixed(1)} × ${m.sizeY.toFixed(1)} × ${m.sizeZ.toFixed(1)} mm`;
      sr.getElementById('v-vol').textContent = `${m.volumeCm3.toFixed(2)} cm³`;
      sr.getElementById('v-tri').textContent = m.triCount.toLocaleString();

      const spools = this._getSpools();
      const sp = spools.find((s) => String(s.id) === String(this._selectedSpoolId));
      const density = sp?.density || 1.24;
      const factor = Math.min(1, 0.25 + 0.75 * (this._infillPct / 100));
      const estG = m.slicerWeightG > 0 ? m.slicerWeightG : m.volumeCm3 * density * factor;
      sr.getElementById('v-weight').textContent = `${m.slicerWeightG > 0 ? '' : '~ '}${estG.toFixed(1)} g`;

      const fmtDur = (sec) => {
        const mins = Math.max(1, Math.round(sec / 60));
        const u = this._lang() === 'nl' ? 'u' : 'h';
        return mins >= 60 ? `${Math.floor(mins / 60)}${u} ${String(mins % 60).padStart(2, '0')}m` : `${mins} min`;
      };
      const timeKeyEl = sr.getElementById('k-time');
      const timeValEl = sr.getElementById('v-time');
      if (m.slicerTimeSec > 0) {
        if (timeKeyEl) timeKeyEl.textContent = this._t('slicer_time');
        if (timeValEl) timeValEl.textContent = fmtDur(m.slicerTimeSec);
      } else {
        if (timeKeyEl) timeKeyEl.textContent = this._t('est_time');
        const effVolCm3 = m.volumeCm3 * factor;
        // Effective Bambu Lab throughput scaled by layer height + layer change overhead + 3m prep
        const flowCm3PerHour = 13.0 * (this._layerHeight / 0.2);
        const layers = m.sizeZ / Math.max(0.08, this._layerHeight);
        const estSec = (effVolCm3 / flowCm3PerHour) * 3600 + layers * 0.9 + 180;
        if (timeValEl) timeValEl.textContent = `~ ${fmtDur(estSec)}`;
      }

      const cur = this._hass?.config?.currency || 'EUR';
      if (sp && sp.price > 0 && sp.initial > 0) {
        const cost = (estG / sp.initial) * sp.price;
        sr.getElementById('v-cost').textContent = new Intl.NumberFormat(this._lang() === 'nl' ? 'nl-NL' : 'en-US', {
          style: 'currency',
          currency: cur,
        }).format(cost);
      } else {
        sr.getElementById('v-cost').textContent = '—';
      }

      const bed = this._bedSize || 256;
      const fits = m.sizeX <= bed && m.sizeY <= bed && m.sizeZ <= bed;
      const fitEl = sr.getElementById('fit-badge');
      fitEl.innerHTML = `<span class="fit-pill ${fits ? 'fit-ok' : 'fit-no'}">${fits ? '✓' : '⚠'} ${escapeHtml(this._t(fits ? 'bed_fit_ok' : 'bed_fit_no'))} (${bed}³ mm)</span>`;

      const spoolFitEl = sr.getElementById('spool-fit-badge');
      if (spoolFitEl) {
        if (sp && Number.isFinite(sp.remaining)) {
          const enough = sp.remaining >= estG;
          spoolFitEl.innerHTML = `<span class="fit-pill ${enough ? 'fit-ok' : 'fit-no'}">${enough ? '✓' : '⚠'} ${escapeHtml(this._t(enough ? 'spool_fit_ok' : 'spool_fit_no'))} (${Math.round(sp.remaining)} g / ${estG.toFixed(1)} g)</span>`;
        } else {
          spoolFitEl.innerHTML = '';
        }
      }
    }

    _initGL() {
      const canvas = this.shadowRoot.getElementById('gl-canvas');
      const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
      if (!gl) return;
      this._gl = gl;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const mkProg = (vs, fs) => {
        const p = gl.createProgram();
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(p);
        return p;
      };

      this._prog = mkProg(
        `attribute vec3 aPos; attribute vec3 aNorm;
         uniform mat4 uMvp;
         varying vec3 vNorm;
         void main(){ vNorm = aNorm; gl_Position = uMvp * vec4(aPos, 1.0); }`,
        `precision mediump float;
         varying vec3 vNorm;
         uniform vec3 uColor;
         void main(){
           vec3 n = normalize(vNorm);
           vec3 l1 = normalize(vec3(0.55, 0.45, 0.8));
           vec3 l2 = normalize(vec3(-0.6, -0.4, 0.4));
           float diff = max(dot(n, l1), 0.0) * 0.72 + max(dot(n, l2), 0.0) * 0.28 + 0.25;
           gl_FragColor = vec4(uColor * min(diff, 1.15), 1.0);
         }`
      );

      this._gridProg = mkProg(
        `attribute vec3 aPos; uniform mat4 uMvp; void main(){ gl_Position = uMvp * vec4(aPos, 1.0); }`,
        `precision mediump float; uniform vec4 uColor; void main(){ gl_FragColor = uColor; }`
      );

      this._gridBuf = gl.createBuffer();
      this._rebuildGridBuffer();

      this._posBuf = gl.createBuffer();
      this._normBuf = gl.createBuffer();
    }

    _rebuildGridBuffer() {
      const gl = this._gl;
      if (!gl || !this._gridBuf) return;
      const gVerts = [];
      const half = (this._bedSize || 256) / 2;
      const step = Math.max(10, Math.round((this._bedSize || 256) / 16));
      for (let v = -half; v <= half + 0.001; v += step) {
        gVerts.push(-half, v, 0, half, v, 0);
        gVerts.push(v, -half, 0, v, half, 0);
      }
      this._gridCount = gVerts.length / 3;
      gl.bindBuffer(gl.ARRAY_BUFFER, this._gridBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(gVerts), gl.STATIC_DRAW);
    }

    _uploadMesh(mesh) {
      const gl = this._gl;
      if (!gl) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, this._posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, this._normBuf);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);
    }

    _startLoop() {
      const draw = () => {
        this._rafId = requestAnimationFrame(draw);
        const gl = this._gl;
        const canvas = this.shadowRoot?.getElementById('gl-canvas');
        if (!gl || !canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);

        if (this._autoRotate) this._yaw += 0.008;

        const ex = this._panX + this._dist * Math.cos(this._pitch) * Math.cos(this._yaw);
        const ey = this._panY + this._dist * Math.cos(this._pitch) * Math.sin(this._yaw);
        const ez = this._panZ + this._dist * Math.sin(this._pitch);
        const view = mat4LookAt([ex, ey, ez], [this._panX, this._panY, this._panZ], [0, 0, 1]);
        const proj = mat4Perspective(Math.PI / 4, w / h, 1, 4000);
        const mvp = mat4Mul(proj, view);
        this._lastMvp = mvp;

        if (this._showGrid && this._gridBuf) {
          gl.useProgram(this._gridProg);
          const loc = gl.getAttribLocation(this._gridProg, 'aPos');
          gl.bindBuffer(gl.ARRAY_BUFFER, this._gridBuf);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
          gl.uniformMatrix4fv(gl.getUniformLocation(this._gridProg, 'uMvp'), false, mvp);
          gl.uniform4f(gl.getUniformLocation(this._gridProg, 'uColor'), 0.45, 0.55, 0.68, 0.32);
          gl.drawArrays(gl.LINES, 0, this._gridCount);
        }

        if (this._mesh && this._posBuf) {
          gl.useProgram(this._prog);
          const pLoc = gl.getAttribLocation(this._prog, 'aPos');
          gl.bindBuffer(gl.ARRAY_BUFFER, this._posBuf);
          gl.enableVertexAttribArray(pLoc);
          gl.vertexAttribPointer(pLoc, 3, gl.FLOAT, false, 0, 0);

          const nLoc = gl.getAttribLocation(this._prog, 'aNorm');
          gl.bindBuffer(gl.ARRAY_BUFFER, this._normBuf);
          gl.enableVertexAttribArray(nLoc);
          gl.vertexAttribPointer(nLoc, 3, gl.FLOAT, false, 0, 0);

          gl.uniformMatrix4fv(gl.getUniformLocation(this._prog, 'uMvp'), false, mvp);
          const [r, g, b] = hexToRgb01(this._color);
          gl.uniform3f(gl.getUniformLocation(this._prog, 'uColor'), r, g, b);
          gl.drawArrays(this._wireframe ? gl.LINES : gl.TRIANGLES, 0, this._mesh.triCount * 3);
        }

        this._drawOverlay2D(mvp, canvas.clientWidth, canvas.clientHeight);
      };
      this._rafId = requestAnimationFrame(draw);
    }

    _buildSnapGraph(mesh) {
      if (!mesh || mesh.triCount > 150000) return null;
      const pos = mesh.positions;
      const nrm = mesh.normals;
      const qk = (x, y, z) => `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`;
      const edgeMap = new Map();
      const vertPos = new Map();
      for (let t = 0; t < mesh.triCount; t++) {
        const b = t * 9;
        const pts = [
          [pos[b], pos[b + 1], pos[b + 2]],
          [pos[b + 3], pos[b + 4], pos[b + 5]],
          [pos[b + 6], pos[b + 7], pos[b + 8]],
        ];
        const ks = pts.map((p) => {
          const k = qk(p[0], p[1], p[2]);
          if (!vertPos.has(k)) vertPos.set(k, p);
          return k;
        });
        const fn = [nrm[b], nrm[b + 1], nrm[b + 2]];
        for (let e = 0; e < 3; e++) {
          const k1 = ks[e], k2 = ks[(e + 1) % 3];
          if (k1 === k2) continue;
          const ek = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
          const prev = edgeMap.get(ek);
          if (!prev) edgeMap.set(ek, { k1, k2, n1: fn, n2: null });
          else if (!prev.n2) prev.n2 = fn;
        }
      }
      const featureEdges = [];
      const adj = new Map();
      const featVertSet = new Map();
      for (const ed of edgeMap.values()) {
        const isSharp = !ed.n2 || (ed.n1[0] * ed.n2[0] + ed.n1[1] * ed.n2[1] + ed.n1[2] * ed.n2[2]) < 0.92;
        if (!isSharp) continue;
        const a = vertPos.get(ed.k1);
        const b = vertPos.get(ed.k2);
        const idx = featureEdges.length;
        featureEdges.push({ a, b, ka: ed.k1, kb: ed.k2 });
        if (!adj.has(ed.k1)) adj.set(ed.k1, []);
        if (!adj.has(ed.k2)) adj.set(ed.k2, []);
        adj.get(ed.k1).push(idx);
        adj.get(ed.k2).push(idx);
        if (!featVertSet.has(ed.k1)) featVertSet.set(ed.k1, a);
        if (!featVertSet.has(ed.k2)) featVertSet.set(ed.k2, b);
      }
      return { featureEdges, adj, featureVerts: Array.from(featVertSet.values()), circleCache: new Map() };
    }

    _detectCircleFromEdge(edgeIdx) {
      const g = this._snapGraph;
      if (!g) return null;
      if (g.circleCache.has(edgeIdx)) return g.circleCache.get(edgeIdx);
      const start = g.featureEdges[edgeIdx];
      if (!start) return null;
      // Walk connected edges that stay coplanar
      const walk = (fromKey, curEdgeIdx, dirSign) => {
        const pts = [];
        const visited = new Set([curEdgeIdx]);
        let ck = fromKey;
        let ce = curEdgeIdx;
        let planeN = null;
        for (let step = 0; step < 96; step++) {
          const ed = g.featureEdges[ce];
          const nextK = ed.ka === ck ? ed.kb : ed.ka;
          const pCur = ed.ka === ck ? ed.a : ed.b;
          const pNext = ed.ka === ck ? ed.b : ed.a;
          if (step === 0) pts.push(pCur);
          pts.push(pNext);
          const nbrs = (g.adj.get(nextK) || []).filter((ni) => !visited.has(ni));
          if (!nbrs.length) break;
          const d1 = [pNext[0] - pCur[0], pNext[1] - pCur[1], pNext[2] - pCur[2]];
          const l1 = Math.hypot(d1[0], d1[1], d1[2]) || 1;
          let bestNi = -1;
          let bestScore = -2;
          for (const ni of nbrs) {
            const ne = g.featureEdges[ni];
            const np = ne.ka === nextK ? ne.b : ne.a;
            const d2 = [np[0] - pNext[0], np[1] - pNext[1], np[2] - pNext[2]];
            const l2 = Math.hypot(d2[0], d2[1], d2[2]) || 1;
            const cos = (d1[0] * d2[0] + d1[1] * d2[1] + d1[2] * d2[2]) / (l1 * l2);
            if (cos < 0.5) continue;
            if (!planeN) {
              const cx = d1[1] * d2[2] - d1[2] * d2[1];
              const cy = d1[2] * d2[0] - d1[0] * d2[2];
              const cz = d1[0] * d2[1] - d1[1] * d2[0];
              const cl = Math.hypot(cx, cy, cz);
              if (cl > 1e-6) planeN = [cx / cl, cy / cl, cz / cl];
            } else {
              const dotN = Math.abs((d2[0] * planeN[0] + d2[1] * planeN[1] + d2[2] * planeN[2]) / l2);
              if (dotN > 0.08) continue;
            }
            if (cos > bestScore) { bestScore = cos; bestNi = ni; }
          }
          if (bestNi < 0) break;
          visited.add(bestNi);
          ck = nextK;
          ce = bestNi;
          if (nextK === fromKey) break;
        }
        return { pts, visited };
      };
      const res = walk(start.ka, edgeIdx, 1);
      const pts = res.pts;
      let result = null;
      if (pts.length >= 6) {
        // Compute plane normal via Newell's method / first 3 spread points
        let nx = 0, ny = 0, nz = 0;
        const n = pts.length;
        for (let i = 0; i < n; i++) {
          const p1 = pts[i], p2 = pts[(i + 1) % n];
          nx += (p1[1] - p2[1]) * (p1[2] + p2[2]);
          ny += (p1[2] - p2[2]) * (p1[0] + p2[0]);
          nz += (p1[0] - p2[0]) * (p1[1] + p2[1]);
        }
        const nl = Math.hypot(nx, ny, nz);
        if (nl > 1e-5) {
          const uz = [nx / nl, ny / nl, nz / nl];
          const ref = Math.abs(uz[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
          const ux0 = [
            uz[1] * ref[2] - uz[2] * ref[1],
            uz[2] * ref[0] - uz[0] * ref[2],
            uz[0] * ref[1] - uz[1] * ref[0],
          ];
          const uxl = Math.hypot(ux0[0], ux0[1], ux0[2]) || 1;
          const ux = [ux0[0] / uxl, ux0[1] / uxl, ux0[2] / uxl];
          const uy = [
            uz[1] * ux[2] - uz[2] * ux[1],
            uz[2] * ux[0] - uz[0] * ux[2],
            uz[0] * ux[1] - uz[1] * ux[0],
          ];
          const origin = pts[0];
          // 2D Kasa circle fit: x^2 + y^2 = A*x + B*y + C
          let sX = 0, sY = 0, sXX = 0, sYY = 0, sXY = 0, sZ = 0, sXZ = 0, sYZ = 0;
          const p2d = [];
          for (const p of pts) {
            const dx = p[0] - origin[0], dy = p[1] - origin[1], dz = p[2] - origin[2];
            const x = dx * ux[0] + dy * ux[1] + dz * ux[2];
            const y = dx * uy[0] + dy * uy[1] + dz * uy[2];
            const z = x * x + y * y;
            p2d.push([x, y]);
            sX += x; sY += y; sXX += x * x; sYY += y * y; sXY += x * y;
            sZ += z; sXZ += x * z; sYZ += y * z;
          }
          const m = [
            [sXX, sXY, sX, sXZ],
            [sXY, sYY, sY, sYZ],
            [sX, sY, n, sZ],
          ];
          // Gaussian elimination 3x4
          for (let col = 0; col < 3; col++) {
            let piv = col;
            for (let r = col + 1; r < 3; r++) if (Math.abs(m[r][col]) > Math.abs(m[piv][col])) piv = r;
            [m[col], m[piv]] = [m[piv], m[col]];
            if (Math.abs(m[col][col]) < 1e-9) { m[col][col] = 0; break; }
            for (let r = 0; r < 3; r++) {
              if (r === col) continue;
              const f = m[r][col] / m[col][col];
              for (let c = col; c < 4; c++) m[r][c] -= f * m[col][c];
            }
          }
          if (m[0][0] && m[1][1] && m[2][2]) {
            const A = m[0][3] / m[0][0];
            const B = m[1][3] / m[1][1];
            const C = m[2][3] / m[2][2];
            const cx = A * 0.5, cy = B * 0.5;
            const r2 = cx * cx + cy * cy + C;
            if (r2 > 0.09) {
              const rad = Math.sqrt(r2);
              let maxErr = 0;
              for (const [x, y] of p2d) {
                const err = Math.abs(Math.hypot(x - cx, y - cy) - rad);
                if (err > maxErr) maxErr = err;
              }
              if (maxErr < Math.max(0.1, rad * 0.03) && rad <= 300) {
                const center = [
                  origin[0] + cx * ux[0] + cy * uy[0],
                  origin[1] + cx * ux[1] + cy * uy[1],
                  origin[2] + cx * ux[2] + cy * uy[2],
                ];
                const step = Math.max(1, Math.floor(pts.length / 8));
                const arcPts = [];
                for (let i = 0; i < pts.length; i += step) arcPts.push(pts[i]);
                result = { center, radius: rad, diameter: rad * 2, arcPts };
              }
            }
          }
        }
      }
      for (const ei of res.visited) g.circleCache.set(ei, result);
      g.circleCache.set(edgeIdx, result);
      return result;
    }

    _findSmartSnap(e) {
      const canvas = this.shadowRoot.getElementById('gl-canvas');
      if (!canvas || !this._mesh) return null;
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const ndcX = (sx / rect.width) * 2 - 1;
      const ndcY = 1 - (sy / rect.height) * 2;
      const aspect = rect.width / Math.max(1, rect.height);

      const ex = this._panX + this._dist * Math.cos(this._pitch) * Math.cos(this._yaw);
      const ey = this._panY + this._dist * Math.cos(this._pitch) * Math.sin(this._yaw);
      const ez = this._panZ + this._dist * Math.sin(this._pitch);
      const eye = [ex, ey, ez];
      let fx = this._panX - ex, fy = this._panY - ey, fz = this._panZ - ez;
      let fl = Math.hypot(fx, fy, fz) || 1;
      fx /= fl; fy /= fl; fz /= fl;
      let rx = fy, ry = -fx, rz = 0;
      let rl = Math.hypot(rx, ry, rz) || 1;
      rx /= rl; ry /= rl;
      const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;

      const tanHalf = Math.tan(Math.PI / 8);
      const dx = fx + ndcX * tanHalf * aspect * rx + ndcY * tanHalf * ux;
      const dy = fy + ndcX * tanHalf * aspect * ry + ndcY * tanHalf * uy;
      const dz = fz + ndcX * tanHalf * aspect * rz + ndcY * tanHalf * uz;
      const dl = Math.hypot(dx, dy, dz) || 1;
      const dir = [dx / dl, dy / dl, dz / dl];

      const pos = this._mesh.positions;
      let best = null;
      for (let i = 0; i < this._mesh.triCount * 9; i += 9) {
        const hit = rayTriangleIntersect(
          eye, dir,
          pos[i], pos[i + 1], pos[i + 2],
          pos[i + 3], pos[i + 4], pos[i + 5],
          pos[i + 6], pos[i + 7], pos[i + 8]
        );
        if (hit && (!best || hit[3] < best[3])) best = hit;
      }

      const g = this._snapGraph;
      const mvp = this._lastMvp;
      if (g && mvp) {
        // 1) Nearest feature edge in screen space (for circle snap & midpoint snap)
        let bestEdgeIdx = -1;
        let bestEdgeDist = 14;
        let bestEdgeMid = null;
        for (let i = 0; i < g.featureEdges.length; i++) {
          const ed = g.featureEdges[i];
          const pa = projectPoint(ed.a, mvp, rect.width, rect.height);
          const pb = projectPoint(ed.b, mvp, rect.width, rect.height);
          if (!pa || !pb) continue;
          const vx = pb[0] - pa[0], vy = pb[1] - pa[1];
          const v2 = vx * vx + vy * vy;
          const t = v2 > 1e-4 ? Math.max(0, Math.min(1, ((sx - pa[0]) * vx + (sy - pa[1]) * vy) / v2)) : 0;
          const px = pa[0] + t * vx, py = pa[1] + t * vy;
          const d = Math.hypot(sx - px, sy - py);
          if (d < bestEdgeDist) {
            bestEdgeDist = d;
            bestEdgeIdx = i;
            bestEdgeMid = [(ed.a[0] + ed.b[0]) * 0.5, (ed.a[1] + ed.b[1]) * 0.5, (ed.a[2] + ed.b[2]) * 0.5];
          }
        }
        if (bestEdgeIdx >= 0) {
          const circ = this._detectCircleFromEdge(bestEdgeIdx);
          if (circ) {
            if (this._measureType === 'diam') {
              return { kind: 'circle', pt: circ.center, center: circ.center, radius: circ.radius, diamMm: circ.diameter, arcPts: circ.arcPts };
            }
            return { kind: 'center', pt: circ.center, center: circ.center, radius: circ.radius, diamMm: circ.diameter };
          }
        }
        // 2) Nearest feature vertex within 10px
        let bestVert = null;
        let bestVertDist = 10;
        for (const v of g.featureVerts) {
          const pv = projectPoint(v, mvp, rect.width, rect.height);
          if (!pv) continue;
          const d = Math.hypot(sx - pv[0], sy - pv[1]);
          if (d < bestVertDist) { bestVertDist = d; bestVert = v; }
        }
        if (bestVert) return { kind: 'vertex', pt: [bestVert[0], bestVert[1], bestVert[2]] };
        // 3) Edge midpoint within 10px
        if (bestEdgeMid && bestEdgeDist < 10) return { kind: 'midpoint', pt: bestEdgeMid };
      }
      if (!best) return null;
      return { kind: 'surface', pt: [best[0], best[1], best[2]] };
    }

    _handleMeasureClick(e) {
      const snap = this._findSmartSnap(e);
      if (!snap) return;
      const t = this._measureType;
      let added = false;
      if (t === 'diam' && snap.kind === 'circle' && this._pendingPoints.length === 0) {
        this._measurements.push({
          type: 'diam',
          pts: snap.arcPts || [snap.pt],
          center: snap.center,
          radius: snap.radius,
          diamMm: snap.diamMm,
        });
        added = true;
      } else {
        this._pendingPoints.push(snap.pt);
        if (t === 'dist' && this._pendingPoints.length === 2) {
          const [p1, p2] = this._pendingPoints;
          const dx = Math.abs(p2[0] - p1[0]);
          const dy = Math.abs(p2[1] - p1[1]);
          const dz = Math.abs(p2[2] - p1[2]);
          const distMm = Math.hypot(dx, dy, dz);
          this._measurements.push({ type: 'dist', p1, p2, distMm, dx, dy, dz });
          this._pendingPoints = [];
          added = true;
        } else if (t === 'diam' && this._pendingPoints.length === 3) {
          const [a, b, c] = this._pendingPoints;
          const circ = this._calcCircumcircle(a, b, c);
          if (circ) {
            this._measurements.push({ type: 'diam', pts: [a, b, c], center: circ.center, radius: circ.radius, diamMm: circ.diameter });
            added = true;
          }
          this._pendingPoints = [];
        } else if (t === 'angle' && this._pendingPoints.length === 3) {
          const [a, b, c] = this._pendingPoints;
          const angleDeg = this._calcAngleDeg(a, b, c);
          this._measurements.push({ type: 'angle', pts: [a, b, c], angleDeg });
          this._pendingPoints = [];
          added = true;
        }
      }
      if (added && this._fileName && this._lastBuf) {
        this._saveCachedModel(this._fileName, this._lastBuf, this._measurements);
      }
      this._renderMeasList();
    }

    _finishAreaMeasurement() {
      if (this._measureType !== 'area' || this._pendingPoints.length < 3) return;
      const pts = this._pendingPoints.slice();
      const areaMm2 = this._calcPolygonArea(pts);
      this._measurements.push({ type: 'area', pts, areaMm2 });
      this._pendingPoints = [];
      if (this._fileName && this._lastBuf) {
        this._saveCachedModel(this._fileName, this._lastBuf, this._measurements);
      }
      this._renderMeasList();
    }

    _calcCircumcircle(a, b, c) {
      const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const u = cross(ab, ac);
      const u2 = dot(u, u);
      if (u2 < 1e-8) return null;
      const ab2 = dot(ab, ab);
      const ac2 = dot(ac, ac);
      const t1 = cross(u, ab);
      const t2 = cross(ac, u);
      const denom = 2 * u2;
      const center = [
        a[0] + (t1[0] * ac2 + t2[0] * ab2) / denom,
        a[1] + (t1[1] * ac2 + t2[1] * ab2) / denom,
        a[2] + (t1[2] * ac2 + t2[2] * ab2) / denom,
      ];
      const radius = Math.hypot(center[0] - a[0], center[1] - a[1], center[2] - a[2]);
      return { center, radius, diameter: radius * 2 };
    }

    _calcPolygonArea(pts) {
      let sx = 0, sy = 0, sz = 0;
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % n];
        sx += p1[1] * p2[2] - p1[2] * p2[1];
        sy += p1[2] * p2[0] - p1[0] * p2[2];
        sz += p1[0] * p2[1] - p1[1] * p2[0];
      }
      return 0.5 * Math.hypot(sx, sy, sz);
    }

    _calcAngleDeg(a, b, c) {
      const v1 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      const v2 = [c[0] - b[0], c[1] - b[1], c[2] - b[2]];
      const m1 = Math.hypot(v1[0], v1[1], v1[2]);
      const m2 = Math.hypot(v2[0], v2[1], v2[2]);
      if (m1 < 1e-6 || m2 < 1e-6) return 0;
      const cos = Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]) / (m1 * m2)));
      return (Math.acos(cos) * 180) / Math.PI;
    }

    _measName(m, idx) {
      return m.name && m.name.trim() ? m.name.trim() : `M${idx + 1}`;
    }

    _formatMeasValue(m) {
      const t = m.type || 'dist';
      if (t === 'diam') return `Ø ${m.diamMm.toFixed(1)} mm`;
      if (t === 'area') return m.areaMm2 >= 100 ? `${(m.areaMm2 / 100).toFixed(2)} cm²` : `${m.areaMm2.toFixed(1)} mm²`;
      if (t === 'angle') return `${m.angleDeg.toFixed(1)}°`;
      return `${m.distMm.toFixed(1)} mm`;
    }

    _drawOverlay2D(mvp, cw, ch) {
      const ov = this.shadowRoot?.getElementById('overlay-2d');
      if (!ov || !cw || !ch) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(cw * dpr), h = Math.floor(ch * dpr);
      if (ov.width !== w || ov.height !== h) { ov.width = w; ov.height = h; }
      const ctx = ov.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.scale(dpr, dpr);

      if (this._pendingPoints.length) {
        const projPts = this._pendingPoints.map((pt) => projectPoint(pt, mvp, cw, ch)).filter(Boolean);
        if (projPts.length > 1) {
          ctx.save();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(projPts[0][0], projPts[0][1]);
          for (let i = 1; i < projPts.length; i++) ctx.lineTo(projPts[i][0], projPts[i][1]);
          if (this._measureType === 'area' && projPts.length >= 3) ctx.closePath();
          ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = '#f59e0b';
        for (const sp of projPts) {
          ctx.beginPath();
          ctx.arc(sp[0], sp[1], 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (this._measureType !== 'off' && this._hoverSnap) {
        const hs = this._hoverSnap;
        const sp = projectPoint(hs.pt, mvp, cw, ch);
        if (sp) {
          if (this._measureType === 'dist' && this._pendingPoints.length === 1) {
            const p0 = this._pendingPoints[0];
            const sp0 = projectPoint(p0, mvp, cw, ch);
            if (sp0) {
              ctx.save();
              ctx.strokeStyle = '#2dd4bf';
              ctx.lineWidth = 1.8;
              ctx.setLineDash([5, 4]);
              ctx.beginPath();
              ctx.moveTo(sp0[0], sp0[1]);
              ctx.lineTo(sp[0], sp[1]);
              ctx.stroke();
              ctx.restore();
              const liveDist = Math.hypot(hs.pt[0] - p0[0], hs.pt[1] - p0[1], hs.pt[2] - p0[2]);
              ctx.font = '700 11px system-ui, sans-serif';
              const dlbl = `${liveDist.toFixed(1)} mm`;
              const tw = ctx.measureText(dlbl).width;
              const mx = (sp0[0] + sp[0]) * 0.5, my = (sp0[1] + sp[1]) * 0.5;
              ctx.fillStyle = 'rgba(13,115,119,0.9)';
              ctx.fillRect(mx - tw / 2 - 5, my - 9, tw + 10, 18);
              ctx.fillStyle = '#ffffff';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(dlbl, mx, my);
            }
          }
          ctx.save();
          ctx.strokeStyle = hs.kind === 'center' || hs.kind === 'circle' ? '#2dd4bf' : '#fbbf24';
          ctx.fillStyle = ctx.strokeStyle;
          ctx.lineWidth = 2;
          if (hs.kind === 'center' || hs.kind === 'circle') {
            ctx.beginPath(); ctx.arc(sp[0], sp[1], 7, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(sp[0] - 10, sp[1]); ctx.lineTo(sp[0] + 10, sp[1]);
            ctx.moveTo(sp[0], sp[1] - 10); ctx.lineTo(sp[0], sp[1] + 10); ctx.stroke();
            const slbl = hs.kind === 'circle' ? `⊙ Ø ${hs.diamMm.toFixed(1)} mm` : `⊙ ${this._t('snap_center')}`;
            ctx.font = '700 11px system-ui, sans-serif';
            const tw = ctx.measureText(slbl).width;
            ctx.fillStyle = 'rgba(15,23,42,0.88)';
            ctx.fillRect(sp[0] + 10, sp[1] - 22, tw + 10, 18);
            ctx.fillStyle = '#5eead4';
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(slbl, sp[0] + 15, sp[1] - 13);
          } else if (hs.kind === 'vertex') {
            ctx.strokeRect(sp[0] - 5, sp[1] - 5, 10, 10);
          } else if (hs.kind === 'midpoint') {
            ctx.beginPath();
            ctx.moveTo(sp[0], sp[1] - 6); ctx.lineTo(sp[0] + 6, sp[1] + 5); ctx.lineTo(sp[0] - 6, sp[1] + 5);
            ctx.closePath(); ctx.stroke();
          } else {
            ctx.beginPath(); ctx.arc(sp[0], sp[1], 3.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }

      const drawBadge = (x, y, lbl) => {
        ctx.font = '700 11.5px system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width;
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(x - tw / 2 - 6, y - 10, tw + 12, 20);
        ctx.fillStyle = '#fef3c7';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, x, y);
      };

      this._measurements.forEach((m, idx) => {
        const t = m.type || 'dist';
        const lbl = `${this._measName(m, idx)}: ${this._formatMeasValue(m)}`;
        if (t === 'dist') {
          const a = projectPoint(m.p1, mvp, cw, ch);
          const b = projectPoint(m.p2, mvp, cw, ch);
          if (!a || !b) return;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
          ctx.fillStyle = '#f59e0b';
          for (const p of [a, b]) { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fill(); }
          drawBadge((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, lbl);
        } else if (t === 'diam') {
          const pts2d = (m.pts || []).map((p) => projectPoint(p, mvp, cw, ch)).filter(Boolean);
          const c2d = m.center ? projectPoint(m.center, mvp, cw, ch) : null;
          if (!pts2d.length) return;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          if (c2d) {
            for (const p of pts2d) {
              ctx.beginPath(); ctx.moveTo(c2d[0], c2d[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
            }
          }
          ctx.fillStyle = '#f59e0b';
          for (const p of pts2d) { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fill(); }
          const lx = c2d ? c2d[0] : pts2d[0][0];
          const ly = c2d ? c2d[1] : pts2d[0][1];
          drawBadge(lx, ly, lbl);
        } else if (t === 'area') {
          const pts2d = (m.pts || []).map((p) => projectPoint(p, mvp, cw, ch)).filter(Boolean);
          if (pts2d.length < 3) return;
          ctx.fillStyle = 'rgba(245,158,11,0.22)';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(pts2d[0][0], pts2d[0][1]);
          for (let i = 1; i < pts2d.length; i++) ctx.lineTo(pts2d[i][0], pts2d[i][1]);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f59e0b';
          let cx = 0, cy = 0;
          for (const p of pts2d) {
            cx += p[0]; cy += p[1];
            ctx.beginPath(); ctx.arc(p[0], p[1], 3.5, 0, Math.PI * 2); ctx.fill();
          }
          drawBadge(cx / pts2d.length, cy / pts2d.length, lbl);
        } else if (t === 'angle') {
          const pts2d = (m.pts || []).map((p) => projectPoint(p, mvp, cw, ch)).filter(Boolean);
          if (pts2d.length < 3) return;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(pts2d[0][0], pts2d[0][1]);
          ctx.lineTo(pts2d[1][0], pts2d[1][1]);
          ctx.lineTo(pts2d[2][0], pts2d[2][1]);
          ctx.stroke();
          ctx.fillStyle = '#f59e0b';
          for (const p of pts2d) { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fill(); }
          drawBadge(pts2d[1][0], pts2d[1][1] - 16, lbl);
        }
      });
      ctx.restore();
    }

    _renderMeasList() {
      const list = this.shadowRoot?.getElementById('meas-list');
      if (!list) return;
      let statusHtml = '';
      if (this._measureType !== 'off') {
        const n = this._pendingPoints.length;
        if (this._measureType === 'dist' && n > 0) {
          statusHtml = `<div style="font-size:12px;color:#f59e0b;font-weight:600;">${escapeHtml(this._t('meas_pick_p2'))}</div>`;
        } else if (this._measureType === 'diam') {
          statusHtml = `<div style="font-size:12px;color:#f59e0b;font-weight:600;">${escapeHtml(n === 0 ? this._t('meas_pick_diam_smart') : this._t('meas_pick_diam').replace('{n}', String(n + 1)))}</div>`;
        } else if (this._measureType === 'angle') {
          statusHtml = `<div style="font-size:12px;color:#f59e0b;font-weight:600;">${escapeHtml(this._t('meas_pick_angle').replace('{n}', String(n + 1)))}</div>`;
        } else if (this._measureType === 'area') {
          statusHtml = `<div style="font-size:12px;color:#f59e0b;font-weight:600;">${escapeHtml(this._t('meas_pick_area').replace('{n}', String(n)))}</div>`;
          if (n >= 3) {
            statusHtml += `<button class="meas-done-btn" id="btn-meas-done" type="button">${escapeHtml(this._t('meas_finish'))}</button>`;
          }
        }
      }
      if (statusHtml) {
        list.innerHTML = statusHtml + this._measurements.map((m, i) => this._measRowHtml(m, i)).join('');
      } else if (!this._measurements.length) {
        list.innerHTML = `<div style="font-size:12px;color:var(--secondary-text-color);">${escapeHtml(this._t('meas_empty'))}</div>`;
      } else {
        list.innerHTML = this._measurements.map((m, i) => this._measRowHtml(m, i)).join('');
      }
      const doneBtn = list.querySelector('#btn-meas-done');
      if (doneBtn) doneBtn.onclick = () => this._finishAreaMeasurement();
      list.querySelectorAll('.meas-edit').forEach((btn) => {
        btn.onclick = () => {
          this._editingMeasIdx = Number(btn.getAttribute('data-mi'));
          this._renderMeasList();
          const inp = list.querySelector('.meas-name-inp');
          if (inp) { inp.focus(); inp.select(); }
        };
      });
      const saveEdit = (idx) => {
        const inp = list.querySelector('.meas-name-inp');
        if (inp && this._measurements[idx]) {
          const v = inp.value.trim();
          if (v) this._measurements[idx].name = v;
          else delete this._measurements[idx].name;
          if (this._fileName && this._lastBuf) {
            this._saveCachedModel(this._fileName, this._lastBuf, this._measurements);
          }
        }
        this._editingMeasIdx = -1;
        this._renderMeasList();
      };
      list.querySelectorAll('.meas-save').forEach((btn) => {
        btn.onclick = () => saveEdit(Number(btn.getAttribute('data-mi')));
      });
      list.querySelectorAll('.meas-name-inp').forEach((inp) => {
        inp.onkeydown = (e) => {
          if (e.key === 'Enter') { e.preventDefault(); saveEdit(Number(inp.getAttribute('data-mi'))); }
          if (e.key === 'Escape') { this._editingMeasIdx = -1; this._renderMeasList(); }
        };
      });
      list.querySelectorAll('.meas-del').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.getAttribute('data-mi'));
          this._measurements.splice(idx, 1);
          if (this._editingMeasIdx === idx) this._editingMeasIdx = -1;
          else if (this._editingMeasIdx > idx) this._editingMeasIdx--;
          this._renderMeasList();
          if (this._fileName && this._lastBuf) {
            this._saveCachedModel(this._fileName, this._lastBuf, this._measurements);
          }
        };
      });
    }

    _measRowHtml(m, i) {
      if (this._editingMeasIdx === i) {
        const cur = m.name && m.name.trim() ? m.name.trim() : `M${i + 1}`;
        return `<div class="meas-row"><input class="meas-name-inp" data-mi="${i}" type="text" value="${escapeHtml(cur)}" placeholder="${escapeHtml(this._t('meas_name_ph'))}"><button class="meas-save" data-mi="${i}" type="button">${escapeHtml(this._t('meas_save'))}</button></div>`;
      }
      const val = escapeHtml(this._formatMeasValue(m));
      const dxyz = (m.type || 'dist') === 'dist' && m.dx !== undefined
        ? `<div style="font-size:10.5px;font-weight:500;color:var(--secondary-text-color,#64748b);">ΔX ${m.dx.toFixed(1)} · ΔY ${m.dy.toFixed(1)} · ΔZ ${m.dz.toFixed(1)}</div>`
        : '';
      return `<div class="meas-row"><div style="min-width:0;overflow:hidden;"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>${escapeHtml(this._measName(m, i))}:</b> ${val}</div>${dxyz}</div><span class="meas-row-acts"><button class="meas-edit" data-mi="${i}" type="button" title="${escapeHtml(this._t('meas_name_ph'))}">&#9998;</button><button class="meas-del" data-mi="${i}" type="button">&times;</button></span></div>`;
    }

    _renderOffscreenView(eye, up, isOrtho, orthoHalf, viewW, viewH) {
      const off = document.createElement('canvas');
      off.width = viewW;
      off.height = viewH;
      const gl = off.getContext('webgl', { antialias: true, preserveDrawingBuffer: true, alpha: true });
      if (!gl) return null;
      const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, `attribute vec3 aPos; attribute vec3 aNorm; uniform mat4 uMvp; varying vec3 vNorm; void main(){ vNorm = aNorm; gl_Position = uMvp * vec4(aPos, 1.0); }`));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, `precision mediump float; varying vec3 vNorm; uniform vec3 uColor; void main(){ vec3 n = normalize(vNorm); float diff = max(dot(n, normalize(vec3(0.55,0.45,0.8))),0.0)*0.65 + max(dot(n, normalize(vec3(-0.6,-0.4,0.4))),0.0)*0.3 + 0.35; gl_FragColor = vec4(uColor * min(diff, 1.1), 1.0); }`));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const pb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.bufferData(gl.ARRAY_BUFFER, this._mesh.positions, gl.STATIC_DRAW);
      const pLoc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(pLoc);
      gl.vertexAttribPointer(pLoc, 3, gl.FLOAT, false, 0, 0);

      const nb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, nb);
      gl.bufferData(gl.ARRAY_BUFFER, this._mesh.normals, gl.STATIC_DRAW);
      const nLoc = gl.getAttribLocation(prog, 'aNorm');
      gl.enableVertexAttribArray(nLoc);
      gl.vertexAttribPointer(nLoc, 3, gl.FLOAT, false, 0, 0);

      const center = [0, 0, this._mesh.sizeZ * 0.5];
      const view = mat4LookAt(eye, center, up);
      const aspect = viewW / viewH;
      const proj = isOrtho
        ? mat4Ortho(-orthoHalf * aspect, orthoHalf * aspect, -orthoHalf, orthoHalf, 1, 5000)
        : mat4Perspective(Math.PI / 4, aspect, 1, 5000);
      const mvp = mat4Mul(proj, view);

      gl.viewport(0, 0, viewW, viewH);
      gl.clearColor(1, 1, 1, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uMvp'), false, mvp);
      const [r, g, b] = hexToRgb01(this._color);
      gl.uniform3f(gl.getUniformLocation(prog, 'uColor'), r, g, b);
      gl.drawArrays(gl.TRIANGLES, 0, this._mesh.triCount * 3);
      return { canvas: off, mvp };
    }

    _exportTechnicalDrawingPdf() {
      if (!this._mesh) return;
      const m = this._mesh;
      const W = 1754, H = 1240; // A4 Landscape @150 DPI
      const page = document.createElement('canvas');
      page.width = W;
      page.height = H;
      const ctx = page.getContext('2d');

      // White technical sheet + border
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.lineWidth = 1;
      ctx.strokeRect(32, 32, W - 64, H - 64);

      const maxDim = Math.max(m.sizeX, m.sizeY, m.sizeZ, 10);
      const half = maxDim * 0.72;
      const d = maxDim * 3.0;
      const cz = m.sizeZ * 0.5;
      const vw = 560, vh = 430;

      const front = this._renderOffscreenView([0, -d, cz], [0, 0, 1], true, half, vw, vh);
      const side = this._renderOffscreenView([d, 0, cz], [0, 0, 1], true, half, vw, vh);
      const top = this._renderOffscreenView([0, 0, cz + d], [0, 1, 0], true, half, vw, vh);
      const iso = this._renderOffscreenView([d * 0.65, -d * 0.65, cz + d * 0.55], [0, 0, 1], false, half, vw, vh);

      const drawDimLine = (x1, y1, x2, y2, label) => {
        ctx.save();
        ctx.strokeStyle = '#0D7377';
        ctx.fillStyle = '#0D7377';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        const ang = Math.atan2(y2 - y1, x2 - x1);
        for (const [px, py, a] of [[x1, y1, ang], [x2, y2, ang + Math.PI]]) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + Math.cos(a + 0.35) * 9, py + Math.sin(a + 0.35) * 9);
          ctx.lineTo(px + Math.cos(a - 0.35) * 9, py + Math.sin(a - 0.35) * 9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.font = '700 16px system-ui, sans-serif';
        const tw = ctx.measureText(label).width;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(mx - tw / 2 - 5, my - 10, tw + 10, 20);
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, mx, my);
        ctx.restore();
      };

      const drawViewBox = (res, x, y, title, dimW, dimH) => {
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, vw, vh);
        if (res?.canvas) ctx.drawImage(res.canvas, x, y);
        ctx.fillStyle = '#475569';
        ctx.font = '700 15px system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(title, x + 12, y + 22);
        if (dimW) drawDimLine(x + 90, y + vh - 26, x + vw - 90, y + vh - 26, `${dimW.toFixed(1)} mm`);
        if (dimH) drawDimLine(x + vw - 30, y + 60, x + vw - 30, y + vh - 60, `${dimH.toFixed(1)} mm`);
      };

      drawViewBox(front, 60, 56, this._t('pdf_front'), m.sizeX, m.sizeZ);
      drawViewBox(side, 640, 56, this._t('pdf_side'), m.sizeY, m.sizeZ);
      drawViewBox(top, 60, 520, this._t('pdf_top'), m.sizeX, m.sizeY);
      drawViewBox(iso, 640, 520, this._t('pdf_iso'), null, null);

      // Project custom M1..Mn measurements onto Isometric view
      if (iso?.mvp && this._measurements.length) {
        this._measurements.forEach((meas, idx) => {
          const t = meas.type || 'dist';
          const lbl = `${this._measName(meas, idx)}: ${this._formatMeasValue(meas)}`;
          ctx.strokeStyle = '#D97706';
          ctx.fillStyle = '#D97706';
          ctx.lineWidth = 2.5;
          ctx.font = '700 14px system-ui, sans-serif';
          if (t === 'dist') {
            const a = projectPoint(meas.p1, iso.mvp, vw, vh);
            const b = projectPoint(meas.p2, iso.mvp, vw, vh);
            if (!a || !b) return;
            const ax = 640 + a[0], ay = 520 + a[1];
            const bx = 640 + b[0], by = 520 + b[1];
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
            ctx.fillText(lbl, (ax + bx) / 2 + 6, (ay + by) / 2 - 6);
          } else if (t === 'diam') {
            const pts = (meas.pts || []).map((p) => projectPoint(p, iso.mvp, vw, vh)).filter(Boolean);
            const c = meas.center ? projectPoint(meas.center, iso.mvp, vw, vh) : null;
            if (!pts.length || !c) return;
            const cx = 640 + c[0], cy = 520 + c[1];
            for (const p of pts) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(640 + p[0], 520 + p[1]); ctx.stroke(); }
            ctx.fillText(lbl, cx + 6, cy - 6);
          } else if (t === 'area') {
            const pts = (meas.pts || []).map((p) => projectPoint(p, iso.mvp, vw, vh)).filter(Boolean);
            if (pts.length < 3) return;
            ctx.save();
            ctx.fillStyle = 'rgba(217,119,6,0.18)';
            ctx.beginPath();
            ctx.moveTo(640 + pts[0][0], 520 + pts[0][1]);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(640 + pts[i][0], 520 + pts[i][1]);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
            const cx = pts.reduce((s, p) => s + 640 + p[0], 0) / pts.length;
            const cy = pts.reduce((s, p) => s + 520 + p[1], 0) / pts.length;
            ctx.fillText(lbl, cx + 6, cy - 6);
          } else if (t === 'angle') {
            const pts = (meas.pts || []).map((p) => projectPoint(p, iso.mvp, vw, vh)).filter(Boolean);
            if (pts.length < 3) return;
            ctx.beginPath();
            ctx.moveTo(640 + pts[0][0], 520 + pts[0][1]);
            ctx.lineTo(640 + pts[1][0], 520 + pts[1][1]);
            ctx.lineTo(640 + pts[2][0], 520 + pts[2][1]);
            ctx.stroke();
            ctx.fillText(lbl, 640 + pts[1][0] + 6, 520 + pts[1][1] - 6);
          }
        });
      }

      // Right-hand info & title block
      const tx = 1230, tw = W - tx - 48;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx, 56, tw, H - 112);

      ctx.fillStyle = '#0F172A';
      ctx.font = '800 22px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('BambuSpool', tx + 18, 92);
      ctx.font = '600 15px system-ui, sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(this._fileName || '3D Model', tx + 18, 118, tw - 36);
      ctx.fillText(`${new Date().toLocaleDateString()} · ${this._t('pdf_unit')}`, tx + 18, 142);

      // Color swatch
      ctx.fillStyle = this._color;
      ctx.fillRect(tx + 18, 160, 28, 28);
      ctx.strokeStyle = '#0F172A';
      ctx.strokeRect(tx + 18, 160, 28, 28);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.fillText(this._color, tx + 56, 180);

      const sr = this.shadowRoot;
      const rows = [
        [this._t('dims'), sr.getElementById('v-dims')?.textContent || '—'],
        [sr.getElementById('k-time')?.textContent || this._t('est_time'), sr.getElementById('v-time')?.textContent || '—'],
        [this._t('volume'), sr.getElementById('v-vol')?.textContent || '—'],
        [this._t('est_weight'), sr.getElementById('v-weight')?.textContent || '—'],
        [this._t('est_cost'), sr.getElementById('v-cost')?.textContent || '—'],
        [this._t('triangles'), sr.getElementById('v-tri')?.textContent || '—'],
      ];
      let ry = 228;
      for (const [k, v] of rows) {
        ctx.fillStyle = '#64748B';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText(String(k).toUpperCase(), tx + 18, ry);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 16px system-ui, sans-serif';
        ctx.fillText(String(v), tx + 18, ry + 20, tw - 36);
        ry += 52;
      }

      if (this._measurements.length) {
        ry += 12;
        ctx.fillStyle = '#D97706';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.fillText(this._t('pdf_custom_meas'), tx + 18, ry);
        ry += 24;
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 15px system-ui, sans-serif';
        this._measurements.slice(0, 14).forEach((meas, idx) => {
          ctx.fillText(`${this._measName(meas, idx)}:  ${this._formatMeasValue(meas)}`, tx + 18, ry, tw - 36);
          ry += 24;
        });
      }

      const dataUrl = page.toDataURL('image/jpeg', 0.92);
      const binStr = atob(dataUrl.split(',')[1]);
      const jpegBytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) jpegBytes[i] = binStr.charCodeAt(i);
      const pdfBytes = buildPdfFromJpeg(jpegBytes, W, H);
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const base = (this._fileName || 'model').replace(/\.[^.]+$/, '');
      a.download = `${base}_technical_drawing.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
  }

  if (!customElements.get('spoolman-stl-viewer')) {
    customElements.define('spoolman-stl-viewer', SpoolmanStlViewer);
  }

  class SpoolmanStlViewerEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._config = {};
      this._hass = null;
      this._built = false;
    }

    setConfig(config) {
      this._config = { ...config };
      if (!this._built) this._build();
      else this._syncInputs();
    }

    set hass(hass) {
      this._hass = hass;
      if (this._built) this._refreshLabels();
    }

    _t(k) {
      const st = this._hass?.states || {};
      const pref =
        st['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        st['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        localStorage.getItem('bambuspool_lang') ||
        'auto';
      const raw =
        pref && pref !== 'auto'
          ? pref
          : String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      return VIEWER_I18N[raw]?.[k] || VIEWER_I18N.en[k] || k;
    }

    _build() {
      this._built = true;
      const sr = this.shadowRoot;
      sr.innerHTML = `
        <style>
          .ed { display: grid; gap: 12px; padding: 6px 0; font-family: inherit; }
          .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
          .row label { font-size: 13px; font-weight: 600; }
          .inp { width: 190px; height: 34px; padding: 0 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.38); background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; box-sizing: border-box; }
          input[type="color"] { width: 44px; height: 32px; padding: 0; border-radius: 8px; border: 1px solid rgba(148,163,184,0.38); background: transparent; cursor: pointer; }
        </style>
        <div class="ed">
          <div class="row"><label id="l-title" for="e-title"></label><input class="inp" id="e-title" type="text" /></div>
          <div class="row"><label id="l-color" for="e-color"></label><input id="e-color" type="color" /></div>
          <div class="row"><label id="l-infill" for="e-infill"></label><input class="inp" id="e-infill" type="number" min="5" max="100" step="5" /></div>
          <div class="row">
            <label id="l-layer" for="e-layer"></label>
            <select class="inp" id="e-layer">
              <option value="0.08">0.08 mm</option>
              <option value="0.12">0.12 mm</option>
              <option value="0.16">0.16 mm</option>
              <option value="0.20">0.20 mm</option>
              <option value="0.24">0.24 mm</option>
              <option value="0.28">0.28 mm</option>
            </select>
          </div>
          <div class="row">
            <label id="l-bed" for="e-bed"></label>
            <select class="inp" id="e-bed">
              <option value="180">180 mm (A1 Mini)</option>
              <option value="256">256 mm (A1 / P1 / X1 / X2D)</option>
              <option value="325">325 mm (H2D)</option>
            </select>
          </div>
          <div class="row"><label id="l-height" for="e-height"></label><input class="inp" id="e-height" type="number" min="240" max="900" step="10" /></div>
          <div class="row"><label id="l-grid" for="e-grid"></label><input id="e-grid" type="checkbox" /></div>
          <div class="row"><label id="l-wire" for="e-wire"></label><input id="e-wire" type="checkbox" /></div>
          <div class="row"><label id="l-spin" for="e-spin"></label><input id="e-spin" type="checkbox" /></div>
          <div class="row"><label id="l-stats" for="e-stats"></label><input id="e-stats" type="checkbox" /></div>
        </div>
      `;
      const emit = () => {
        const next = {
          ...this._config,
          type: 'custom:spoolman-stl-viewer',
          default_color: sr.getElementById('e-color').value || '#0D7377',
          default_infill: Number(sr.getElementById('e-infill').value || 15),
          default_layer_height: Number(sr.getElementById('e-layer').value || 0.2),
          bed_size: Number(sr.getElementById('e-bed').value || 256),
          height: Number(sr.getElementById('e-height').value || 470),
          show_grid: sr.getElementById('e-grid').checked,
          wireframe: sr.getElementById('e-wire').checked,
          auto_rotate: sr.getElementById('e-spin').checked,
          show_stats: sr.getElementById('e-stats').checked,
        };
        const t = sr.getElementById('e-title').value.trim();
        if (t) next.title = t;
        else delete next.title;
        this._config = next;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
      };
      sr.querySelectorAll('input, select').forEach((el) => el.addEventListener('change', emit));
      this._refreshLabels();
      this._syncInputs();
    }

    _refreshLabels() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const map = {
        'l-title': 'ed_title',
        'l-color': 'ed_color',
        'l-infill': 'ed_infill',
        'l-layer': 'ed_layer',
        'l-bed': 'ed_bed',
        'l-height': 'ed_height',
        'l-grid': 'ed_grid',
        'l-wire': 'ed_wire',
        'l-spin': 'ed_spin',
        'l-stats': 'ed_stats',
      };
      for (const [id, k] of Object.entries(map)) {
        const el = sr.getElementById(id);
        if (el) el.textContent = this._t(k);
      }
    }

    _syncInputs() {
      const sr = this.shadowRoot;
      if (!sr) return;
      sr.getElementById('e-title').value = this._config.title || '';
      sr.getElementById('e-color').value = normalizeHex(this._config.default_color || '#0D7377');
      sr.getElementById('e-infill').value = Number(this._config.default_infill ?? 15);
      sr.getElementById('e-layer').value = Number(this._config.default_layer_height ?? 0.2).toFixed(2);
      sr.getElementById('e-bed').value = String(this._config.bed_size ?? 256);
      sr.getElementById('e-height').value = Number(this._config.height ?? 470);
      sr.getElementById('e-grid').checked = this._config.show_grid !== false;
      sr.getElementById('e-wire').checked = this._config.wireframe === true;
      sr.getElementById('e-spin').checked = this._config.auto_rotate === true;
      sr.getElementById('e-stats').checked = this._config.show_stats !== false;
    }
  }

  if (!customElements.get('spoolman-stl-viewer-editor')) {
    customElements.define('spoolman-stl-viewer-editor', SpoolmanStlViewerEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'spoolman-stl-viewer')) {
    window.customCards.push({
      type: 'spoolman-stl-viewer',
      name: 'BambuSpool 3D Model Viewer',
      description: 'Local WebGL .STL / .3MF viewer with Spoolman filament colors and cost estimation.',
      preview: true,
    });
  }
})();
