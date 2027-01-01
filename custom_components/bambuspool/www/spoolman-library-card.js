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
    for (const eid of Object.keys(states).sort()) {
      const m = eid.match(/^sensor\.(.+)_ams_(\d+)_tray_(\d+)$/);
      if (!m) continue;
      const px = m[1];
      const amsNum = Number(m[2]);
      const slotNum = Number(m[3]);
      const short = px.split('_')[0];
      const shortUp = short.toUpperCase();
      const pCfg = cfgByPrefix.get(px);
      if (pCfg && pCfg.enabled === false) continue;
      const pName = pCfg?.name || `Bambu Lab ${shortUp}`;
      const pShort = pCfg?.scaleName || shortUp;
      const candidates = [
        `sensor.bambuspool_${px}_ams_${amsNum}_slot_${slotNum}_spool`,
        ...(amsNum === 1 ? [`sensor.${short}_ams_slot_${slotNum}_spool`, `sensor.${px}_ams_slot_${slotNum}_spool`] : []),
        `input_number.ams_${px}_ams_${amsNum}_slot_${slotNum}_spool_id`,
      ];
      const slotEid = candidates.find((c) => states[c]) || candidates[candidates.length - 1];
      const label = amsNum > 1 ? `${pShort} · A${amsNum}S${slotNum}` : `${pShort} · S${slotNum}`;
      const title = `${pName} · AMS${amsNum > 1 ? ` ${amsNum}` : ''} Slot ${slotNum}`;
      slots.push({ slot: slotEid, tray: eid, label, title });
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
            display: inline-block;
            margin-left: 6px;
            padding: 2px 7px;
            border-radius: 999px;
            font-size: 10.5px;
            font-weight: 700;
            background: rgba(59, 130, 246, 0.16);
            color: #3b82f6;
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
        </style>
        <ha-card>
          <div class="header">
            <div class="title-wrap">
              <ha-icon icon="mdi:bookshelf"></ha-icon>
              <span class="title" id="lib-title">${this._t('title')}</span>
            </div>
            <div class="header-right">
              <div class="summary" id="summary">${this._t('loading')}</div>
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
      const prefix = String(label || '').split(':')[0].trim().toLowerCase();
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
      return `background:rgba(${r},${g},${b},0.14);color:${hex};border:1px solid rgba(${r},${g},${b},0.28);`;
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
            <tr data-spool-id="${s.id}" style="${s.archived ? 'opacity:0.74;' : ''}">
              <td><div class="swatch" style="background:${escapeHtml(s.hex)};"></div></td>
              <td class="id-cell">#${s.id}${s.ams ? `<span class="ams-pill" style="${this._printerColorStyle(s.ams.label)}">${escapeHtml(s.ams.label)}</span>` : ''}</td>
              <td>${escapeHtml(s.vendor)}</td>
              <td>${escapeHtml(s.name)}${s.archived ? `<span class="archive-pill">${escapeHtml(this._t('archive_badge'))}</span>` : ''}</td>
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
