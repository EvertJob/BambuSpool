(() => {
  if (!window.__dryChartHistoryCache) {
    window.__dryChartHistoryCache = new Map();
  }

  const CHART_I18N = {
    nl: {
      temp: 'Temperatuur (°C)',
      hum: 'Luchtvochtigheid (%RH)',
      loading: 'Grafiekgegevens laden...',
      manual_empty: 'Geen sensormetingen bij handmatige registratie.',
      err_load: 'Historische grafiekdata kon niet worden geladen.',
      no_data: 'Nog geen temperatuur- of vochtigheidsmetingen beschikbaar.',
      samples: 'metingen',
      hum_short: 'Vochtigheid',
      locale: 'nl-NL',
      ed_session: 'Droogsessie',
      ed_latest: 'Nieuwste / actieve sessie',
      ed_prev: 'Eerdere sessie #{n}',
    },
    en: {
      temp: 'Temperature (°C)',
      hum: 'Humidity (%RH)',
      loading: 'Loading chart data...',
      manual_empty: 'No sensor measurements for manual entry.',
      err_load: 'Could not load historical chart data.',
      no_data: 'No temperature or humidity measurements available yet.',
      samples: 'samples',
      hum_short: 'Humidity',
      locale: 'en-GB',
      ed_session: 'Drying session',
      ed_latest: 'Latest / active session',
      ed_prev: 'Previous session #{n}',
    },
    de: {
      temp: 'Temperatur (°C)',
      hum: 'Luftfeuchtigkeit (%RH)',
      loading: 'Diagrammdaten werden geladen...',
      manual_empty: 'Keine Sensormessungen bei manueller Erfassung.',
      err_load: 'Historische Diagrammdaten konnten nicht geladen werden.',
      no_data: 'Noch keine Temperatur- oder Feuchtigkeitsmessungen verfügbar.',
      samples: 'Messungen',
      hum_short: 'Feuchtigkeit',
      locale: 'de-DE',
      ed_session: 'Trocknungssitzung',
      ed_latest: 'Neueste / aktive Sitzung',
      ed_prev: 'Vorherige Sitzung #{n}',
    },
    fr: {
      temp: 'Température (°C)',
      hum: 'Humidité (%RH)',
      loading: 'Chargement du graphique...',
      manual_empty: 'Aucune mesure capteur pour un enregistrement manuel.',
      err_load: 'Impossible de charger les données historiques.',
      no_data: 'Aucune mesure de température ou d’humidité disponible.',
      samples: 'mesures',
      hum_short: 'Humidité',
      locale: 'fr-FR',
      ed_session: 'Session de séchage',
      ed_latest: 'Dernière / session active',
      ed_prev: 'Session précédente #{n}',
    },
    es: {
      temp: 'Temperatura (°C)',
      hum: 'Humedad (%RH)',
      loading: 'Cargando datos del gráfico...',
      manual_empty: 'Sin mediciones de sensor para entrada manual.',
      err_load: 'No se pudieron cargar los datos históricos.',
      no_data: 'Aún no hay mediciones de temperatura o humedad.',
      samples: 'muestras',
      hum_short: 'Humedad',
      locale: 'es-ES',
      ed_session: 'Sesión de secado',
      ed_latest: 'Última / sesión activa',
      ed_prev: 'Sesión anterior #{n}',
    },
    it: {
      temp: 'Temperatura (°C)',
      hum: 'Umidità (%RH)',
      loading: 'Caricamento dati grafico...',
      manual_empty: 'Nessuna misurazione sensore per inserimento manuale.',
      err_load: 'Impossibile caricare i dati storici.',
      no_data: 'Nessuna misurazione di temperatura o umidità disponibile.',
      samples: 'campioni',
      hum_short: 'Umidità',
      locale: 'it-IT',
      ed_session: 'Sessione di essiccazione',
      ed_latest: 'Ultima / sessione attiva',
      ed_prev: 'Sessione precedente #{n}',
    },
    pl: {
      temp: 'Temperatura (°C)',
      hum: 'Wilgotność (%RH)',
      loading: 'Ładowanie danych wykresu...',
      manual_empty: 'Brak odczytów czujników dla wpisu ręcznego.',
      err_load: 'Nie udało się wczytać danych historycznych.',
      no_data: 'Brak pomiarów temperatury lub wilgotności.',
      samples: 'próbek',
      hum_short: 'Wilgotność',
      locale: 'pl-PL',
      ed_session: 'Sesja suszenia',
      ed_latest: 'Najnowsza / aktywna sesja',
      ed_prev: 'Poprzednia sesja #{n}',
    },
    pt: {
      temp: 'Temperatura (°C)',
      hum: 'Umidade (%RH)',
      loading: 'Carregando dados do gráfico...',
      manual_empty: 'Sem medições de sensor para entrada manual.',
      err_load: 'Não foi possível carregar os dados históricos.',
      no_data: 'Nenhuma medição de temperatura ou umidade disponível.',
      samples: 'amostras',
      hum_short: 'Umidade',
      locale: 'pt-PT',
      ed_session: 'Sessão de secagem',
      ed_latest: 'Última / sessão ativa',
      ed_prev: 'Sessão anterior #{n}',
    },
    cs: {
      temp: 'Teplota (°C)',
      hum: 'Vlhkost (%RH)',
      loading: 'Načítání dat grafu...',
      manual_empty: 'Žádná měření ze senzoru pro ruční záznam.',
      err_load: 'Historická data se nepodařilo načíst.',
      no_data: 'Zatím nejsou k dispozici žádná měření teploty ani vlhkosti.',
      samples: 'vzorků',
      hum_short: 'Vlhkost',
      locale: 'cs-CZ',
      ed_session: 'Sušicí relace',
      ed_latest: 'Nejnovější / aktivní relace',
      ed_prev: 'Předchozí relace #{n}',
    },
    zh: {
      temp: '温度 (°C)',
      hum: '湿度 (%RH)',
      loading: '正在加载图表数据...',
      manual_empty: '手动记录没有传感器测量数据。',
      err_load: '无法加载历史图表数据。',
      no_data: '暂无温度或湿度测量数据。',
      samples: '条样本',
      hum_short: '湿度',
      locale: 'zh-CN',
      ed_session: '烘干记录',
      ed_latest: '最新 / 当前进行中',
      ed_prev: '历史记录 #{n}',
    },
    sv: {
      temp: 'Temperatur (°C)',
      hum: 'Luftfuktighet (%RH)',
      loading: 'Läser in diagramdata...',
      manual_empty: 'Inga sensormätningar för manuell inmatning.',
      err_load: 'Kunde inte läsa in historisk diagramdata.',
      no_data: 'Inga temperatur- eller fuktmätningar tillgängliga ännu.',
      samples: 'mätningar',
      hum_short: 'Fuktighet',
      locale: 'sv-SE',
      ed_session: 'Torkningssession',
      ed_latest: 'Senaste / aktiv session',
      ed_prev: 'Tidigare session #{n}',
    },
    tr: {
      temp: 'Sıcaklık (°C)',
      hum: 'Nem (%RH)',
      loading: 'Grafik verileri yükleniyor...',
      manual_empty: 'Manuel giriş için sensör ölçümü yok.',
      err_load: 'Geçmiş grafik verileri yüklenemedi.',
      no_data: 'Henüz sıcaklık veya nem ölçümü yok.',
      samples: 'örnek',
      hum_short: 'Nem',
      locale: 'tr-TR',
      ed_session: 'Kurutma oturumu',
      ed_latest: 'En son / aktif oturum',
      ed_prev: 'Önceki oturum #{n}',
    },
  };

  const resolveDryingEntities = (session, states) => {
    if (!states) return { tempEntity: session?.temp_entity || '', humEntity: session?.hum_entity || '' };
    if (session?.temp_entity && states[session.temp_entity]) {
      return {
        tempEntity: session.temp_entity,
        humEntity: session.hum_entity && states[session.hum_entity] ? session.hum_entity : '',
      };
    }
    const hint = String(session?.printer_prefix || session?.source || '').toLowerCase().split(/\s+/)[0];
    let fallbackPair = null;
    for (const eid of Object.keys(states)) {
      const m = eid.match(/^sensor\.(.+)_ams_(\d+)_(temperatuur|temperature)$/);
      if (!m) continue;
      const px = m[1];
      const amsNum = m[2];
      const humEid =
        states[`sensor.${px}_ams_${amsNum}_vochtigheid`]
          ? `sensor.${px}_ams_${amsNum}_vochtigheid`
          : states[`sensor.${px}_ams_${amsNum}_humidity`]
            ? `sensor.${px}_ams_${amsNum}_humidity`
            : '';
      const pair = { tempEntity: eid, humEntity: humEid };
      if (!fallbackPair) fallbackPair = pair;
      if (hint && px.toLowerCase().startsWith(hint)) return pair;
    }
    return fallbackPair || { tempEntity: '', humEntity: '' };
  };

  const pad2 = (n) => String(n).padStart(2, '0');

  const formatTimeShort = (ms) => {
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return '';
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  };

  const formatDateTimeFull = (ms, locale = 'nl-NL') => {
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return '—';
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  };

  class SpoolmanDryingChart extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._hass = null;
      this._session = null;
      this._points = [];
      this._loading = false;
      this._error = '';
      this._lastFetchMs = 0;
      this._lastSessionKey = '';
      this._hoverIdx = null;
      this._renderedShell = false;
      this._resizeObs = null;
      this._config = null;
    }

    setConfig(config) {
      this._config = config || {};
      this._applyConfiguredSession();
    }

    static getConfigElement() {
      return document.createElement('spoolman-drying-chart-editor');
    }

    static getStubConfig() {
      return { session_index: 0 };
    }

    getCardSize() {
      return 4;
    }

    getGridOptions() {
      return {
        columns: 12,
        min_columns: 6,
        rows: 4,
        min_rows: 3,
      };
    }

    _applyConfiguredSession() {
      if (!this._config || !this._hass) return;
      const states = this._hass.states || {};
      const dryAttrs = (states['sensor.bambuspool_dry_log'] || states['sensor.spoolmanscale_dry_log'])?.attributes || {};
      const sessions = Array.isArray(dryAttrs.sessions) ? dryAttrs.sessions : [];
      const idx = Math.max(0, Number(this._config.session_index || 0));
      const picked = sessions[idx] || sessions[0] || null;
      if (picked) this.session = picked;
    }

    set hass(val) {
      this._hass = val;
      if (this._config) this._applyConfiguredSession();
      this._maybeRefreshData();
    }

    set session(val) {
      const prevKey = this._lastSessionKey;
      this._session = val || null;
      const nextKey = this._computeSessionKey(val);
      this._lastSessionKey = nextKey;
      if (prevKey !== nextKey) {
        this._points = [];
        this._lastFetchMs = 0;
        this._hoverIdx = null;
      }
      this._maybeRefreshData();
    }

    get session() {
      return this._session;
    }

    _computeSessionKey(s) {
      if (!s) return '';
      const sampleLen = Array.isArray(s.samples) ? s.samples.length : 0;
      return `${s.id || ''}|${s.start_ts || s.ts || ''}|${s.end_ts || ''}|${s.status || ''}|${sampleLen}`;
    }

    connectedCallback() {
      if (!this._renderedShell) {
        this._initShell();
        this._renderedShell = true;
      }
      if (!this._resizeObs && typeof ResizeObserver !== 'undefined') {
        const wrap = this.shadowRoot.getElementById('svg-wrap');
        if (wrap) {
          this._resizeObs = new ResizeObserver(() => {
            if (this._points.length) this._renderChart();
          });
          this._resizeObs.observe(wrap);
        }
      }
      this._maybeRefreshData();
    }

    disconnectedCallback() {
      if (this._resizeObs) {
        this._resizeObs.disconnect();
        this._resizeObs = null;
      }
    }

    _t(key) {
      const states = this._hass?.states || {};
      const pref =
        states['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
        'auto';
      const rawLang = pref !== 'auto' ? pref : String(this._hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
      const dict = CHART_I18N[rawLang] || CHART_I18N.en;
      return dict[key] || CHART_I18N.en[key] || key;
    }

    _initShell() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            width: 100%;
          }
          .chart-box {
            background: rgba(148, 163, 184, 0.06);
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 14px;
            padding: 12px 14px 10px;
            position: relative;
          }
          .legend {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 8px;
            font-size: 12px;
          }
          .legend-items {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
          }
          .leg-item {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-weight: 600;
            color: var(--primary-text-color, #0f172a);
          }
          .leg-dot {
            width: 10px;
            height: 10px;
            border-radius: 999px;
            display: inline-block;
          }
          .leg-meta {
            font-size: 11.5px;
            color: var(--secondary-text-color, #64748b);
          }
          .svg-wrap {
            position: relative;
            width: 100%;
            touch-action: pan-y;
          }
          svg {
            display: block;
            width: 100%;
            height: 190px;
            overflow: visible;
          }
          .tooltip {
            position: absolute;
            top: 6px;
            pointer-events: none;
            background: rgba(15, 23, 42, 0.92);
            color: #f8fafc;
            border-radius: 9px;
            padding: 6px 10px;
            font-size: 11.5px;
            line-height: 1.45;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28);
            white-space: nowrap;
            z-index: 5;
            display: none;
          }
          .empty-state {
            height: 110px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--secondary-text-color, #64748b);
            font-size: 12.5px;
            text-align: center;
          }
        </style>
        <div class="chart-box">
          <div class="legend">
            <div class="legend-items">
              <span class="leg-item"><span class="leg-dot" style="background:#f97316;"></span><span id="lbl-temp">${this._t('temp')}</span></span>
              <span class="leg-item"><span class="leg-dot" style="background:#0ea5e9;"></span><span id="lbl-hum">${this._t('hum')}</span></span>
            </div>
            <div class="leg-meta" id="chart-meta"></div>
          </div>
          <div class="svg-wrap" id="svg-wrap">
            <div class="empty-state" id="chart-empty">${this._t('loading')}</div>
            <svg id="chart-svg" viewBox="0 0 600 190" style="display:none;"></svg>
            <div class="tooltip" id="chart-tooltip"></div>
          </div>
        </div>
      `;
    }

    async _maybeRefreshData() {
      if (!this._renderedShell || !this._session) return;

      const s = this._session;
      const isActive = s.status === 'active';
      const rawSamples = Array.isArray(s.samples) ? s.samples : [];
      const parsedSamples = rawSamples
        .map((p) => ({
          ms: new Date(p.ts).getTime(),
          t: p.t !== null && p.t !== undefined ? Number(p.t) : null,
          h: p.h !== null && p.h !== undefined ? Number(p.h) : null,
        }))
        .filter((p) => Number.isFinite(p.ms) && (Number.isFinite(p.t) || Number.isFinite(p.h)))
        .sort((a, b) => a.ms - b.ms);

      const startIso = s.start_ts || s.ts;
      const startMs = startIso ? new Date(startIso).getTime() : NaN;
      const endMs = s.end_ts ? new Date(s.end_ts).getTime() : Date.now();
      const coversFullStart =
        parsedSamples.length >= 2 &&
        Number.isFinite(startMs) &&
        parsedSamples[0].ms - startMs <= 10 * 60000;
      const coversFullEnd =
        parsedSamples.length >= 2 &&
        (!s.end_ts || (Number.isFinite(endMs) && endMs - parsedSamples[parsedSamples.length - 1].ms <= 10 * 60000));

      if (!isActive && coversFullStart && coversFullEnd) {
        this._points = parsedSamples;
        this._renderChart();
        return;
      }

      const isManual = /^(handmatig|manual|manuell|manuel)$/i.test(String(s.source || '').trim());
      const { tempEntity, humEntity } = resolveDryingEntities(s, this._hass?.states);

      if ((isManual || (!tempEntity && !humEntity)) && parsedSamples.length === 0) {
        this._points = [];
        this._renderChart(isManual ? this._t('manual_empty') : this._t('no_data'));
        return;
      }

      if (!startIso || !Number.isFinite(startMs)) {
        this._points = parsedSamples;
        this._renderChart();
        return;
      }
      const cacheKey = `${startIso}__${s.end_ts || 'live'}__${tempEntity}`;

      if (!isActive && window.__dryChartHistoryCache.has(cacheKey)) {
        this._points = window.__dryChartHistoryCache.get(cacheKey);
        this._renderChart();
        return;
      }

      const now = Date.now();
      const minInterval = isActive ? 45000 : 120000;
      if (this._loading || (this._lastFetchMs > 0 && now - this._lastFetchMs < minInterval)) {
        if (parsedSamples.length > this._points.length) {
          this._points = parsedSamples;
          this._renderChart();
        }
        return;
      }

      if (!this._hass || typeof this._hass.callApi !== 'function' || (!tempEntity && !humEntity)) {
        this._points = parsedSamples;
        this._renderChart();
        return;
      }

      this._loading = true;
      this._lastFetchMs = now;
      try {
        const qStart = new Date(startMs - 60000).toISOString();
        const qEnd = new Date(endMs + 60000).toISOString();
        const filterIds = [tempEntity, humEntity].filter(Boolean).join(',');
        const path =
          `history/period/${encodeURIComponent(qStart)}` +
          `?filter_entity_id=${encodeURIComponent(filterIds)}` +
          `&end_time=${encodeURIComponent(qEnd)}` +
          `&minimal_response&no_attributes`;
        const resp = await this._hass.callApi('GET', path);
        const merged = this._mergeHistoryResponse(resp, parsedSamples, startMs, endMs, tempEntity, humEntity);

        if (isActive && this._hass.states) {
          const liveT = tempEntity ? Number(this._hass.states[tempEntity]?.state) : NaN;
          const liveH = humEntity ? Number(this._hass.states[humEntity]?.state) : NaN;
          if (Number.isFinite(liveT) || Number.isFinite(liveH)) {
            const last = merged[merged.length - 1];
            if (!last || Date.now() - last.ms > 15000 || last.t !== liveT || last.h !== liveH) {
              merged.push({
                ms: Date.now(),
                t: Number.isFinite(liveT) ? liveT : last?.t ?? null,
                h: Number.isFinite(liveH) ? liveH : last?.h ?? null,
              });
            }
          }
        }

        this._points = merged;
        if (!isActive && merged.length > 0) {
          window.__dryChartHistoryCache.set(cacheKey, merged);
        }
        this._renderChart();
      } catch (_err) {
        this._points = parsedSamples;
        this._renderChart(parsedSamples.length ? '' : this._t('err_load'));
      } finally {
        this._loading = false;
      }
    }

    _mergeHistoryResponse(resp, existingSamples, startMs, endMs, tempEntity, humEntity) {
      const events = [];
      if (Array.isArray(resp)) {
        for (const series of resp) {
          if (!Array.isArray(series) || !series.length) continue;
          const seriesEid = series[0]?.entity_id;
          if (seriesEid !== tempEntity && seriesEid !== humEntity) continue;
          const seriesType = seriesEid === tempEntity ? 't' : 'h';
          for (const item of series) {
            const ms = new Date(item.last_changed || item.last_updated).getTime();
            const val = Number(item.state);
            if (!Number.isFinite(ms) || !Number.isFinite(val)) continue;
            if (ms < startMs - 60000 || ms > endMs + 15000) continue;
            events.push({ ms, type: seriesType, val });
          }
        }
      }
      events.sort((a, b) => a.ms - b.ms);

      const timeline = [];
      let curT = null;
      let curH = null;

      for (const ev of events) {
        if (ev.type === 't') curT = ev.val;
        else curH = ev.val;

        const prev = timeline[timeline.length - 1];
        if (prev && Math.abs(ev.ms - prev.ms) < 20000) {
          prev.t = curT;
          prev.h = curH;
        } else {
          timeline.push({ ms: ev.ms, t: curT, h: curH });
        }
      }

      for (const s of existingSamples) {
        const dup = timeline.find((p) => Math.abs(p.ms - s.ms) < 25000);
        if (!dup) {
          timeline.push({ ...s });
        }
      }
      timeline.sort((a, b) => a.ms - b.ms);

      let lastT = timeline.find((p) => Number.isFinite(p.t))?.t ?? null;
      let lastH = timeline.find((p) => Number.isFinite(p.h))?.h ?? null;
      for (const p of timeline) {
        if (Number.isFinite(p.t)) lastT = p.t;
        else p.t = lastT;
        if (Number.isFinite(p.h)) lastH = p.h;
        else p.h = lastH;
      }

      if (timeline.length > 160) {
        const step = Math.ceil(timeline.length / 160);
        const sampled = timeline.filter((_, i) => i % step === 0 || i === timeline.length - 1);
        return sampled;
      }
      return timeline;
    }

    _renderChart(emptyOverride = '') {
      const sr = this.shadowRoot;
      const svg = sr.getElementById('chart-svg');
      const emptyEl = sr.getElementById('chart-empty');
      const metaEl = sr.getElementById('chart-meta');
      const tooltip = sr.getElementById('chart-tooltip');
      if (!svg || !emptyEl || !metaEl) return;

      const lblT = sr.getElementById('lbl-temp');
      const lblH = sr.getElementById('lbl-hum');
      if (lblT) lblT.textContent = this._t('temp');
      if (lblH) lblH.textContent = this._t('hum');

      const pts = this._points;
      if (!pts.length) {
        svg.style.display = 'none';
        emptyEl.style.display = 'flex';
        emptyEl.textContent = emptyOverride || this._t('no_data');
        metaEl.textContent = '';
        return;
      }

      emptyEl.style.display = 'none';
      svg.style.display = 'block';

      const tVals = pts.map((p) => p.t).filter(Number.isFinite);
      const hVals = pts.map((p) => p.h).filter(Number.isFinite);

      const minT = tVals.length ? Math.floor(Math.min(...tVals) - 2) : 20;
      const maxT = tVals.length ? Math.ceil(Math.max(...tVals) + 2) : 60;
      const spanT = Math.max(5, maxT - minT);

      const minH = hVals.length ? Math.max(0, Math.floor(Math.min(...hVals) - 5)) : 0;
      const maxH = hVals.length ? Math.min(100, Math.ceil(Math.max(...hVals) + 5)) : 100;
      const spanH = Math.max(10, maxH - minH);

      const latest = pts[pts.length - 1];
      metaEl.textContent = [
        Number.isFinite(latest.t) ? `${latest.t.toFixed(1)} °C` : null,
        Number.isFinite(latest.h) ? `${Math.round(latest.h)}% RH` : null,
        `${pts.length} ${this._t('samples')}`,
      ]
        .filter(Boolean)
        .join(' · ');

      const wrapEl = sr.getElementById('svg-wrap');
      const measuredW = Math.round(wrapEl?.clientWidth || 0);
      const W = measuredW >= 240 ? measuredW : 600;
      const H = 190;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const padL = 38;
      const padR = 38;
      const padT = 12;
      const padB = 26;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const minMs = pts[0].ms;
      const maxMs = pts.length > 1 ? pts[pts.length - 1].ms : minMs + 60000;
      const spanMs = Math.max(60000, maxMs - minMs);

      const xFor = (ms) => padL + ((ms - minMs) / spanMs) * plotW;
      const yTemp = (t) => padT + plotH - ((t - minT) / spanT) * plotH;
      const yHum = (h) => padT + plotH - ((h - minH) / spanH) * plotH;

      const gridLines = [0, 0.25, 0.5, 0.75, 1]
        .map((frac) => {
          const y = (padT + plotH * (1 - frac)).toFixed(1);
          const tLabel = Math.round(minT + spanT * frac);
          const hLabel = Math.round(minH + spanH * frac);
          return `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="3 3" />
            <text x="${padL - 6}" y="${Number(y) + 4}" text-anchor="end" font-size="10.5" fill="#f97316" font-weight="600">${tLabel}°</text>
            <text x="${W - padR + 6}" y="${Number(y) + 4}" text-anchor="start" font-size="10.5" fill="#0ea5e9" font-weight="600">${hLabel}%</text>
          `;
        })
        .join('');

      const xTicks = [0, 0.33, 0.66, 1]
        .map((frac) => {
          const ms = minMs + spanMs * frac;
          const x = (padL + plotW * frac).toFixed(1);
          return `<text x="${x}" y="${H - 6}" text-anchor="middle" font-size="10.5" fill="#64748b">${formatTimeShort(ms)}</text>`;
        })
        .join('');

      const buildPath = (getter, yFn) => {
        const coords = [];
        for (const p of pts) {
          const v = getter(p);
          if (!Number.isFinite(v)) continue;
          coords.push(`${xFor(p.ms).toFixed(1)},${yFn(v).toFixed(1)}`);
        }
        return coords.length >= 2 ? `M ${coords.join(' L ')}` : '';
      };

      const tempPath = buildPath((p) => p.t, yTemp);
      const humPath = buildPath((p) => p.h, yHum);

      const singleDots =
        pts.length === 1
          ? `
            ${Number.isFinite(pts[0].t) ? `<circle cx="${xFor(pts[0].ms)}" cy="${yTemp(pts[0].t)}" r="4" fill="#f97316" />` : ''}
            ${Number.isFinite(pts[0].h) ? `<circle cx="${xFor(pts[0].ms)}" cy="${yHum(pts[0].h)}" r="4" fill="#0ea5e9" />` : ''}
          `
          : '';

      svg.innerHTML = `
        ${gridLines}
        ${xTicks}
        ${humPath ? `<path d="${humPath}" fill="none" stroke="#0ea5e9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${tempPath ? `<path d="${tempPath}" fill="none" stroke="#f97316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${singleDots}
        <line id="hover-line" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="rgba(100,116,139,0.55)" stroke-width="1" stroke-dasharray="3 3" style="display:none;" />
        <circle id="hover-dot-t" cx="0" cy="0" r="4.5" fill="#f97316" stroke="#fff" stroke-width="1.5" style="display:none;" />
        <circle id="hover-dot-h" cx="0" cy="0" r="4.5" fill="#0ea5e9" stroke="#fff" stroke-width="1.5" style="display:none;" />
        <rect id="hover-capture" x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor:crosshair;" />
      `;

      const capture = svg.getElementById('hover-capture');
      const hoverLine = svg.getElementById('hover-line');
      const dotT = svg.getElementById('hover-dot-t');
      const dotH = svg.getElementById('hover-dot-h');

      const updateHover = (clientX) => {
        const rect = svg.getBoundingClientRect();
        if (!rect.width) return;
        const svgX = ((clientX - rect.left) / rect.width) * W;
        const clampedX = Math.max(padL, Math.min(W - padR, svgX));
        const targetMs = minMs + ((clampedX - padL) / plotW) * spanMs;

        let best = pts[0];
        let bestDist = Infinity;
        for (const p of pts) {
          const d = Math.abs(p.ms - targetMs);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        if (!best) return;

        const bx = xFor(best.ms);
        hoverLine.setAttribute('x1', bx);
        hoverLine.setAttribute('x2', bx);
        hoverLine.style.display = 'block';

        if (Number.isFinite(best.t)) {
          dotT.setAttribute('cx', bx);
          dotT.setAttribute('cy', yTemp(best.t));
          dotT.style.display = 'block';
        } else {
          dotT.style.display = 'none';
        }

        if (Number.isFinite(best.h)) {
          dotH.setAttribute('cx', bx);
          dotH.setAttribute('cy', yHum(best.h));
          dotH.style.display = 'block';
        } else {
          dotH.style.display = 'none';
        }

        tooltip.innerHTML = `
          <div style="font-weight:700;margin-bottom:2px;">${formatDateTimeFull(best.ms, this._t('locale'))}</div>
          ${Number.isFinite(best.t) ? `<div><span style="color:#fb923c;">&#9679;</span> Temp: <b>${best.t.toFixed(1)} °C</b></div>` : ''}
          ${Number.isFinite(best.h) ? `<div><span style="color:#38bdf8;">&#9679;</span> ${this._t('hum_short')}: <b>${Math.round(best.h)}% RH</b></div>` : ''}
        `;
        tooltip.style.display = 'block';
        const pct = (bx / W) * 100;
        tooltip.style.left = pct > 62 ? 'auto' : `${pct}%`;
        tooltip.style.right = pct > 62 ? `${100 - pct}%` : 'auto';
      };

      const hideHover = () => {
        hoverLine.style.display = 'none';
        dotT.style.display = 'none';
        dotH.style.display = 'none';
        tooltip.style.display = 'none';
      };

      capture.addEventListener('mousemove', (e) => updateHover(e.clientX));
      capture.addEventListener('touchstart', (e) => {
        if (e.touches?.[0]) updateHover(e.touches[0].clientX);
      }, { passive: true });
      capture.addEventListener('touchmove', (e) => {
        if (e.touches?.[0]) updateHover(e.touches[0].clientX);
      }, { passive: true });
      capture.addEventListener('mouseleave', hideHover);
      capture.addEventListener('touchend', hideHover);
    }
  }

  if (!customElements.get('spoolman-drying-chart')) {
    customElements.define('spoolman-drying-chart', SpoolmanDryingChart);
  }

  class SpoolmanDryingChartEditor extends HTMLElement {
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
      return (CHART_I18N[lang] && CHART_I18N[lang][k]) || CHART_I18N.en[k] || k;
    }

    _build() {
      this._built = true;
      this.shadowRoot.innerHTML = `
        <style>
          .ed { display: flex; flex-direction: column; gap: 10px; padding: 6px 0; font-family: var(--ha-font-family, system-ui, sans-serif); }
          .row { display: flex; flex-direction: column; gap: 4px; }
          label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color, #64748b); }
          select { width: 100%; box-sizing: border-box; height: 38px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); padding: 0 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #0f172a); font: inherit; }
        </style>
        <div class="ed">
          <div class="row">
            <label for="ed-sess" id="lbl-sess"></label>
            <select id="ed-sess"></select>
          </div>
        </div>`;
      this.shadowRoot.getElementById('ed-sess').onchange = (e) => {
        this._config = { ...this._config, session_index: Number(e.target.value) };
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
      };
      this._syncLabels();
    }

    _syncLabels() {
      const sr = this.shadowRoot;
      const lbl = sr.getElementById('lbl-sess');
      if (lbl) lbl.textContent = this._t('ed_session');
      const sel = sr.getElementById('ed-sess');
      if (sel) {
        const cur = String(this._config.session_index ?? 0);
        sel.innerHTML = `<option value="0">${this._t('ed_latest')}</option>` +
          [1, 2, 3, 4, 5].map((n) => `<option value="${n}">${this._t('ed_prev').replace('{n}', String(n))}</option>`).join('');
        sel.value = cur;
      }
    }

    _sync() {
      const sel = this.shadowRoot?.getElementById('ed-sess');
      if (sel) sel.value = String(this._config.session_index ?? 0);
    }
  }

  if (!customElements.get('spoolman-drying-chart-editor')) {
    customElements.define('spoolman-drying-chart-editor', SpoolmanDryingChartEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'spoolman-drying-chart')) {
    window.customCards.push({
      type: 'spoolman-drying-chart',
      name: 'BambuSpool Drying Chart',
      description: 'Live and historical AMS drying temperature & humidity chart',
      preview: true,
    });
  }
})();
