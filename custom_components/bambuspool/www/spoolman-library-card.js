(() => {
  const LIB_I18N = {
    nl: {
      title: 'Spoolman Bibliotheek',
      loading: 'Laden...',
      refresh_tip: 'Ververs Spoolman (haalt wijzigingen, temperaturen en nieuwe spoelen op)',
      search_ph: 'Zoek op #ID, merk, filament, materiaal of tag...',
      all_mat: 'Alle materialen',
      st_all: 'Alle spoelen',
      st_ams: 'In AMS geladen',
      st_nonempty: 'Op voorraad (> 0 g)',
      st_low: 'Bijna leeg (< 100 g)',
      st_empty: 'Leeg (0 g)',
      st_nonfc: 'Zonder NFC-tag',
      st_arch: 'Gearchiveerd',
      sort_id_asc: 'ID (oplopend)',
      sort_id_desc: 'ID (aflopend)',
      sort_w_asc: 'Restgewicht (laag → hoog)',
      sort_w_desc: 'Restgewicht (hoog → laag)',
      sort_name: 'Merk / Filament (A → Z)',
      th_color: 'Kleur',
      th_vendor: 'Merk',
      th_mat: 'Materiaal',
      th_rem: 'Rest',
      unknown: 'Onbekend',
      spool: 'Spoel',
      archive_badge: 'Archief',
      empty_msg: 'Geen spoelen gevonden met deze zoek- of filterinstellingen.',
      open_tip: 'Open spoel in Spoolman',
      of: 'van',
      spools: 'spoelen',
      ed_title: 'Kaarttitel (optioneel)',
      ed_hide_arch: 'Gearchiveerde spoelen verbergen',
    },
    en: {
      title: 'Spoolman Library',
      loading: 'Loading...',
      refresh_tip: 'Refresh Spoolman (fetches changes, temperatures, and new spools)',
      search_ph: 'Search #ID, brand, filament, material or tag...',
      all_mat: 'All materials',
      st_all: 'All spools',
      st_ams: 'Loaded in AMS',
      st_nonempty: 'In stock (> 0 g)',
      st_low: 'Low stock (< 100 g)',
      st_empty: 'Empty (0 g)',
      st_nonfc: 'No NFC tag',
      st_arch: 'Archived',
      sort_id_asc: 'ID (ascending)',
      sort_id_desc: 'ID (descending)',
      sort_w_asc: 'Remaining (low → high)',
      sort_w_desc: 'Remaining (high → low)',
      sort_name: 'Brand / Filament (A → Z)',
      th_color: 'Color',
      th_vendor: 'Brand',
      th_mat: 'Material',
      th_rem: 'Left',
      unknown: 'Unknown',
      spool: 'Spool',
      archive_badge: 'Archive',
      empty_msg: 'No spools match the current search or filter settings.',
      open_tip: 'Open spool in Spoolman',
      of: 'of',
      spools: 'spools',
      ed_title: 'Card title (optional)',
      ed_hide_arch: 'Hide archived spools',
    },
    de: {
      title: 'Spoolman Bibliothek',
      loading: 'Laden...',
      refresh_tip: 'Spoolman aktualisieren',
      search_ph: 'Suche nach #ID, Marke, Filament, Material oder Tag...',
      all_mat: 'Alle Materialien',
      st_all: 'Alle Spulen',
      st_ams: 'Im AMS geladen',
      st_nonempty: 'Auf Lager (> 0 g)',
      st_low: 'Fast leer (< 100 g)',
      st_empty: 'Leer (0 g)',
      st_nonfc: 'Ohne NFC-Tag',
      st_arch: 'Archiviert',
      sort_id_asc: 'ID (aufsteigend)',
      sort_id_desc: 'ID (absteigend)',
      sort_w_asc: 'Restgewicht (niedrig → hoch)',
      sort_w_desc: 'Restgewicht (hoch → niedrig)',
      sort_name: 'Marke / Filament (A → Z)',
      th_color: 'Farbe',
      th_vendor: 'Marke',
      th_mat: 'Material',
      th_rem: 'Rest',
      unknown: 'Unbekannt',
      spool: 'Spule',
      archive_badge: 'Archiv',
      empty_msg: 'Keine Spulen mit diesen Filtereinstellungen gefunden.',
      open_tip: 'Spule in Spoolman öffnen',
      of: 'von',
      spools: 'Spulen',
      ed_title: 'Kartentitel (optional)',
      ed_hide_arch: 'Archivierte Spulen ausblenden',
    },
    fr: {
      title: 'Bibliothèque Spoolman',
      loading: 'Chargement...',
      refresh_tip: 'Actualiser Spoolman',
      search_ph: 'Rechercher #ID, marque, filament, matériau ou tag...',
      all_mat: 'Tous les matériaux',
      st_all: 'Toutes les bobines',
      st_ams: 'Chargées dans AMS',
      st_nonempty: 'En stock (> 0 g)',
      st_low: 'Stock bas (< 100 g)',
      st_empty: 'Vide (0 g)',
      st_nonfc: 'Sans tag NFC',
      st_arch: 'Archivées',
      sort_id_asc: 'ID (croissant)',
      sort_id_desc: 'ID (décroissant)',
      sort_w_asc: 'Poids restant (bas → haut)',
      sort_w_desc: 'Poids restant (haut → bas)',
      sort_name: 'Marque / Filament (A → Z)',
      th_color: 'Couleur',
      th_vendor: 'Marque',
      th_mat: 'Matériau',
      th_rem: 'Reste',
      unknown: 'Inconnu',
      spool: 'Bobine',
      archive_badge: 'Archive',
      empty_msg: 'Aucune bobine trouvée.',
      open_tip: 'Ouvrir dans Spoolman',
      of: 'sur',
      spools: 'bobines',
      ed_title: 'Titre de la carte (optionnel)',
      ed_hide_arch: 'Masquer les bobines archivées',
    },
    es: {
      title: 'Biblioteca Spoolman',
      loading: 'Cargando...',
      refresh_tip: 'Actualizar Spoolman (obtiene cambios, temperaturas y bobinas nuevas)',
      search_ph: 'Buscar #ID, marca, filamento, material o etiqueta...',
      all_mat: 'Todos los materiales',
      st_all: 'Todas las bobinas',
      st_ams: 'Cargadas en AMS',
      st_nonempty: 'En stock (> 0 g)',
      st_low: 'Stock bajo (< 100 g)',
      st_empty: 'Vacío (0 g)',
      st_nonfc: 'Sin etiqueta NFC',
      st_arch: 'Archivadas',
      sort_id_asc: 'ID (ascendente)',
      sort_id_desc: 'ID (descendente)',
      sort_w_asc: 'Restante (menor → mayor)',
      sort_w_desc: 'Restante (mayor → menor)',
      sort_name: 'Marca / Filamento (A → Z)',
      th_color: 'Color',
      th_vendor: 'Marca',
      th_mat: 'Material',
      th_rem: 'Restante',
      unknown: 'Desconocido',
      spool: 'Bobina',
      archive_badge: 'Archivo',
      empty_msg: 'No hay bobinas que coincidan con la búsqueda o filtros.',
      open_tip: 'Abrir bobina en Spoolman',
      of: 'de',
      spools: 'bobinas',
      ed_title: 'Título de la tarjeta (opcional)',
      ed_hide_arch: 'Ocultar bobinas archivadas',
    },
    it: {
      title: 'Libreria Spoolman',
      loading: 'Caricamento...',
      refresh_tip: 'Aggiorna Spoolman (recupera modifiche, temperature e nuove bobine)',
      search_ph: 'Cerca #ID, marca, filamento, materiale o tag...',
      all_mat: 'Tutti i materiali',
      st_all: 'Tutte le bobine',
      st_ams: 'Caricate in AMS',
      st_nonempty: 'Disponibili (> 0 g)',
      st_low: 'Scorta bassa (< 100 g)',
      st_empty: 'Vuote (0 g)',
      st_nonfc: 'Senza tag NFC',
      st_arch: 'Archiviate',
      sort_id_asc: 'ID (crescente)',
      sort_id_desc: 'ID (decrescente)',
      sort_w_asc: 'Residuo (basso → alto)',
      sort_w_desc: 'Residuo (alto → basso)',
      sort_name: 'Marca / Filamento (A → Z)',
      th_color: 'Colore',
      th_vendor: 'Marca',
      th_mat: 'Materiale',
      th_rem: 'Residuo',
      unknown: 'Sconosciuto',
      spool: 'Bobina',
      archive_badge: 'Archivio',
      empty_msg: 'Nessuna bobina corrisponde ai filtri attuali.',
      open_tip: 'Apri bobina in Spoolman',
      of: 'di',
      spools: 'bobine',
      ed_title: 'Titolo scheda (opzionale)',
      ed_hide_arch: 'Nascondi bobine archiviate',
    },
    pl: {
      title: 'Biblioteka Spoolman',
      loading: 'Ładowanie...',
      refresh_tip: 'Odśwież Spoolman (pobiera zmiany, temperatury i nowe szpule)',
      search_ph: 'Szukaj #ID, marki, filamentu, materiału lub tagu...',
      all_mat: 'Wszystkie materiały',
      st_all: 'Wszystkie szpule',
      st_ams: 'Załadowane w AMS',
      st_nonempty: 'Na stanie (> 0 g)',
      st_low: 'Niski stan (< 100 g)',
      st_empty: 'Puste (0 g)',
      st_nonfc: 'Bez tagu NFC',
      st_arch: 'Zarchiwizowane',
      sort_id_asc: 'ID (rosnąco)',
      sort_id_desc: 'ID (malejąco)',
      sort_w_asc: 'Pozostało (rosnąco)',
      sort_w_desc: 'Pozostało (malejąco)',
      sort_name: 'Marka / Filament (A → Z)',
      th_color: 'Kolor',
      th_vendor: 'Marka',
      th_mat: 'Materiał',
      th_rem: 'Pozostało',
      unknown: 'Nieznany',
      spool: 'Szpula',
      archive_badge: 'Archiwum',
      empty_msg: 'Brak szpul pasujących do wybranych filtrów.',
      open_tip: 'Otwórz szpulę w Spoolman',
      of: 'z',
      spools: 'szpul',
      ed_title: 'Tytuł karty (opcjonalnie)',
      ed_hide_arch: 'Ukryj zarchiwizowane szpule',
    },
    pt: {
      title: 'Biblioteca Spoolman',
      loading: 'Carregando...',
      refresh_tip: 'Atualizar Spoolman (busca alterações, temperaturas e novas bobinas)',
      search_ph: 'Buscar #ID, marca, filamento, material ou tag...',
      all_mat: 'Todos os materiais',
      st_all: 'Todas as bobinas',
      st_ams: 'Carregadas no AMS',
      st_nonempty: 'Em estoque (> 0 g)',
      st_low: 'Estoque baixo (< 100 g)',
      st_empty: 'Vazia (0 g)',
      st_nonfc: 'Sem tag NFC',
      st_arch: 'Arquivadas',
      sort_id_asc: 'ID (crescente)',
      sort_id_desc: 'ID (decrescente)',
      sort_w_asc: 'Restante (menor → maior)',
      sort_w_desc: 'Restante (maior → menor)',
      sort_name: 'Marca / Filamento (A → Z)',
      th_color: 'Cor',
      th_vendor: 'Marca',
      th_mat: 'Material',
      th_rem: 'Restante',
      unknown: 'Desconhecido',
      spool: 'Bobina',
      archive_badge: 'Arquivo',
      empty_msg: 'Nenhuma bobina corresponde aos filtros atuais.',
      open_tip: 'Abrir bobina no Spoolman',
      of: 'de',
      spools: 'bobinas',
      ed_title: 'Título do cartão (opcional)',
      ed_hide_arch: 'Ocultar bobinas arquivadas',
    },
    cs: {
      title: 'Knihovna Spoolman',
      loading: 'Načítání...',
      refresh_tip: 'Obnovit Spoolman (načte změny, teploty a nové cívky)',
      search_ph: 'Hledat #ID, značku, filament, materiál nebo štítek...',
      all_mat: 'Všechny materiály',
      st_all: 'Všechny cívky',
      st_ams: 'Vloženo v AMS',
      st_nonempty: 'Skladem (> 0 g)',
      st_low: 'Málo zásob (< 100 g)',
      st_empty: 'Prázdné (0 g)',
      st_nonfc: 'Bez NFC štítku',
      st_arch: 'Archivováno',
      sort_id_asc: 'ID (vzestupně)',
      sort_id_desc: 'ID (sestupně)',
      sort_w_asc: 'Zbývá (nejméně → nejvíce)',
      sort_w_desc: 'Zbývá (nejvíce → nejméně)',
      sort_name: 'Značka / Filament (A → Z)',
      th_color: 'Barva',
      th_vendor: 'Značka',
      th_mat: 'Materiál',
      th_rem: 'Zbývá',
      unknown: 'Neznámý',
      spool: 'Cívka',
      archive_badge: 'Archiv',
      empty_msg: 'Aktuálnímu hledání nebo filtru neodpovídají žádné cívky.',
      open_tip: 'Otevřít cívku ve Spoolman',
      of: 'z',
      spools: 'cívek',
      ed_title: 'Název karty (volitelné)',
      ed_hide_arch: 'Skrýt archivované cívky',
    },
    zh: {
      title: 'Spoolman 耗材库',
      loading: '加载中...',
      refresh_tip: '刷新 Spoolman（获取变更、温度和新料盘）',
      search_ph: '搜索 #ID、品牌、耗材、材料或标签...',
      all_mat: '所有材料',
      st_all: '全部料盘',
      st_ams: '已装入 AMS',
      st_nonempty: '有库存 (> 0 g)',
      st_low: '低余量 (< 100 g)',
      st_empty: '已空 (0 g)',
      st_nonfc: '无 NFC 标签',
      st_arch: '已归档',
      sort_id_asc: 'ID（升序）',
      sort_id_desc: 'ID（降序）',
      sort_w_asc: '剩余量（低 → 高）',
      sort_w_desc: '剩余量（高 → 低）',
      sort_name: '品牌 / 耗材 (A → Z)',
      th_color: '颜色',
      th_vendor: '品牌',
      th_mat: '材料',
      th_rem: '剩余',
      unknown: '未知',
      spool: '料盘',
      archive_badge: '已归档',
      empty_msg: '没有符合当前搜索或筛选条件的料盘。',
      open_tip: '在 Spoolman 中打开料盘',
      of: '/',
      spools: '个料盘',
      ed_title: '卡片标题（可选）',
      ed_hide_arch: '隐藏已归档料盘',
    },
    sv: {
      title: 'Spoolman-bibliotek',
      loading: 'Läser in...',
      refresh_tip: 'Uppdatera Spoolman (hämtar ändringar, temperaturer och nya spolar)',
      search_ph: 'Sök #ID, märke, filament, material eller tagg...',
      all_mat: 'Alla material',
      st_all: 'Alla spolar',
      st_ams: 'Laddad i AMS',
      st_nonempty: 'I lager (> 0 g)',
      st_low: 'Lågt lager (< 100 g)',
      st_empty: 'Tom (0 g)',
      st_nonfc: 'Utan NFC-tagg',
      st_arch: 'Arkiverade',
      sort_id_asc: 'ID (stigande)',
      sort_id_desc: 'ID (fallande)',
      sort_w_asc: 'Återstående (låg → hög)',
      sort_w_desc: 'Återstående (hög → låg)',
      sort_name: 'Märke / Filament (A → Z)',
      th_color: 'Färg',
      th_vendor: 'Märke',
      th_mat: 'Material',
      th_rem: 'Kvar',
      unknown: 'Okänd',
      spool: 'Spole',
      archive_badge: 'Arkiv',
      empty_msg: 'Inga spolar matchar nuvarande sökning eller filter.',
      open_tip: 'Öppna spole i Spoolman',
      of: 'av',
      spools: 'spolar',
      ed_title: 'Korttitel (valfri)',
      ed_hide_arch: 'Dölj arkiverade spolar',
    },
    tr: {
      title: 'Spoolman Kütüphanesi',
      loading: 'Yükleniyor...',
      refresh_tip: 'Spoolman’ı yenile (değişiklikleri, sıcaklıkları ve yeni makaraları alır)',
      search_ph: '#ID, marka, filament, malzeme veya etiket ara...',
      all_mat: 'Tüm malzemeler',
      st_all: 'Tüm makaralar',
      st_ams: 'AMS’de yüklü',
      st_nonempty: 'Stokta (> 0 g)',
      st_low: 'Düşük stok (< 100 g)',
      st_empty: 'Boş (0 g)',
      st_nonfc: 'NFC etiketi yok',
      st_arch: 'Arşivlendi',
      sort_id_asc: 'ID (artan)',
      sort_id_desc: 'ID (azalan)',
      sort_w_asc: 'Kalan (az → çok)',
      sort_w_desc: 'Kalan (çok → az)',
      sort_name: 'Marka / Filament (A → Z)',
      th_color: 'Renk',
      th_vendor: 'Marka',
      th_mat: 'Malzeme',
      th_rem: 'Kalan',
      unknown: 'Bilinmiyor',
      spool: 'Makara',
      archive_badge: 'Arşiv',
      empty_msg: 'Mevcut arama veya filtrelere uyan makara bulunamadı.',
      open_tip: 'Makarayı Spoolman’da aç',
      of: '/',
      spools: 'makara',
      ed_title: 'Kart başlığı (isteğe bağlı)',
      ed_hide_arch: 'Arşivlenmiş makaraları gizle',
    },
  };

  const ADD_I18N = {
    nl: {
      add_btn: 'Nieuw filament / spoel',
      add_title: 'Nieuw filament / spoel toevoegen',
      src_ams: 'Uit AMS-slot',
      src_ext: 'Spoolman DB',
      src_existing: 'Bestaand filament',
      src_manual: 'Handmatig',
      ams_pick_lbl: 'Kies een bezet AMS-slot',
      ams_none: 'Geen gevulde AMS-slots gevonden.',
      ams_rfid_hint: 'Gegevens overgenomen uit AMS-sensor',
      ext_search_ph: 'Zoek in Spoolman database (bijv. Bambu Lab PLA, Polymaker)...',
      ext_none: 'Geen resultaten gevonden (of External DB niet beschikbaar).',
      existing_lbl: 'Kies bestaand Spoolman filament',
      vendor_lbl: 'Merk (Vendor)',
      vendor_new_ph: 'Of typ een nieuw merk...',
      name_lbl: 'Filamentnaam',
      mat_lbl: 'Materiaal',
      color_lbl: 'Kleur',
      density_lbl: 'Dichtheid (g/cm³)',
      diam_lbl: 'Diameter (mm)',
      weight_lbl: 'Netto gewicht (g)',
      tare_lbl: 'Spoelgewicht / tare (g)',
      rem_lbl: 'Restgewicht (g)',
      price_lbl: 'Prijs',
      noz_temp_lbl: 'Nozzle temp (°C)',
      bed_temp_lbl: 'Bed temp (°C)',
      count_lbl: 'Aantal spoelen',
      loc_lbl: 'Locatie (optioneel)',
      note_lbl: 'Opmerking (optioneel)',
      assign_lbl: 'Direct toewijzen aan AMS-slot',
      assign_none: 'Niet direct toewijzen',
      cancel: 'Annuleren',
      save_spool: 'Opslaan in Spoolman',
      saving: 'Opslaan...',
      cat_loading: 'Spoolman catalogus laden...',
      err_fill: 'Vul minimaal een filamentnaam en materiaal in (of kies een bestaand filament).',
      ok_created: 'Toegevoegd in Spoolman',
    },
    en: {
      add_btn: 'New filament / spool',
      add_title: 'Add new filament / spool',
      src_ams: 'From AMS slot',
      src_ext: 'Spoolman DB',
      src_existing: 'Existing filament',
      src_manual: 'Manual',
      ams_pick_lbl: 'Select a loaded AMS slot',
      ams_none: 'No loaded AMS slots found.',
      ams_rfid_hint: 'Pre-filled from AMS sensor',
      ext_search_ph: 'Search Spoolman database (e.g. Bambu Lab PLA, Polymaker)...',
      ext_none: 'No results found (or External DB unavailable).',
      existing_lbl: 'Select existing Spoolman filament',
      vendor_lbl: 'Brand (Vendor)',
      vendor_new_ph: 'Or type a new brand...',
      name_lbl: 'Filament name',
      mat_lbl: 'Material',
      color_lbl: 'Color',
      density_lbl: 'Density (g/cm³)',
      diam_lbl: 'Diameter (mm)',
      weight_lbl: 'Net weight (g)',
      tare_lbl: 'Spool tare weight (g)',
      rem_lbl: 'Remaining weight (g)',
      price_lbl: 'Price',
      noz_temp_lbl: 'Nozzle temp (°C)',
      bed_temp_lbl: 'Bed temp (°C)',
      count_lbl: 'Number of spools',
      loc_lbl: 'Location (optional)',
      note_lbl: 'Comment (optional)',
      assign_lbl: 'Assign directly to AMS slot',
      assign_none: 'Do not assign yet',
      cancel: 'Cancel',
      save_spool: 'Save to Spoolman',
      saving: 'Saving...',
      cat_loading: 'Loading Spoolman catalog...',
      err_fill: 'Please enter a filament name and material (or select an existing filament).',
      ok_created: 'Created in Spoolman',
    },
    de: {
      add_btn: 'Neues Filament / Spule',
      add_title: 'Neues Filament / Spule hinzufügen',
      src_ams: 'Aus AMS-Slot',
      src_ext: 'Spoolman-DB',
      src_existing: 'Vorhandenes Filament',
      src_manual: 'Manuell',
      ams_pick_lbl: 'Belegten AMS-Slot wählen',
      ams_none: 'Keine belegten AMS-Slots gefunden.',
      ams_rfid_hint: 'Aus AMS-Sensor übernommen',
      ext_search_ph: 'Spoolman-Datenbank durchsuchen (z. B. Bambu Lab PLA)...',
      ext_none: 'Keine Ergebnisse gefunden.',
      existing_lbl: 'Vorhandenes Spoolman-Filament wählen',
      vendor_lbl: 'Marke (Hersteller)',
      vendor_new_ph: 'Oder neue Marke eingeben...',
      name_lbl: 'Filamentname',
      mat_lbl: 'Material',
      color_lbl: 'Farbe',
      density_lbl: 'Dichte (g/cm³)',
      diam_lbl: 'Durchmesser (mm)',
      weight_lbl: 'Nettogewicht (g)',
      tare_lbl: 'Leergewicht / Tara (g)',
      rem_lbl: 'Restgewicht (g)',
      price_lbl: 'Preis',
      noz_temp_lbl: 'Düsentemp. (°C)',
      bed_temp_lbl: 'Betttemp. (°C)',
      count_lbl: 'Anzahl Spulen',
      loc_lbl: 'Standort (optional)',
      note_lbl: 'Kommentar (optional)',
      assign_lbl: 'Direkt einem AMS-Slot zuweisen',
      assign_none: 'Noch nicht zuweisen',
      cancel: 'Abbrechen',
      save_spool: 'In Spoolman speichern',
      saving: 'Speichern...',
      cat_loading: 'Spoolman-Katalog wird geladen...',
      err_fill: 'Bitte Filamentname und Material angeben (oder vorhandenes Filament wählen).',
      ok_created: 'In Spoolman erstellt',
    },
    fr: {
      add_btn: 'Nouveau filament / bobine',
      add_title: 'Ajouter un filament / une bobine',
      src_ams: 'Depuis un slot AMS',
      src_ext: 'Base Spoolman',
      src_existing: 'Filament existant',
      src_manual: 'Manuel',
      ams_pick_lbl: 'Choisir un slot AMS occupé',
      ams_none: 'Aucun slot AMS occupé trouvé.',
      ams_rfid_hint: 'Pré-rempli depuis le capteur AMS',
      ext_search_ph: 'Rechercher dans Spoolman (ex. Bambu Lab PLA)...',
      ext_none: 'Aucun résultat trouvé.',
      existing_lbl: 'Choisir un filament Spoolman existant',
      vendor_lbl: 'Marque (Fournisseur)',
      vendor_new_ph: 'Ou saisir une nouvelle marque...',
      name_lbl: 'Nom du filament',
      mat_lbl: 'Matériau',
      color_lbl: 'Couleur',
      density_lbl: 'Densité (g/cm³)',
      diam_lbl: 'Diamètre (mm)',
      weight_lbl: 'Poids net (g)',
      tare_lbl: 'Tare bobine (g)',
      rem_lbl: 'Poids restant (g)',
      price_lbl: 'Prix',
      noz_temp_lbl: 'Temp. buse (°C)',
      bed_temp_lbl: 'Temp. plateau (°C)',
      count_lbl: 'Nombre de bobines',
      loc_lbl: 'Emplacement (optionnel)',
      note_lbl: 'Commentaire (optionnel)',
      assign_lbl: 'Assigner directement à un slot AMS',
      assign_none: 'Ne pas assigner maintenant',
      cancel: 'Annuler',
      save_spool: 'Enregistrer dans Spoolman',
      saving: 'Enregistrement...',
      cat_loading: 'Chargement du catalogue Spoolman...',
      err_fill: 'Veuillez indiquer un nom et un matériau (ou choisir un filament existant).',
      ok_created: 'Créé dans Spoolman',
    },
    es: {
      add_btn: 'Nuevo filamento / bobina',
      add_title: 'Añadir nuevo filamento / bobina',
      src_ams: 'Desde ranura AMS',
      src_ext: 'BD Spoolman',
      src_existing: 'Filamento existente',
      src_manual: 'Manual',
      ams_pick_lbl: 'Selecciona una ranura AMS cargada',
      ams_none: 'No se encontraron ranuras AMS cargadas.',
      ams_rfid_hint: 'Rellenado desde el sensor AMS',
      ext_search_ph: 'Buscar en Spoolman (ej. Bambu Lab PLA)...',
      ext_none: 'Sin resultados.',
      existing_lbl: 'Seleccionar filamento Spoolman existente',
      vendor_lbl: 'Marca (Proveedor)',
      vendor_new_ph: 'O escribe una marca nueva...',
      name_lbl: 'Nombre del filamento',
      mat_lbl: 'Material',
      color_lbl: 'Color',
      density_lbl: 'Densidad (g/cm³)',
      diam_lbl: 'Diámetro (mm)',
      weight_lbl: 'Peso neto (g)',
      tare_lbl: 'Tara bobina (g)',
      rem_lbl: 'Peso restante (g)',
      price_lbl: 'Precio',
      noz_temp_lbl: 'Temp. boquilla (°C)',
      bed_temp_lbl: 'Temp. cama (°C)',
      count_lbl: 'Número de bobinas',
      loc_lbl: 'Ubicación (opcional)',
      note_lbl: 'Comentario (opcional)',
      assign_lbl: 'Asignar directamente a ranura AMS',
      assign_none: 'No asignar todavía',
      cancel: 'Cancelar',
      save_spool: 'Guardar en Spoolman',
      saving: 'Guardando...',
      cat_loading: 'Cargando catálogo de Spoolman...',
      err_fill: 'Introduce un nombre y material (o selecciona un filamento existente).',
      ok_created: 'Creado en Spoolman',
    },
    it: {
      add_btn: 'Nuovo filamento / bobina',
      add_title: 'Aggiungi nuovo filamento / bobina',
      src_ams: 'Da slot AMS',
      src_ext: 'DB Spoolman',
      src_existing: 'Filamento esistente',
      src_manual: 'Manuale',
      ams_pick_lbl: 'Seleziona uno slot AMS carico',
      ams_none: 'Nessuno slot AMS carico trovato.',
      ams_rfid_hint: 'Precompilato dal sensore AMS',
      ext_search_ph: 'Cerca nel database Spoolman (es. Bambu Lab PLA)...',
      ext_none: 'Nessun risultato trovato.',
      existing_lbl: 'Seleziona filamento Spoolman esistente',
      vendor_lbl: 'Marca (Fornitore)',
      vendor_new_ph: 'Oppure scrivi una nuova marca...',
      name_lbl: 'Nome filamento',
      mat_lbl: 'Materiale',
      color_lbl: 'Colore',
      density_lbl: 'Densità (g/cm³)',
      diam_lbl: 'Diametro (mm)',
      weight_lbl: 'Peso netto (g)',
      tare_lbl: 'Tara bobina (g)',
      rem_lbl: 'Peso rimanente (g)',
      price_lbl: 'Prezzo',
      noz_temp_lbl: 'Temp. ugello (°C)',
      bed_temp_lbl: 'Temp. piatto (°C)',
      count_lbl: 'Numero di bobine',
      loc_lbl: 'Posizione (opzionale)',
      note_lbl: 'Nota (opzionale)',
      assign_lbl: 'Assegna direttamente allo slot AMS',
      assign_none: 'Non assegnare ora',
      cancel: 'Annulla',
      save_spool: 'Salva in Spoolman',
      saving: 'Salvataggio...',
      cat_loading: 'Caricamento catalogo Spoolman...',
      err_fill: 'Inserisci nome e materiale (o seleziona un filamento esistente).',
      ok_created: 'Creato in Spoolman',
    },
    pl: {
      add_btn: 'Nowy filament / szpula',
      add_title: 'Dodaj nowy filament / szpulę',
      src_ams: 'Ze slotu AMS',
      src_ext: 'Baza Spoolman',
      src_existing: 'Istniejący filament',
      src_manual: 'Ręcznie',
      ams_pick_lbl: 'Wybierz załadowany slot AMS',
      ams_none: 'Nie znaleziono załadowanych slotów AMS.',
      ams_rfid_hint: 'Wypełniono z czujnika AMS',
      ext_search_ph: 'Szukaj w bazie Spoolman (np. Bambu Lab PLA)...',
      ext_none: 'Brak wyników.',
      existing_lbl: 'Wybierz istniejący filament Spoolman',
      vendor_lbl: 'Marka (Producent)',
      vendor_new_ph: 'Lub wpisz nową markę...',
      name_lbl: 'Nazwa filamentu',
      mat_lbl: 'Materiał',
      color_lbl: 'Kolor',
      density_lbl: 'Gęstość (g/cm³)',
      diam_lbl: 'Średnica (mm)',
      weight_lbl: 'Waga netto (g)',
      tare_lbl: 'Tara szpuli (g)',
      rem_lbl: 'Pozostała waga (g)',
      price_lbl: 'Cena',
      noz_temp_lbl: 'Temp. dyszy (°C)',
      bed_temp_lbl: 'Temp. stołu (°C)',
      count_lbl: 'Liczba szpul',
      loc_lbl: 'Lokalizacja (opcjonalnie)',
      note_lbl: 'Komentarz (opcjonalnie)',
      assign_lbl: 'Przypisz od razu do slotu AMS',
      assign_none: 'Nie przypisuj teraz',
      cancel: 'Anuluj',
      save_spool: 'Zapisz w Spoolman',
      saving: 'Zapisywanie...',
      cat_loading: 'Ładowanie katalogu Spoolman...',
      err_fill: 'Podaj nazwę i materiał (lub wybierz istniejący filament).',
      ok_created: 'Utworzono w Spoolman',
    },
    pt: {
      add_btn: 'Novo filamento / bobina',
      add_title: 'Adicionar novo filamento / bobina',
      src_ams: 'Do slot AMS',
      src_ext: 'BD Spoolman',
      src_existing: 'Filamento existente',
      src_manual: 'Manual',
      ams_pick_lbl: 'Selecionar um slot AMS carregado',
      ams_none: 'Nenhum slot AMS carregado encontrado.',
      ams_rfid_hint: 'Preenchido pelo sensor AMS',
      ext_search_ph: 'Pesquisar na base Spoolman (ex. Bambu Lab PLA)...',
      ext_none: 'Sem resultados.',
      existing_lbl: 'Selecionar filamento Spoolman existente',
      vendor_lbl: 'Marca (Fabricante)',
      vendor_new_ph: 'Ou digite uma nova marca...',
      name_lbl: 'Nome do filamento',
      mat_lbl: 'Material',
      color_lbl: 'Cor',
      density_lbl: 'Densidade (g/cm³)',
      diam_lbl: 'Diâmetro (mm)',
      weight_lbl: 'Peso líquido (g)',
      tare_lbl: 'Tara da bobina (g)',
      rem_lbl: 'Peso restante (g)',
      price_lbl: 'Preço',
      noz_temp_lbl: 'Temp. bico (°C)',
      bed_temp_lbl: 'Temp. mesa (°C)',
      count_lbl: 'Número de bobinas',
      loc_lbl: 'Localização (opcional)',
      note_lbl: 'Comentário (opcional)',
      assign_lbl: 'Atribuir diretamente ao slot AMS',
      assign_none: 'Não atribuir ainda',
      cancel: 'Cancelar',
      save_spool: 'Guardar no Spoolman',
      saving: 'A guardar...',
      cat_loading: 'A carregar catálogo Spoolman...',
      err_fill: 'Indique nome e material (ou selecione um filamento existente).',
      ok_created: 'Criado no Spoolman',
    },
    cs: {
      add_btn: 'Nový filament / cívka',
      add_title: 'Přidat nový filament / cívku',
      src_ams: 'Ze slotu AMS',
      src_ext: 'Databáze Spoolman',
      src_existing: 'Existující filament',
      src_manual: 'Ručně',
      ams_pick_lbl: 'Vyberte obsazený slot AMS',
      ams_none: 'Nenalezen žádný obsazený slot AMS.',
      ams_rfid_hint: 'Předvyplněno ze senzoru AMS',
      ext_search_ph: 'Hledat v databázi Spoolman (např. Bambu Lab PLA)...',
      ext_none: 'Žádné výsledky.',
      existing_lbl: 'Vybrat existující filament Spoolman',
      vendor_lbl: 'Značka (Výrobce)',
      vendor_new_ph: 'Nebo zadejte novou značku...',
      name_lbl: 'Název filamentu',
      mat_lbl: 'Materiál',
      color_lbl: 'Barva',
      density_lbl: 'Hustota (g/cm³)',
      diam_lbl: 'Průměr (mm)',
      weight_lbl: 'Čistá hmotnost (g)',
      tare_lbl: 'Tára cívky (g)',
      rem_lbl: 'Zbývající hmotnost (g)',
      price_lbl: 'Cena',
      noz_temp_lbl: 'Tepl. trysky (°C)',
      bed_temp_lbl: 'Tepl. podložky (°C)',
      count_lbl: 'Počet cívek',
      loc_lbl: 'Umístění (volitelné)',
      note_lbl: 'Poznámka (volitelné)',
      assign_lbl: 'Přiřadit rovnou do slotu AMS',
      assign_none: 'Zatím nepřiřazovat',
      cancel: 'Zrušit',
      save_spool: 'Uložit do Spoolman',
      saving: 'Ukládání...',
      cat_loading: 'Načítání katalogu Spoolman...',
      err_fill: 'Zadejte název a materiál (nebo vyberte existující filament).',
      ok_created: 'Vytvořeno ve Spoolman',
    },
    zh: {
      add_btn: '新增耗材 / 料盘',
      add_title: '添加新耗材 / 料盘',
      src_ams: '从 AMS 槽位读取',
      src_ext: 'Spoolman 数据库',
      src_existing: '已有耗材',
      src_manual: '手动填写',
      ams_pick_lbl: '选择已装入的 AMS 槽位',
      ams_none: '未发现已装入的 AMS 槽位。',
      ams_rfid_hint: '已从 AMS 传感器预填',
      ext_search_ph: '搜索 Spoolman 数据库（如 Bambu Lab PLA）...',
      ext_none: '未找到结果。',
      existing_lbl: '选择已有 Spoolman 耗材',
      vendor_lbl: '品牌 (厂商)',
      vendor_new_ph: '或输入新品牌...',
      name_lbl: '耗材名称',
      mat_lbl: '材质',
      color_lbl: '颜色',
      density_lbl: '密度 (g/cm³)',
      diam_lbl: '线径 (mm)',
      weight_lbl: '净重 (g)',
      tare_lbl: '空盘重 (g)',
      rem_lbl: '剩余重量 (g)',
      price_lbl: '价格',
      noz_temp_lbl: '喷嘴温度 (°C)',
      bed_temp_lbl: '热床温度 (°C)',
      count_lbl: '料盘数量',
      loc_lbl: '存放位置（可选）',
      note_lbl: '备注（可选）',
      assign_lbl: '直接分配到 AMS 槽位',
      assign_none: '暂不分配',
      cancel: '取消',
      save_spool: '保存到 Spoolman',
      saving: '正在保存...',
      cat_loading: '正在加载 Spoolman 目录...',
      err_fill: '请填写耗材名称和材质（或选择已有耗材）。',
      ok_created: '已在 Spoolman 中创建',
    },
    sv: {
      add_btn: 'Nytt filament / spole',
      add_title: 'Lägg till nytt filament / spole',
      src_ams: 'Från AMS-fack',
      src_ext: 'Spoolman DB',
      src_existing: 'Befintligt filament',
      src_manual: 'Manuellt',
      ams_pick_lbl: 'Välj ett laddat AMS-fack',
      ams_none: 'Inga laddade AMS-fack hittades.',
      ams_rfid_hint: 'Förifylld från AMS-sensor',
      ext_search_ph: 'Sök i Spoolman-databas (t.ex. Bambu Lab PLA)...',
      ext_none: 'Inga resultat hittades.',
      existing_lbl: 'Välj befintligt Spoolman-filament',
      vendor_lbl: 'Märke (Tillverkare)',
      vendor_new_ph: 'Eller ange nytt märke...',
      name_lbl: 'Filamentnamn',
      mat_lbl: 'Material',
      color_lbl: 'Färg',
      density_lbl: 'Densitet (g/cm³)',
      diam_lbl: 'Diameter (mm)',
      weight_lbl: 'Nettovikt (g)',
      tare_lbl: 'Spolens taravikt (g)',
      rem_lbl: 'Återstående vikt (g)',
      price_lbl: 'Pris',
      noz_temp_lbl: 'Munstyckstemp. (°C)',
      bed_temp_lbl: 'Bäddtemp. (°C)',
      count_lbl: 'Antal spolar',
      loc_lbl: 'Plats (valfritt)',
      note_lbl: 'Kommentar (valfritt)',
      assign_lbl: 'Tilldela direkt till AMS-fack',
      assign_none: 'Tilldela inte ännu',
      cancel: 'Avbryt',
      save_spool: 'Spara i Spoolman',
      saving: 'Sparar...',
      cat_loading: 'Laddar Spoolman-katalog...',
      err_fill: 'Ange filamentnamn och material (eller välj befintligt filament).',
      ok_created: 'Skapad i Spoolman',
    },
    tr: {
      add_btn: 'Yeni filament / makara',
      add_title: 'Yeni filament / makara ekle',
      src_ams: 'AMS yuvasından',
      src_ext: 'Spoolman VT',
      src_existing: 'Mevcut filament',
      src_manual: 'Manuel',
      ams_pick_lbl: 'Dolu bir AMS yuvası seçin',
      ams_none: 'Dolu AMS yuvası bulunamadı.',
      ams_rfid_hint: 'AMS sensöründen dolduruldu',
      ext_search_ph: 'Spoolman veritabanında ara (örn. Bambu Lab PLA)...',
      ext_none: 'Sonuç bulunamadı.',
      existing_lbl: 'Mevcut Spoolman filamentini seçin',
      vendor_lbl: 'Marka (Üretici)',
      vendor_new_ph: 'Veya yeni marka yazın...',
      name_lbl: 'Filament adı',
      mat_lbl: 'Malzeme',
      color_lbl: 'Renk',
      density_lbl: 'Yoğunluk (g/cm³)',
      diam_lbl: 'Çap (mm)',
      weight_lbl: 'Net ağırlık (g)',
      tare_lbl: 'Makara darası (g)',
      rem_lbl: 'Kalan ağırlık (g)',
      price_lbl: 'Fiyat',
      noz_temp_lbl: 'Nozül sıcaklığı (°C)',
      bed_temp_lbl: 'Tabla sıcaklığı (°C)',
      count_lbl: 'Makara sayısı',
      loc_lbl: 'Konum (isteğe bağlı)',
      note_lbl: 'Not (isteğe bağlı)',
      assign_lbl: 'Doğrudan AMS yuvasına ata',
      assign_none: 'Henüz atama',
      cancel: 'İptal',
      save_spool: 'Spoolman’a kaydet',
      saving: 'Kaydediliyor...',
      cat_loading: 'Spoolman kataloğu yükleniyor...',
      err_fill: 'Lütfen filament adı ve malzeme girin (veya mevcut bir filament seçin).',
      ok_created: 'Spoolman’da oluşturuldu',
    },
  };
  for (const _k of Object.keys(ADD_I18N)) {
    if (LIB_I18N[_k]) Object.assign(LIB_I18N[_k], ADD_I18N[_k]);
  }

  const discoverAmsSlots = (states) => {
    if (!states) return [];
    const cfgPrinters =
      states['sensor.bambuspool_printers_config']?.attributes?.printers ||
      states['sensor.spoolmanscale_printers_config']?.attributes?.printers ||
      [];
    const cfgByPrefix = new Map();
    if (Array.isArray(cfgPrinters)) {
      for (const p of cfgPrinters) {
        if (p?.prefix) cfgByPrefix.set(p.prefix, p);
      }
    }
    const slots = [];
    const seenTrays = new Set();
    const addSlot = (px, amsNum, slotNum, trayEid, pCfg) => {
      if (!trayEid || seenTrays.has(trayEid)) return;
      seenTrays.add(trayEid);
      const short = px.split('_')[0];
      const shortUp = short.toUpperCase();
      const pName = pCfg?.name || `Bambu Lab ${shortUp}`;
      const pShort = pCfg?.scaleName || shortUp;
      const candidates = [
        `sensor.bambuspool_${px}_ams_${amsNum}_slot_${slotNum}_spool`,
        `sensor.bambuspool_${short}_ams_${amsNum}_slot_${slotNum}_spool`,
        ...(amsNum === 1 ? [`sensor.${short}_ams_slot_${slotNum}_spool`, `sensor.${px}_ams_slot_${slotNum}_spool`] : []),
        `input_number.ams_${px}_ams_${amsNum}_slot_${slotNum}_spool_id`,
      ];
      const slotEid = candidates.find((c) => states[c]) || candidates[candidates.length - 1];
      const amsModelMap = { ams_lite: 'AMS Lite', ams: 'AMS', ams_2_pro: 'AMS 2 Pro', ams_ht: 'AMS HT' };
      const amsBase = amsModelMap[pCfg?.amsType] || 'AMS';
      const label = amsNum > 1 ? `${pShort} · A${amsNum}S${slotNum}` : `${pShort} · S${slotNum}`;
      const title = `${pName} · ${amsBase}${amsNum > 1 ? ` ${amsNum}` : ''} Slot ${slotNum}`;
      slots.push({ slot: slotEid, tray: trayEid, label, title, assignPrinter: `${px}_ams_${amsNum}`, assignSlot: slotNum });
    };

    if (Array.isArray(cfgPrinters)) {
      for (const pCfg of cfgPrinters) {
        if (!pCfg?.prefix || pCfg.enabled === false) continue;
        const trays = pCfg.amsTrayEntities || {};
        for (const [tKey, customEid] of Object.entries(trays)) {
          if (!customEid || !states[customEid]) continue;
          const [uStr, sStr] = tKey.split('_');
          addSlot(pCfg.prefix, Number(uStr || 1), Number(sStr || 1), customEid, pCfg);
        }
      }
    }

    for (const eid of Object.keys(states).sort()) {
      const m = eid.match(/^sensor\.(.+)_ams_(\d+)_tray_(\d+)$/);
      if (m) {
        const px = m[1];
        const pCfg = cfgByPrefix.get(px);
        if (pCfg && pCfg.enabled === false) continue;
        addSlot(px, Number(m[2]), Number(m[3]), eid, pCfg);
        continue;
      }
      const m2 = eid.match(/^sensor\.(ams[^.]*)_tray_(\d+)$/i);
      if (m2) {
        const enabledPrns = Array.isArray(cfgPrinters) ? cfgPrinters.filter((p) => p?.enabled !== false) : [];
        const fallbackPrn = enabledPrns.length === 1 ? enabledPrns[0] : null;
        if (fallbackPrn) {
          addSlot(fallbackPrn.prefix, 1, Number(m2[2]), eid, fallbackPrn);
        }
      }
    }
    return slots;
  };

  const resolveSpoolmanUrl = (states) => {
    const cfgUrl =
      states?.['sensor.bambuspool_printers_config']?.attributes?.settings?.spoolmanUrl ||
      states?.['sensor.spoolmanscale_printers_config']?.attributes?.settings?.spoolmanUrl ||
      states?.['sensor.bambuspool_integration_config']?.attributes?.spoolman_url;
    if (cfgUrl && String(cfgUrl).trim()) return String(cfgUrl).trim().replace(/\/+$/, '');
    const host = window.location.hostname || 'localhost';
    return `http://${host}:7912`;
  };

  const normalizeHex = (raw) => {
    if (!raw || typeof raw !== 'string') return '#64748B';
    const cleaned = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) return `#${cleaned.toUpperCase()}`;
    if (/^[0-9a-fA-F]{8}$/.test(cleaned)) return `#${cleaned.slice(0, 6).toUpperCase()}`;
    return '#64748B';
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  class SpoolmanLibraryCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._search = '';
      this._material = 'ALL';
      this._status = 'ALL';
      this._sortKey = 'id';
      this._sortDir = 'asc';
      this._renderedOnce = false;
      this._lastSig = '';
    }

    setConfig(config) {
      this._config = config || {};
      this._lastSig = '';
      if (this._renderedOnce) {
        const titleEl = this.shadowRoot?.querySelector('.title');
        if (titleEl) titleEl.textContent = this._config.title || this._t('title');
        this._updateTable();
      }
    }

    static getConfigElement() {
      return document.createElement('spoolman-library-card-editor');
    }

    static getStubConfig() {
      return { title: '', hide_archived: false };
    }

    getGridOptions() {
      return {
        columns: 'full',
        min_columns: 6,
        rows: 6,
        min_rows: 4,
      };
    }

    getCardSize() {
      return 6;
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._renderedOnce) {
        this._initShell();
        this._renderedOnce = true;
      }
      const sig = this._computeSignature();
      if (sig !== this._lastSig) {
        this._lastSig = sig;
        this._updateTable();
      }
    }

    _lang() {
      const states = this._hass?.states || {};
      const pref =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        'auto';
      const raw = pref !== 'auto' ? pref : String(this._hass?.language || navigator.language || 'nl').slice(0, 2).toLowerCase();
      return LIB_I18N[raw] ? raw : 'en';
    }

    _t(key) {
      const l = this._lang();
      return LIB_I18N[l]?.[key] || LIB_I18N.en[key] || key;
    }

    _isHideArchived() {
      if (typeof this._config?.hide_archived === 'boolean') return this._config.hide_archived;
      const states = this._hass?.states || {};
      const val =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.hideArchived ??
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.hideArchived;
      if (typeof val === 'boolean') return val;
      try {
        const raw = localStorage.getItem('spoolmanscale_printers_config');
        if (raw) return JSON.parse(raw)?.settings?.hideArchived === true;
      } catch (_e) {}
      return false;
    }

    _computeSignature() {
      const states = this._hass?.states || {};
      const parts = [this._lang(), String(this._isHideArchived())];
      for (const k of Object.keys(states)) {
        if (k.startsWith('sensor.spoolman_spool_') && /^sensor\.spoolman_spool_\d+$/.test(k)) {
          const s = states[k];
          parts.push(`${k}:${s.state}:${s.attributes?.archived}:${s.attributes?.filament_color_hex}`);
        }
      }
      for (const a of discoverAmsSlots(states)) {
        parts.push(`${a.slot}:${states[a.slot]?.state}`);
      }
      const archSt = states['sensor.bambuspool_archived_spools'] || states['sensor.spoolman_archived_spools'];
      parts.push(`arch:${archSt?.state || ''}:${archSt?.last_updated || ''}:${archSt?.attributes?.all_spools?.length || 0}`);
      return parts.join('|');
    }

    _initShell() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            width: 100%;
          }
          ha-card {
            border-radius: 18px;
            padding: 18px 20px 20px;
            overflow: hidden;
          }
          .header {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
          }
          .title-wrap {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .title-wrap ha-icon {
            color: var(--primary-color);
            --mdc-icon-size: 24px;
          }
          .title {
            font-size: 18px;
            font-weight: 700;
            color: var(--primary-text-color);
          }
          .header-right {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
          }
          .summary {
            font-size: 13px;
            font-weight: 500;
            color: var(--secondary-text-color);
            background: rgba(148, 163, 184, 0.12);
            padding: 6px 12px;
            border-radius: 999px;
          }
          .refresh-btn {
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.25);
            background: rgba(148, 163, 184, 0.12);
            color: var(--primary-color, #03a9f4);
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 120ms ease, transform 120ms ease;
          }
          .refresh-btn:hover {
            background: rgba(59, 130, 246, 0.18);
          }
          .refresh-btn ha-icon {
            --mdc-icon-size: 18px;
          }
          .refresh-btn.spinning ha-icon {
            animation: libSpin 0.8s linear infinite;
          }
          @keyframes libSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .controls {
            display: grid;
            grid-template-columns: minmax(200px, 2fr) minmax(135px, 1fr) minmax(155px, 1fr) minmax(160px, 1fr);
            gap: 10px;
            margin-bottom: 14px;
          }
          @media (max-width: 820px) {
            .controls {
              grid-template-columns: 1fr 1fr;
            }
          }
          @media (max-width: 480px) {
            .controls {
              grid-template-columns: 1fr;
            }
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
            transition: border-color 120ms ease;
          }
          .ctrl-input:focus, .ctrl-select:focus {
            border-color: var(--primary-color);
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
            user-select: none;
          }
          thead th.sortable {
            cursor: pointer;
          }
          thead th.sortable:hover {
            color: var(--primary-text-color);
          }
          tbody tr {
            cursor: pointer;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
            transition: background 100ms ease;
          }
          tbody tr:last-child {
            border-bottom: none;
          }
          tbody tr:hover {
            background: rgba(148, 163, 184, 0.12);
          }
          tbody td {
            padding: 10px 12px;
            vertical-align: middle;
          }
          .swatch {
            width: 24px;
            height: 24px;
            border-radius: 7px;
            border: 1px solid rgba(15, 23, 42, 0.2);
            box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
          }
          .id-cell {
            font-weight: 700;
            white-space: nowrap;
          }
          .ams-pill {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            margin-left: 8px;
            padding: 3px 9px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.02em;
            background: rgba(37, 99, 235, 0.18);
            color: #1d4ed8;
            border: 1.5px solid rgba(37, 99, 235, 0.42);
            box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
          }
          .ams-pill::before {
            content: '';
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: currentColor;
            flex-shrink: 0;
          }
          tr.in-ams-row {
            background: rgba(37, 99, 235, 0.045);
          }
          tr.in-ams-row td:first-child {
            box-shadow: inset 3px 0 0 #2563eb;
          }
          .archive-pill {
            display: inline-block;
            margin-left: 6px;
            padding: 2px 7px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 700;
            background: rgba(100, 116, 139, 0.18);
            color: #64748b;
          }
          .clim-pill {
            display: inline-block;
            margin-left: 6px;
            padding: 2px 7px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 700;
            background: rgba(16, 185, 129, 0.14);
            color: #059669;
          }
          .mat-pill {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
            background: rgba(148, 163, 184, 0.14);
          }
          .weight-cell {
            min-width: 120px;
            white-space: nowrap;
          }
          .weight-top {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 8px;
            font-weight: 600;
          }
          .weight-pct {
            font-size: 11.5px;
            color: var(--secondary-text-color);
          }
          .bar-bg {
            margin-top: 4px;
            width: 100%;
            height: 5px;
            border-radius: 999px;
            background: rgba(148, 163, 184, 0.22);
            overflow: hidden;
          }
          .bar-fill {
            height: 100%;
            border-radius: 999px;
          }
          .link-cell {
            width: 36px;
            text-align: center;
          }
          .row-ext-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            border-radius: 8px;
            color: var(--secondary-text-color, #64748b);
            text-decoration: none;
            transition: background 120ms ease, color 120ms ease;
          }
          .row-ext-link:hover {
            background: rgba(59, 130, 246, 0.16);
            color: var(--primary-color, #03a9f4);
          }
          .row-ext-link ha-icon {
            --mdc-icon-size: 18px;
          }
          .empty {
            padding: 24px;
            text-align: center;
            color: var(--secondary-text-color);
            font-size: 13.5px;
          }
          .add-btn {
            appearance: none;
            border: none;
            background: var(--primary-color, #03a9f4);
            color: #fff;
            height: 32px;
            padding: 0 12px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
            transition: opacity 120ms ease, transform 120ms ease;
          }
          .add-btn:hover { opacity: 0.92; }
          .add-btn ha-icon { --mdc-icon-size: 17px; }
          .add-modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(3px);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 16px;
          }
          .add-modal-backdrop.open { display: flex; }
          .add-modal {
            width: min(680px, 100%);
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            background: var(--card-background-color, #1e293b);
            color: var(--primary-text-color);
            border-radius: 16px;
            border: 1px solid rgba(148, 163, 184, 0.25);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
            overflow: hidden;
          }
          .add-modal-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 18px;
            border-bottom: 1px solid rgba(148, 163, 184, 0.18);
            font-weight: 700;
            font-size: 16px;
          }
          .add-modal-close {
            appearance: none;
            border: none;
            background: transparent;
            color: var(--secondary-text-color);
            cursor: pointer;
            padding: 4px;
            border-radius: 8px;
            display: inline-flex;
          }
          .add-modal-close:hover { background: rgba(148, 163, 184, 0.16); color: var(--primary-text-color); }
          .add-modal-body {
            padding: 16px 18px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .src-tabs {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 6px;
          }
          @media (max-width: 600px) {
            .src-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }
          .src-tab {
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.28);
            background: rgba(148, 163, 184, 0.08);
            color: var(--primary-text-color);
            padding: 8px 10px;
            border-radius: 10px;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
          }
          .src-tab.active {
            background: rgba(3, 169, 244, 0.16);
            border-color: var(--primary-color, #03a9f4);
            color: var(--primary-color, #03a9f4);
          }
          .src-tab ha-icon { --mdc-icon-size: 16px; }
          .src-panel { display: none; flex-direction: column; gap: 8px; }
          .src-panel.active { display: flex; }
          .pick-list {
            max-height: 170px;
            overflow-y: auto;
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 10px;
            display: flex;
            flex-direction: column;
          }
          .pick-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 12px;
            cursor: pointer;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
            font-size: 13px;
          }
          .pick-item:last-child { border-bottom: none; }
          .pick-item:hover { background: rgba(148, 163, 184, 0.12); }
          .pick-item.selected { background: rgba(3, 169, 244, 0.16); }
          .pick-dot {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 1px solid rgba(148, 163, 184, 0.45);
            flex-shrink: 0;
          }
          .form-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px 12px;
          }
          @media (max-width: 560px) {
            .form-grid { grid-template-columns: 1fr; }
          }
          .fg-field { display: flex; flex-direction: column; gap: 4px; }
          .fg-field.full { grid-column: 1 / -1; }
          .fg-field label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color); }
          .fg-field input, .fg-field select {
            width: 100%;
            box-sizing: border-box;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid rgba(148, 163, 184, 0.3);
            background: var(--secondary-background-color, rgba(15, 23, 42, 0.25));
            color: var(--primary-text-color);
            font-size: 13px;
            font-family: inherit;
          }
          .color-row { display: flex; gap: 8px; align-items: center; }
          .color-row input[type="color"] { width: 42px; height: 34px; padding: 2px; cursor: pointer; }
          .add-msg { font-size: 12.5px; padding: 8px 10px; border-radius: 8px; display: none; }
          .add-msg.err { display: block; background: rgba(239, 68, 68, 0.16); color: #ef4444; }
          .add-msg.ok { display: block; background: rgba(34, 197, 94, 0.16); color: #22c55e; }
          .add-modal-foot {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10px;
            padding: 12px 18px;
            border-top: 1px solid rgba(148, 163, 184, 0.18);
          }
          .btn-sec {
            appearance: none;
            border: 1px solid rgba(148, 163, 184, 0.3);
            background: transparent;
            color: var(--primary-text-color);
            padding: 8px 14px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
          }
          .btn-pri {
            appearance: none;
            border: none;
            background: var(--primary-color, #03a9f4);
            color: #fff;
            padding: 8px 16px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
          }
          .btn-pri:disabled { opacity: 0.55; cursor: default; }
        </style>
        <ha-card>
          <div class="header">
            <div class="title-wrap">
              <ha-icon icon="mdi:bookshelf"></ha-icon>
              <span class="title" id="lib-title">${this._t('title')}</span>
            </div>
            <div class="header-right">
              <div class="summary" id="summary">${this._t('loading')}</div>
              <button class="add-btn" id="add-spool-btn" type="button">
                <ha-icon icon="mdi:plus"></ha-icon>
                <span id="add-btn-lbl">${escapeHtml(this._t('add_btn'))}</span>
              </button>
              <button class="refresh-btn" id="refresh-btn" type="button" title="${escapeHtml(this._t('refresh_tip'))}">
                <ha-icon icon="mdi:refresh"></ha-icon>
              </button>
            </div>
          </div>
          <div class="controls">
            <input class="ctrl-input" id="search-input" type="search" placeholder="${escapeHtml(this._t('search_ph'))}" />
            <select class="ctrl-select" id="material-select">
              <option value="ALL">${this._t('all_mat')}</option>
            </select>
            <select class="ctrl-select" id="status-select">
              <option value="ALL">${this._t('st_all')}</option>
              <option value="AMS">${this._t('st_ams')}</option>
              <option value="NONEMPTY">${this._t('st_nonempty')}</option>
              <option value="LOW">${this._t('st_low')}</option>
              <option value="EMPTY">${this._t('st_empty')}</option>
              <option value="NO_NFC">${this._t('st_nonfc')}</option>
              <option value="ARCHIVED">${this._t('st_arch')}</option>
            </select>
            <select class="ctrl-select" id="sort-select">
              <option value="id:asc">${this._t('sort_id_asc')}</option>
              <option value="id:desc">${this._t('sort_id_desc')}</option>
              <option value="weight:asc">${this._t('sort_w_asc')}</option>
              <option value="weight:desc">${this._t('sort_w_desc')}</option>
              <option value="name:asc">${this._t('sort_name')}</option>
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th id="th-color">${this._t('th_color')}</th>
                  <th class="sortable" data-sort="id">ID</th>
                  <th class="sortable" data-sort="vendor" id="th-vendor">${this._t('th_vendor')}</th>
                  <th class="sortable" data-sort="name">Filament</th>
                  <th class="sortable" data-sort="material" id="th-mat">${this._t('th_mat')}</th>
                  <th class="sortable" data-sort="weight" id="th-rem">${this._t('th_rem')}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="tbody"></tbody>
            </table>
          </div>
        </ha-card>
        <div class="add-modal-backdrop" id="add-modal-backdrop">
          <div class="add-modal">
            <div class="add-modal-head">
              <span id="add-modal-title">${escapeHtml(this._t('add_title'))}</span>
              <button class="add-modal-close" id="add-modal-close" type="button"><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            <div class="add-modal-body">
              <div class="src-tabs" id="add-src-tabs">
                <button class="src-tab active" data-src="ams" type="button"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon><span data-i18n="src_ams">${escapeHtml(this._t('src_ams'))}</span></button>
                <button class="src-tab" data-src="ext" type="button"><ha-icon icon="mdi:database-search"></ha-icon><span data-i18n="src_ext">${escapeHtml(this._t('src_ext'))}</span></button>
                <button class="src-tab" data-src="existing" type="button"><ha-icon icon="mdi:bookshelf"></ha-icon><span data-i18n="src_existing">${escapeHtml(this._t('src_existing'))}</span></button>
                <button class="src-tab" data-src="manual" type="button"><ha-icon icon="mdi:pencil"></ha-icon><span data-i18n="src_manual">${escapeHtml(this._t('src_manual'))}</span></button>
              </div>
              <div class="src-panel active" id="panel-ams">
                <div class="fg-field"><label data-i18n="ams_pick_lbl">${escapeHtml(this._t('ams_pick_lbl'))}</label></div>
                <div class="pick-list" id="ams-pick-list"></div>
              </div>
              <div class="src-panel" id="panel-ext">
                <input class="ctrl-input" id="ext-search" type="search" placeholder="${escapeHtml(this._t('ext_search_ph'))}" />
                <div class="pick-list" id="ext-pick-list"></div>
              </div>
              <div class="src-panel" id="panel-existing">
                <div class="fg-field">
                  <label data-i18n="existing_lbl">${escapeHtml(this._t('existing_lbl'))}</label>
                  <select id="existing-fil-select"></select>
                </div>
              </div>
              <div class="form-grid" id="new-fil-fields">
                <div class="fg-field">
                  <label data-i18n="vendor_lbl">${escapeHtml(this._t('vendor_lbl'))}</label>
                  <select id="f-vendor-sel"></select>
                </div>
                <div class="fg-field">
                  <label>&nbsp;</label>
                  <input id="f-vendor-new" type="text" placeholder="${escapeHtml(this._t('vendor_new_ph'))}" />
                </div>
                <div class="fg-field">
                  <label data-i18n="name_lbl">${escapeHtml(this._t('name_lbl'))}</label>
                  <input id="f-name" type="text" placeholder="PLA Basic" />
                </div>
                <div class="fg-field">
                  <label data-i18n="mat_lbl">${escapeHtml(this._t('mat_lbl'))}</label>
                  <input id="f-mat" type="text" placeholder="PLA" list="mat-presets" />
                  <datalist id="mat-presets">
                    <option value="PLA"></option><option value="PETG"></option><option value="ABS"></option>
                    <option value="ASA"></option><option value="TPU"></option><option value="PA-CF"></option><option value="PC"></option>
                  </datalist>
                </div>
                <div class="fg-field">
                  <label data-i18n="color_lbl">${escapeHtml(this._t('color_lbl'))}</label>
                  <div class="color-row">
                    <input id="f-color-pick" type="color" value="#16A34A" />
                    <input id="f-color-hex" type="text" value="#16A34A" maxlength="7" />
                  </div>
                </div>
                <div class="fg-field">
                  <label data-i18n="weight_lbl">${escapeHtml(this._t('weight_lbl'))}</label>
                  <input id="f-weight" type="number" min="1" step="1" value="1000" />
                </div>
                <div class="fg-field">
                  <label data-i18n="tare_lbl">${escapeHtml(this._t('tare_lbl'))}</label>
                  <input id="f-tare" type="number" min="0" step="1" value="250" />
                </div>
                <div class="fg-field">
                  <label data-i18n="density_lbl">${escapeHtml(this._t('density_lbl'))}</label>
                  <input id="f-density" type="number" min="0.5" max="5" step="0.01" value="1.24" />
                </div>
                <div class="fg-field">
                  <label data-i18n="noz_temp_lbl">${escapeHtml(this._t('noz_temp_lbl'))}</label>
                  <input id="f-noz-temp" type="number" min="150" max="350" step="5" value="210" />
                </div>
                <div class="fg-field">
                  <label data-i18n="bed_temp_lbl">${escapeHtml(this._t('bed_temp_lbl'))}</label>
                  <input id="f-bed-temp" type="number" min="0" max="150" step="5" value="60" />
                </div>
              </div>
              <div class="form-grid">
                <div class="fg-field">
                  <label data-i18n="rem_lbl">${escapeHtml(this._t('rem_lbl'))}</label>
                  <input id="f-rem" type="number" min="0" step="1" value="1000" />
                </div>
                <div class="fg-field">
                  <label data-i18n="price_lbl">${escapeHtml(this._t('price_lbl'))}</label>
                  <input id="f-price" type="number" min="0" step="0.01" placeholder="22.99" />
                </div>
                <div class="fg-field">
                  <label data-i18n="count_lbl">${escapeHtml(this._t('count_lbl'))}</label>
                  <input id="f-count" type="number" min="1" max="10" step="1" value="1" />
                </div>
                <div class="fg-field">
                  <label data-i18n="loc_lbl">${escapeHtml(this._t('loc_lbl'))}</label>
                  <input id="f-loc" type="text" />
                </div>
                <div class="fg-field full">
                  <label data-i18n="assign_lbl">${escapeHtml(this._t('assign_lbl'))}</label>
                  <select id="f-assign"></select>
                </div>
                <div class="fg-field full">
                  <label data-i18n="note_lbl">${escapeHtml(this._t('note_lbl'))}</label>
                  <input id="f-note" type="text" />
                </div>
              </div>
              <div class="add-msg" id="add-msg"></div>
            </div>
            <div class="add-modal-foot">
              <button class="btn-sec" id="add-cancel-btn" type="button">${escapeHtml(this._t('cancel'))}</button>
              <button class="btn-pri" id="add-save-btn" type="button">${escapeHtml(this._t('save_spool'))}</button>
            </div>
          </div>
        </div>
        </ha-card>
      `;

      const sr = this.shadowRoot;
      sr.getElementById('refresh-btn').addEventListener('click', async () => {
        if (!this._hass) return;
        const btn = sr.getElementById('refresh-btn');
        btn.classList.add('spinning');
        try {
          if (typeof this._hass.callWS === 'function') {
            const entries = await this._hass.callWS({ type: 'config_entries/get' });
            const targets = Array.isArray(entries)
              ? entries.filter((e) => e && (e.domain === 'spoolman' || e.domain === 'bambuspool'))
              : [];
            for (const entry of targets) {
              await this._hass.callService('homeassistant', 'reload_config_entry', {
                entry_id: entry.entry_id,
              });
            }
          }
          for (const archEid of ['sensor.bambuspool_archived_spools', 'sensor.spoolman_archived_spools']) {
            if (this._hass.states?.[archEid]) {
              await this._hass.callService('homeassistant', 'update_entity', { entity_id: archEid });
            }
          }
        } catch (err) {
          console.error('Error refreshing Spoolman:', err);
        } finally {
          setTimeout(() => btn.classList.remove('spinning'), 900);
        }
      });
      sr.getElementById('search-input').addEventListener('input', (e) => {
        this._search = e.target.value.trim().toLowerCase();
        this._updateTable();
      });
      sr.getElementById('material-select').addEventListener('change', (e) => {
        this._material = e.target.value;
        this._updateTable();
      });
      sr.getElementById('status-select').addEventListener('change', (e) => {
        this._status = e.target.value;
        this._updateTable();
      });
      sr.getElementById('sort-select').addEventListener('change', (e) => {
        const [k, d] = e.target.value.split(':');
        this._sortKey = k;
        this._sortDir = d;
        this._updateTable();
      });
      sr.querySelectorAll('thead th.sortable').forEach((th) => {
        th.addEventListener('click', () => {
          const k = th.getAttribute('data-sort');
          if (this._sortKey === k) {
            this._sortDir = this._sortDir === 'asc' ? 'desc' : 'asc';
          } else {
            this._sortKey = k;
            this._sortDir = 'asc';
          }
          const sel = sr.getElementById('sort-select');
          const combo = `${this._sortKey}:${this._sortDir}`;
          if ([...sel.options].some((o) => o.value === combo)) sel.value = combo;
          this._updateTable();
        });
      });

      this._addSrc = 'ams';
      this._catalog = { vendors: [], filaments: [], external_filaments: [] };
      this._catalogLoaded = false;

      sr.getElementById('add-spool-btn').addEventListener('click', () => this._openAddModal());
      sr.getElementById('add-modal-close').addEventListener('click', () => this._closeAddModal());
      sr.getElementById('add-cancel-btn').addEventListener('click', () => this._closeAddModal());
      sr.getElementById('add-modal-backdrop').addEventListener('click', (e) => {
        if (e.target === sr.getElementById('add-modal-backdrop')) this._closeAddModal();
      });
      sr.querySelectorAll('#add-src-tabs .src-tab').forEach((btn) => {
        btn.addEventListener('click', () => this._setAddSource(btn.getAttribute('data-src')));
      });
      sr.getElementById('f-color-pick').addEventListener('input', (e) => {
        sr.getElementById('f-color-hex').value = e.target.value.toUpperCase();
      });
      sr.getElementById('f-color-hex').addEventListener('input', (e) => {
        const hx = normalizeHex(e.target.value);
        if (/^#[0-9A-F]{6}$/.test(hx)) sr.getElementById('f-color-pick').value = hx;
      });
      sr.getElementById('ext-search').addEventListener('input', () => this._renderExtList());
      sr.getElementById('existing-fil-select').addEventListener('change', (e) => {
        const fid = Number(e.target.value || 0);
        const fil = (this._catalog.filaments || []).find((f) => Number(f.id) === fid);
        if (fil) {
          if (fil.weight) sr.getElementById('f-rem').value = Math.round(Number(fil.weight));
          if (fil.price != null) sr.getElementById('f-price').value = fil.price;
        }
      });
      sr.getElementById('add-save-btn').addEventListener('click', () => this._saveNewSpool());

      if (!this._boundAddListener) {
        this._boundAddListener = (ev) => {
          this._openAddModal(ev?.detail || null);
        };
        window.addEventListener('bambuspool-open-add-spool', this._boundAddListener);
      }
      if (window.__bambuspoolPendingAddSpool) {
        const pending = window.__bambuspoolPendingAddSpool;
        window.__bambuspoolPendingAddSpool = null;
        setTimeout(() => this._openAddModal(pending), 50);
      }
    }

    _setAddMsg(text, type) {
      const el = this.shadowRoot?.getElementById('add-msg');
      if (!el) return;
      el.textContent = text || '';
      el.className = type ? `add-msg ${type}` : 'add-msg';
    }

    _setAddSource(src) {
      this._addSrc = src || 'ams';
      const sr = this.shadowRoot;
      sr.querySelectorAll('#add-src-tabs .src-tab').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-src') === this._addSrc);
      });
      sr.getElementById('panel-ams').classList.toggle('active', this._addSrc === 'ams');
      sr.getElementById('panel-ext').classList.toggle('active', this._addSrc === 'ext');
      sr.getElementById('panel-existing').classList.toggle('active', this._addSrc === 'existing');
      sr.getElementById('new-fil-fields').style.display = this._addSrc === 'existing' ? 'none' : 'grid';
    }

    async _openAddModal(preset = null) {
      const sr = this.shadowRoot;
      if (!sr) return;
      this._setAddMsg('', '');
      sr.getElementById('add-modal-backdrop').classList.add('open');
      this._populateAssignSelect(preset);
      this._populateAmsPickList(preset);

      if (preset?.tray) {
        this._setAddSource('ams');
      } else {
        const hasLoadedAms = sr.querySelectorAll('#ams-pick-list .pick-item').length > 0;
        this._setAddSource(hasLoadedAms ? 'ams' : 'ext');
      }

      if (!this._catalogLoaded && this._hass && typeof this._hass.callWS === 'function') {
        this._setAddMsg(this._t('cat_loading'), 'ok');
        try {
          const res = await this._hass.callWS({ type: 'bambuspool/spoolman_catalog' });
          if (res) {
            this._catalog = res;
            this._catalogLoaded = true;
          }
          this._setAddMsg('', '');
        } catch (err) {
          this._setAddMsg(String(err?.message || err), 'err');
        }
      }
      this._populateCatalogControls();
    }

    _closeAddModal() {
      this.shadowRoot?.getElementById('add-modal-backdrop')?.classList.remove('open');
    }

    _populateAssignSelect(preset = null) {
      const sel = this.shadowRoot?.getElementById('f-assign');
      if (!sel) return;
      const slots = discoverAmsSlots(this._hass?.states || {});
      sel.innerHTML = `<option value="">${escapeHtml(this._t('assign_none'))}</option>` +
        slots.map((s) => `<option value="${escapeHtml(`${s.assignPrinter}|${s.assignSlot}`)}">${escapeHtml(s.title)}</option>`).join('');
      if (preset?.assignPrinter && preset?.assignSlot) {
        sel.value = `${preset.assignPrinter}|${preset.assignSlot}`;
      }
    }

    _populateAmsPickList(preset = null) {
      const listEl = this.shadowRoot?.getElementById('ams-pick-list');
      if (!listEl) return;
      const states = this._hass?.states || {};
      const slots = discoverAmsSlots(states).filter((s) => {
        const st = states[s.tray];
        if (!st) return false;
        const val = String(st.state || '').trim();
        return st.attributes?.empty !== true && val && !['Empty', 'unknown', 'unavailable'].includes(val);
      });
      if (!slots.length) {
        listEl.innerHTML = `<div style="padding:10px 12px;font-size:12.5px;color:var(--secondary-text-color);">${escapeHtml(this._t('ams_none'))}</div>`;
        return;
      }
      listEl.innerHTML = slots.map((s) => {
        const st = states[s.tray];
        const a = st.attributes || {};
        const hx = normalizeHex(a.color || (Array.isArray(a.cols) ? a.cols[0] : ''));
        const mat = a.type || '';
        const name = a.name || st.state || mat;
        const remPct = Number(a.remain);
        const pctTxt = Number.isFinite(remPct) && remPct >= 0 ? ` · ${remPct}%` : '';
        return `
          <div class="pick-item ${preset?.tray === s.tray ? 'selected' : ''}" data-tray="${escapeHtml(s.tray)}" data-assign="${escapeHtml(`${s.assignPrinter}|${s.assignSlot}`)}">
            <span class="pick-dot" style="background:${escapeHtml(hx)};"></span>
            <span style="flex:1;"><b>${escapeHtml(s.title)}</b> — ${escapeHtml(name)} (${escapeHtml(mat)}${escapeHtml(pctTxt)})</span>
          </div>`;
      }).join('');

      const applyTray = (item) => {
        listEl.querySelectorAll('.pick-item').forEach((x) => x.classList.remove('selected'));
        item.classList.add('selected');
        const trayEid = item.getAttribute('data-tray');
        const st = states[trayEid];
        if (!st) return;
        const a = st.attributes || {};
        const sr = this.shadowRoot;
        const rawName = String(a.name || st.state || '').trim();
        const mat = String(a.type || 'PLA').trim();
        const colorName = a.color_name ? ` ${a.color_name}` : '';
        const hx = normalizeHex(a.color || (Array.isArray(a.cols) ? a.cols[0] : '#16A34A'));
        const isBambu = /bambu/i.test(rawName) || (a.tag_uid && !/^0+$/.test(String(a.tag_uid)));
        if (isBambu) sr.getElementById('f-vendor-new').value = 'Bambu Lab';
        sr.getElementById('f-name').value = `${rawName}${colorName}`.trim();
        sr.getElementById('f-mat').value = mat;
        sr.getElementById('f-color-pick').value = hx;
        sr.getElementById('f-color-hex').value = hx;
        const tw = Number(a.tray_weight || 0);
        const netW = tw > 0 ? tw : 1000;
        sr.getElementById('f-weight').value = netW;
        const remPct = Number(a.remain);
        sr.getElementById('f-rem').value = Number.isFinite(remPct) && remPct >= 0 ? Math.round((netW * remPct) / 100) : netW;
        const tMin = Number(a.nozzle_temp_min || 0);
        const tMax = Number(a.nozzle_temp_max || 0);
        if (tMin > 0 && tMax > 0) sr.getElementById('f-noz-temp').value = Math.round((tMin + tMax) / 2);
        const bTemp = Number(a.bed_temp || 0);
        if (bTemp > 0) sr.getElementById('f-bed-temp').value = bTemp;
        if (a.tag_uid && !/^0+$/.test(String(a.tag_uid))) {
          sr.getElementById('f-note').value = `RFID: ${a.tag_uid}`;
        }
      };

      listEl.querySelectorAll('.pick-item').forEach((item) => {
        item.addEventListener('click', () => applyTray(item));
      });
      const preItem = preset?.tray ? listEl.querySelector(`.pick-item[data-tray="${CSS.escape(preset.tray)}"]`) : listEl.querySelector('.pick-item');
      if (preItem) applyTray(preItem);
    }

    _populateCatalogControls() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const vendors = this._catalog.vendors || [];
      const vSel = sr.getElementById('f-vendor-sel');
      vSel.innerHTML = `<option value="">—</option>` +
        vendors.map((v) => `<option value="${v.id}">${escapeHtml(v.name)}</option>`).join('');

      const fils = this._catalog.filaments || [];
      const eSel = sr.getElementById('existing-fil-select');
      eSel.innerHTML = fils.map((f) => {
        const vName = f.vendor?.name ? `${f.vendor.name} · ` : '';
        return `<option value="${f.id}">${escapeHtml(`${vName}${f.name} (${f.material || ''})`)}</option>`;
      }).join('');
      this._renderExtList();
    }

    _renderExtList() {
      const sr = this.shadowRoot;
      const listEl = sr?.getElementById('ext-pick-list');
      if (!listEl) return;
      const q = (sr.getElementById('ext-search')?.value || '').trim().toLowerCase();
      const ext = this._catalog.external_filaments || [];
      const matches = ext.filter((f) => {
        if (!q) return true;
        return `${f.manufacturer || ''} ${f.name || ''} ${f.material || ''}`.toLowerCase().includes(q);
      }).slice(0, 40);
      if (!matches.length) {
        listEl.innerHTML = `<div style="padding:10px 12px;font-size:12.5px;color:var(--secondary-text-color);">${escapeHtml(this._t('ext_none'))}</div>`;
        return;
      }
      listEl.innerHTML = matches.map((f, idx) => {
        const hx = normalizeHex(f.color_hex || '');
        return `
          <div class="pick-item" data-ext-idx="${idx}">
            <span class="pick-dot" style="background:${escapeHtml(hx)};"></span>
            <span style="flex:1;"><b>${escapeHtml(f.manufacturer || '')}</b> ${escapeHtml(f.name || '')} <span style="opacity:.75;">(${escapeHtml(f.material || '')} · ${f.weight || 1000}g)</span></span>
          </div>`;
      }).join('');
      listEl.querySelectorAll('.pick-item').forEach((el) => {
        el.addEventListener('click', () => {
          listEl.querySelectorAll('.pick-item').forEach((x) => x.classList.remove('selected'));
          el.classList.add('selected');
          const f = matches[Number(el.getAttribute('data-ext-idx'))];
          if (!f) return;
          const hx = normalizeHex(f.color_hex || '#16A34A');
          sr.getElementById('f-vendor-new').value = f.manufacturer || '';
          sr.getElementById('f-vendor-sel').value = '';
          sr.getElementById('f-name').value = f.name || '';
          sr.getElementById('f-mat').value = f.material || '';
          sr.getElementById('f-color-pick').value = hx;
          sr.getElementById('f-color-hex').value = hx;
          sr.getElementById('f-weight').value = f.weight || 1000;
          sr.getElementById('f-rem').value = f.weight || 1000;
          if (f.spool_weight != null) sr.getElementById('f-tare').value = f.spool_weight;
          if (f.density != null) sr.getElementById('f-density').value = f.density;
          if (f.extruder_temp != null) sr.getElementById('f-noz-temp').value = f.extruder_temp;
          if (f.bed_temp != null) sr.getElementById('f-bed-temp').value = f.bed_temp;
        });
      });
    }

    async _saveNewSpool() {
      if (!this._hass || typeof this._hass.callWS !== 'function') return;
      const sr = this.shadowRoot;
      const saveBtn = sr.getElementById('add-save-btn');
      const isExisting = this._addSrc === 'existing';
      const existingFid = Number(sr.getElementById('existing-fil-select')?.value || 0);
      const name = sr.getElementById('f-name').value.trim();
      const mat = sr.getElementById('f-mat').value.trim();

      if (isExisting && !existingFid) {
        this._setAddMsg(this._t('err_fill'), 'err');
        return;
      }
      if (!isExisting && (!name || !mat)) {
        this._setAddMsg(this._t('err_fill'), 'err');
        return;
      }

      const payload = {
        type: 'bambuspool/create_spool',
        count: Math.max(1, Math.min(10, Number(sr.getElementById('f-count').value || 1))),
        spool: {
          remaining_weight: Number(sr.getElementById('f-rem').value || 0),
          initial_weight: Number(sr.getElementById('f-weight').value || 1000),
          spool_weight: Number(sr.getElementById('f-tare').value || 0) || undefined,
          price: sr.getElementById('f-price').value !== '' ? Number(sr.getElementById('f-price').value) : undefined,
          location: sr.getElementById('f-loc').value.trim() || undefined,
          comment: sr.getElementById('f-note').value.trim() || undefined,
        },
      };

      const assignVal = sr.getElementById('f-assign').value;
      if (assignVal && assignVal.includes('|')) {
        const [ap, as] = assignVal.split('|');
        payload.assign_printer = ap;
        payload.assign_slot = Number(as);
      }

      if (isExisting) {
        payload.filament_id = existingFid;
      } else {
        const vNew = sr.getElementById('f-vendor-new').value.trim();
        const vSel = Number(sr.getElementById('f-vendor-sel').value || 0);
        if (vNew) payload.vendor_name = vNew;
        else if (vSel > 0) payload.vendor_id = vSel;
        payload.filament = {
          name,
          material: mat,
          color_hex: sr.getElementById('f-color-hex').value.trim().replace(/^#/, ''),
          density: Number(sr.getElementById('f-density').value || 1.24),
          diameter: 1.75,
          weight: Number(sr.getElementById('f-weight').value || 1000),
          spool_weight: Number(sr.getElementById('f-tare').value || 0) || undefined,
          price: sr.getElementById('f-price').value !== '' ? Number(sr.getElementById('f-price').value) : undefined,
          settings_extruder_temp: Number(sr.getElementById('f-noz-temp').value || 0) || undefined,
          settings_bed_temp: Number(sr.getElementById('f-bed-temp').value || 0) || undefined,
        };
      }

      saveBtn.disabled = true;
      saveBtn.textContent = this._t('saving');
      this._setAddMsg('', '');
      try {
        const res = await this._hass.callWS(payload);
        this._catalogLoaded = false;
        const ids = (res?.created_spool_ids || []).map((id) => `#${id}`).join(', ');
        this._setAddMsg(`${this._t('ok_created')}: ${ids}`, 'ok');
        setTimeout(() => {
          this._closeAddModal();
          this._updateTable();
        }, 700);
      } catch (err) {
        this._setAddMsg(String(err?.message || err), 'err');
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = this._t('save_spool');
      }
    }

    _printerColorStyle(label) {
      const states = this._hass?.states || {};
      let list =
        states['sensor.bambuspool_printers_config']?.attributes?.printers ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.printers;
      if (!Array.isArray(list)) {
        try {
          const raw = localStorage.getItem('spoolmanscale_printers_config');
          if (raw) list = JSON.parse(raw)?.printers;
        } catch (_e) {}
      }
      if (!Array.isArray(list)) return '';
      const prefix = String(label || '').split(/[·:]/)[0].trim().toLowerCase();
      const match = list.find((p) => {
        if (!p) return false;
        const sn = String(p.prefix || '').split('_')[0].toLowerCase();
        const sc = String(p.scaleName || '').toLowerCase();
        return prefix === sn || prefix === sc;
      });
      const hex = normalizeHex(match?.color);
      if (!hex || hex === '#64748B') return '';
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `background:rgba(${r},${g},${b},0.22);color:${hex};border:1.5px solid rgba(${r},${g},${b},0.55);box-shadow:0 1px 2px rgba(${r},${g},${b},0.14);`;
    }

    _getSpools() {
      const states = this._hass?.states || {};
      const amsById = {};
      for (const a of discoverAmsSlots(states)) {
        const st = states[a.slot];
        const sid = Number(st?.attributes?.spool_id ?? st?.state);
        if (Number.isFinite(sid) && sid > 0) {
          amsById[sid] = a;
        }
      }

      const climMap =
        (states['sensor.bambuspool_printers_config'] || states['sensor.spoolmanscale_printers_config'])?.attributes?.spool_climate || {};
      const getClimLabel = (sid) => {
        const c = climMap[String(sid)];
        if (!c) return '';
        const parts = [];
        const t = c.temp_entity ? states[c.temp_entity] : null;
        const h = c.humidity_entity ? states[c.humidity_entity] : null;
        if (t && !['unknown', 'unavailable'].includes(t.state)) parts.push(`${t.state}${t.attributes?.unit_of_measurement || '°C'}`);
        if (h && !['unknown', 'unavailable'].includes(h.state)) parts.push(`${h.state}${h.attributes?.unit_of_measurement || '%'}`);
        return parts.join(' · ');
      };

      const list = [];
      const seenIds = new Set();
      for (const k of Object.keys(states)) {
        if (!/^sensor\.spoolman_spool_\d+$/.test(k)) continue;
        const entity = states[k];
        const attrs = entity.attributes || {};
        const id = Number(attrs.id ?? k.replace('sensor.spoolman_spool_', ''));
        if (!Number.isFinite(id) || id <= 0) continue;
        seenIds.add(id);

        const remaining = Number(attrs.remaining_weight ?? entity.state ?? 0);
        const initial = Number(attrs.initial_weight ?? 1000);
        const pct = initial > 0 ? Math.max(0, Math.min(100, (remaining / initial) * 100)) : 0;
        const tags = Array.isArray(attrs.tags)
          ? attrs.tags.map((t) => (typeof t === 'object' ? t.uid || '' : String(t))).join(' ')
          : '';

        list.push({
          id,
          archived: attrs.archived === true,
          vendor: attrs.filament_vendor_name || this._t('unknown'),
          name: attrs.filament_name || entity.attributes?.friendly_name || `${this._t('spool')} #${id}`,
          material: attrs.filament_material || '—',
          hex: normalizeHex(attrs.filament_color_hex),
          remaining: Number.isFinite(remaining) ? remaining : 0,
          initial: Number.isFinite(initial) ? initial : 1000,
          pct,
          tags,
          ams: amsById[id] || null,
          clim: getClimLabel(id),
        });
      }

      const allCached = states['sensor.bambuspool_archived_spools']?.attributes?.all_spools;
      const archivedList =
        states['sensor.bambuspool_archived_spools']?.attributes?.spools ||
        states['sensor.spoolman_archived_spools']?.attributes?.spools;
      const extraSource = Array.isArray(allCached) && allCached.length ? allCached : archivedList;
      if (Array.isArray(extraSource)) {
        for (const a of extraSource) {
          const id = Number(a?.id);
          if (!Number.isFinite(id) || id <= 0 || seenIds.has(id)) continue;
          seenIds.add(id);
          const remaining = Number(a.remaining_weight ?? 0);
          const initial = Number(a.initial_weight ?? 1000);
          const pct = initial > 0 ? Math.max(0, Math.min(100, (remaining / initial) * 100)) : 0;
          list.push({
            id,
            archived: a.archived === true,
            vendor: a.filament_vendor_name || this._t('unknown'),
            name: a.filament_name || `${this._t('spool')} #${id}`,
            material: a.filament_material || '—',
            hex: normalizeHex(a.filament_color_hex),
            remaining: Number.isFinite(remaining) ? remaining : 0,
            initial: Number.isFinite(initial) ? initial : 1000,
            pct,
            tags: '',
            ams: amsById[id] || null,
            clim: getClimLabel(id),
          });
        }
      }
      return list;
    }

    _updateTable() {
      if (!this._hass) return;
      const sr = this.shadowRoot;
      const all = this._getSpools();

      const titleEl = sr.getElementById('lib-title');
      if (titleEl) titleEl.textContent = this._t('title');
      const searchEl = sr.getElementById('search-input');
      if (searchEl) searchEl.placeholder = this._t('search_ph');
      for (const [id, k] of [['th-color', 'th_color'], ['th-vendor', 'th_vendor'], ['th-mat', 'th_mat'], ['th-rem', 'th_rem']]) {
        const el = sr.getElementById(id);
        if (el) el.textContent = this._t(k);
      }

      const matSel = sr.getElementById('material-select');
      const mats = [...new Set(all.map((s) => s.material).filter((m) => m && m !== '—'))].sort();
      const prevMat = this._material;
      matSel.innerHTML =
        `<option value="ALL">${escapeHtml(this._t('all_mat'))} (${mats.length})</option>` +
        mats.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');
      matSel.value = mats.includes(prevMat) ? prevMat : 'ALL';
      this._material = matSel.value;

      const hideArchived = this._isHideArchived();
      const filtered = all.filter((s) => {
        if (hideArchived && s.archived && this._status !== 'ARCHIVED') return false;
        if (this._material !== 'ALL' && s.material !== this._material) return false;
        if (this._status === 'AMS' && !s.ams) return false;
        if (this._status === 'NONEMPTY' && s.remaining <= 0) return false;
        if (this._status === 'LOW' && (s.remaining <= 0 || s.remaining >= 100)) return false;
        if (this._status === 'EMPTY' && s.remaining > 0) return false;
        if (this._status === 'NO_NFC' && s.tags.trim().length > 0) return false;
        if (this._status === 'ARCHIVED' && !s.archived) return false;
        if (this._search) {
          const hay = `#${s.id} ${s.vendor} ${s.name} ${s.material} ${s.tags} ${s.ams?.label || ''}`.toLowerCase();
          if (!hay.includes(this._search)) return false;
        }
        return true;
      });

      const dir = this._sortDir === 'desc' ? -1 : 1;
      filtered.sort((a, b) => {
        if (this._sortKey === 'id') return (a.id - b.id) * dir;
        if (this._sortKey === 'weight') return (a.remaining - b.remaining) * dir;
        if (this._sortKey === 'vendor') return a.vendor.localeCompare(b.vendor) * dir;
        if (this._sortKey === 'material') return a.material.localeCompare(b.material) * dir;
        const na = `${a.vendor} ${a.name}`;
        const nb = `${b.vendor} ${b.name}`;
        return na.localeCompare(nb) * dir;
      });

      const totalKg = (filtered.reduce((sum, s) => sum + s.remaining, 0) / 1000).toFixed(2);
      sr.getElementById('summary').textContent = `${filtered.length} ${this._t('of')} ${all.length} ${this._t('spools')} · ${totalKg} kg`;

      const tbody = sr.getElementById('tbody');
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty">${escapeHtml(this._t('empty_msg'))}</td></tr>`;
        return;
      }

      const baseUrl = resolveSpoolmanUrl(this._hass?.states);

      tbody.innerHTML = filtered
        .map((s) => {
          const barColor = s.pct > 30 ? '#22c55e' : s.pct > 10 ? '#f59e0b' : '#ef4444';
          return `
            <tr data-spool-id="${s.id}" class="${s.ams ? 'in-ams-row' : ''}" style="${s.archived ? 'opacity:0.74;' : ''}">
              <td><div class="swatch" style="background:${escapeHtml(s.hex)};"></div></td>
              <td class="id-cell">#${s.id}${s.ams ? `<span class="ams-pill" style="${this._printerColorStyle(s.ams.label)}">${escapeHtml(s.ams.label)}</span>` : ''}</td>
              <td>${escapeHtml(s.vendor)}</td>
              <td>${escapeHtml(s.name)}${s.archived ? `<span class="archive-pill">${escapeHtml(this._t('archive_badge'))}</span>` : ''}${s.clim ? `<span class="clim-pill">${escapeHtml(s.clim)}</span>` : ''}</td>
              <td><span class="mat-pill">${escapeHtml(s.material)}</span></td>
              <td class="weight-cell">
                <div class="weight-top">
                  <span>${Math.round(s.remaining)} g</span>
                  <span class="weight-pct">${Math.round(s.pct)}%</span>
                </div>
                <div class="bar-bg">
                  <div class="bar-fill" style="width:${s.pct.toFixed(1)}%;background:${barColor};"></div>
                </div>
              </td>
              <td class="link-cell">
                <a class="row-ext-link" href="${baseUrl}/spool/show/${s.id}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(this._t('open_tip'))} #${s.id}">
                  <ha-icon icon="mdi:open-in-new"></ha-icon>
                </a>
              </td>
            </tr>
          `;
        })
        .join('');

      tbody.querySelectorAll('.row-ext-link').forEach((a) => {
        a.addEventListener('click', (ev) => ev.stopPropagation());
      });

      tbody.querySelectorAll('tr[data-spool-id]').forEach((row) => {
        row.addEventListener('click', () => {
          const sid = Number(row.getAttribute('data-spool-id'));
          const spoolObj = filtered.find((x) => x.id === sid);
          window.dispatchEvent(
            new CustomEvent('ll-custom', {
              detail: {
                spool_detail: {
                  spool_id: sid,
                  slot_entity: spoolObj?.ams?.slot,
                  tray_entity: spoolObj?.ams?.tray,
                  title: spoolObj?.ams?.title || this._t('title'),
                },
              },
            })
          );
        });
      });
    }
  }

  if (!customElements.get('spoolman-library-card')) {
    customElements.define('spoolman-library-card', SpoolmanLibraryCard);
  }

  class SpoolmanLibraryCardEditor extends HTMLElement {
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
      return (LIB_I18N[lang] && LIB_I18N[lang][k]) || LIB_I18N.en[k] || k;
    }

    _build() {
      this._built = true;
      this.shadowRoot.innerHTML = `
        <style>
          .ed { display: flex; flex-direction: column; gap: 12px; padding: 6px 0; font-family: var(--ha-font-family, system-ui, sans-serif); }
          .row { display: flex; flex-direction: column; gap: 4px; }
          .chk { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; }
          label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color, #64748b); }
          input[type="text"] { width: 100%; box-sizing: border-box; height: 38px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); padding: 0 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; }
        </style>
        <div class="ed">
          <div class="row">
            <label for="ed-title" id="lbl-title"></label>
            <input id="ed-title" type="text" />
          </div>
          <div class="chk">
            <label for="ed-arch" id="lbl-arch"></label>
            <input id="ed-arch" type="checkbox" />
          </div>
        </div>`;
      const emit = () => {
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
      };
      this.shadowRoot.getElementById('ed-title').oninput = (e) => {
        this._config = { ...this._config, title: e.target.value };
        emit();
      };
      this.shadowRoot.getElementById('ed-arch').onchange = (e) => {
        this._config = { ...this._config, hide_archived: e.target.checked };
        emit();
      };
      this._syncLabels();
    }

    _syncLabels() {
      const sr = this.shadowRoot;
      const t = sr.getElementById('lbl-title');
      const a = sr.getElementById('lbl-arch');
      if (t) t.textContent = this._t('ed_title');
      if (a) a.textContent = this._t('ed_hide_arch');
    }

    _sync() {
      const sr = this.shadowRoot;
      if (!sr) return;
      const t = sr.getElementById('ed-title');
      const a = sr.getElementById('ed-arch');
      if (t) t.value = this._config.title || '';
      if (a) a.checked = this._config.hide_archived === true;
    }
  }

  if (!customElements.get('spoolman-library-card-editor')) {
    customElements.define('spoolman-library-card-editor', SpoolmanLibraryCardEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'spoolman-library-card')) {
    window.customCards.push({
      type: 'spoolman-library-card',
      name: 'BambuSpool Filament Library',
      description: 'Searchable & filterable Spoolman filament inventory table',
      preview: true,
    });
  }
})();
