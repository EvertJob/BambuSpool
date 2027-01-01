(() => {
  if (window.__spoolDetailPopupRegistered) return;
  window.__spoolDetailPopupRegistered = true;

  const POPUP_I18N = {
    nl: {
      spool: 'Spoel', empty: 'Leeg', empty_slot: 'Leeg slot', archive: 'Archief',
      back: 'Terug', close: 'Sluiten', mat_size: 'Materiaal & maat',
      dry_set: 'Drooginstelling', rem_weight: 'Resterend gewicht', start_tare: 'Start / Tarra',
      used: 'Verbruikt', rem_len: 'Resterende lengte', last_weigh: 'Laatste weging',
      last_used: 'Laatst gebruikt', last_dried: 'Laatst gedroogd',
      print_hist_hdr: 'Printgeschiedenis (klik op een print voor details)',
      no_prints_spool: 'Nog geen prints gelogd voor deze spoel.',
      dry_hist: 'Drooghistorie', no_dry_spool: 'Nog geen droogsessies vastgelegd voor deze spoel.',
      failed: 'Mislukt', completed: 'Voltooid', used_this: 'Verbruikt (deze spoel)',
      fil_cost: 'Filamentkosten', clear_slot: 'Slot leegmaken', dried_today: 'Gedroogd vandaag',
      archive_btn: 'Archiveren', unarchive_btn: 'Uit archief halen',
      sess: 'sessie', sess_pl: 'sessies', spools: 'Spoelen',
      active: 'Actief', finished: 'Afgerond', unknown: 'Onbekend',
      print_img: 'Printafbeelding', click_zoom: 'Klik om te vergroten',
      loading_ams: 'Bezig met laden in AMS...', dried_saved: 'Droogdatum opgeslagen!',
      archive_err: 'Fout bij archiveren',
      rename_job: 'Hernoemen', job_name_ph: 'Taaknaam...', job_renamed: 'Taaknaam opgeslagen!', rename_err: 'Opslaan mislukt',
      save_btn: 'Opslaan', print_time: 'Printtijd', finished_at: 'Afgerond op',
      spools_used_cnt: 'Aantal gebruikte rollen', spools_unit: 'rollen',
      total_print_w: 'Totaal printgewicht', share: 'aandeel', est_len: 'Geschatte lengte',
      layers: 'Aantal lagen', fill_price: 'Vul prijs in bij Spoolman',
      spools_in_print: 'Gebruikte rollen in deze print', of_print: 'van print',
      spools_used_sub: 'rollen gebruikt', print_details: 'Printdetails',
      clearing_slot: 'Slot wordt leeggemaakt...', slot_cleared: 'is leeggemaakt.', clear_err: 'Fout bij leegmaken',
      saving_dry_date: 'Droogdatum opslaan...', save_err: 'Fout bij opslaan', manual: 'Handmatig',
      archiving: 'Spoel wordt gearchiveerd...', archived_done: 'gearchiveerd in Spoolman (niet verwijderd).',
      unarchiving: 'Spoel wordt hersteld uit archief...', unarchived_done: 'hersteld uit archief.',
      unarchive_err: 'Fout bij herstellen',
    },
    en: {
      spool: 'Spool', empty: 'Empty', empty_slot: 'Empty slot', archive: 'Archived',
      back: 'Back', close: 'Close', mat_size: 'Material & size',
      dry_set: 'Drying setting', rem_weight: 'Remaining weight', start_tare: 'Initial / Tare',
      used: 'Used', rem_len: 'Remaining length', last_weigh: 'Last weighed',
      last_used: 'Last used', last_dried: 'Last dried',
      print_hist_hdr: 'Print history (tap a print for details)',
      no_prints_spool: 'No prints logged for this spool yet.',
      dry_hist: 'Drying history', no_dry_spool: 'No drying sessions recorded for this spool yet.',
      failed: 'Failed', completed: 'Completed', used_this: 'Used (this spool)',
      fil_cost: 'Filament cost', clear_slot: 'Clear slot', dried_today: 'Dried today',
      archive_btn: 'Archive', unarchive_btn: 'Unarchive',
      sess: 'session', sess_pl: 'sessions', spools: 'Spools',
      active: 'Active', finished: 'Finished', unknown: 'Unknown',
      print_img: 'Print preview', click_zoom: 'Click to enlarge',
      loading_ams: 'Loading into AMS...', dried_saved: 'Drying date saved!',
      archive_err: 'Archive failed',
      rename_job: 'Rename', job_name_ph: 'Job name...', job_renamed: 'Job renamed!', rename_err: 'Rename failed',
      save_btn: 'Save', print_time: 'Print time', finished_at: 'Finished at',
      spools_used_cnt: 'Spools used', spools_unit: 'spools',
      total_print_w: 'Total print weight', share: 'share', est_len: 'Estimated length',
      layers: 'Layers', fill_price: 'Set price in Spoolman',
      spools_in_print: 'Spools used in this print', of_print: 'of print',
      spools_used_sub: 'spools used', print_details: 'Print details',
      clearing_slot: 'Clearing slot...', slot_cleared: 'cleared.', clear_err: 'Clear failed',
      saving_dry_date: 'Saving drying date...', save_err: 'Save failed', manual: 'Manual',
      archiving: 'Archiving spool...', archived_done: 'archived in Spoolman (not deleted).',
      unarchiving: 'Restoring spool from archive...', unarchived_done: 'restored from archive.',
      unarchive_err: 'Restore failed',
    },
    de: {
      spool: 'Spule', empty: 'Leer', empty_slot: 'Leerer Slot', archive: 'Archiv',
      back: 'Zurück', close: 'Schließen', mat_size: 'Material & Größe',
      dry_set: 'Trocknungseinstellung', rem_weight: 'Restgewicht', start_tare: 'Start / Tara',
      used: 'Verbraucht', rem_len: 'Restlänge', last_weigh: 'Letzte Wägung',
      last_used: 'Zuletzt verwendet', last_dried: 'Zuletzt getrocknet',
      print_hist_hdr: 'Druckverlauf (für Details antippen)',
      no_prints_spool: 'Noch keine Drucke für diese Spule erfasst.',
      dry_hist: 'Trocknungsverlauf', no_dry_spool: 'Noch keine Trocknungsvorgänge für diese Spule erfasst.',
      failed: 'Fehlgeschlagen', completed: 'Abgeschlossen', used_this: 'Verbraucht (diese Spule)',
      fil_cost: 'Filamentkosten', clear_slot: 'Slot leeren', dried_today: 'Heute getrocknet',
      archive_btn: 'Archivieren', unarchive_btn: 'Aus Archiv holen',
      sess: 'Vorgang', sess_pl: 'Vorgänge', spools: 'Spulen',
      active: 'Aktiv', finished: 'Abgeschlossen', unknown: 'Unbekannt',
      print_img: 'Druckvorschau', click_zoom: 'Zum Vergrößern klicken',
      loading_ams: 'Wird ins AMS geladen...', dried_saved: 'Trocknungsdatum gespeichert!',
      archive_err: 'Archivierung fehlgeschlagen',
      rename_job: 'Umbenennen', job_name_ph: 'Auftragsname...', job_renamed: 'Name gespeichert!', rename_err: 'Speichern fehlgeschlagen',
      save_btn: 'Speichern', print_time: 'Druckzeit', finished_at: 'Abgeschlossen am',
      spools_used_cnt: 'Verwendete Spulen', spools_unit: 'Spulen',
      total_print_w: 'Gesamtdruckgewicht', share: 'Anteil', est_len: 'Geschätzte Länge',
      layers: 'Schichten', fill_price: 'Preis in Spoolman angeben',
      spools_in_print: 'Verwendete Spulen in diesem Druck', of_print: 'vom Druck',
      spools_used_sub: 'Spulen verwendet', print_details: 'Druckdetails',
      clearing_slot: 'Slot wird geleert...', slot_cleared: 'geleert.', clear_err: 'Leeren fehlgeschlagen',
      saving_dry_date: 'Trocknungsdatum speichern...', save_err: 'Speichern fehlgeschlagen', manual: 'Manuell',
      archiving: 'Spule wird archiviert...', archived_done: 'in Spoolman archiviert (nicht gelöscht).',
      unarchiving: 'Spule wird wiederhergestellt...', unarchived_done: 'aus Archiv wiederhergestellt.',
      unarchive_err: 'Wiederherstellen fehlgeschlagen',
    },
    fr: {
      spool: 'Bobine', empty: 'Vide', empty_slot: 'Emplacement vide', archive: 'Archivé',
      back: 'Retour', close: 'Fermer', mat_size: 'Matériau & taille',
      dry_set: 'Paramètre séchage', rem_weight: 'Poids restant', start_tare: 'Initial / Tare',
      used: 'Utilisé', rem_len: 'Longueur restante', last_weigh: 'Dernière pesée',
      last_used: 'Dernière utilisation', last_dried: 'Dernier séchage',
      print_hist_hdr: 'Historique (appuyer pour détails)',
      no_prints_spool: 'Aucune impression enregistrée pour cette bobine.',
      dry_hist: 'Historique de séchage', no_dry_spool: 'Aucune session de séchage pour cette bobine.',
      failed: 'Échoué', completed: 'Terminé', used_this: 'Utilisé (cette bobine)',
      fil_cost: 'Coût filament', clear_slot: 'Vider l’emplacement', dried_today: 'Séché aujourd’hui',
      archive_btn: 'Archiver', unarchive_btn: 'Désarchiver',
      sess: 'session', sess_pl: 'sessions', spools: 'Bobines',
      active: 'Actif', finished: 'Terminé', unknown: 'Inconnu',
      print_img: 'Aperçu', click_zoom: 'Cliquer pour agrandir',
      loading_ams: 'Chargement dans l’AMS...', dried_saved: 'Date de séchage enregistrée !',
      archive_err: 'Échec de l’archivage',
      rename_job: 'Renommer', job_name_ph: 'Nom de la tâche...', job_renamed: 'Nom enregistré !', rename_err: 'Échec',
      save_btn: 'Enregistrer', print_time: 'Durée', finished_at: 'Terminé le',
      spools_used_cnt: 'Bobines utilisées', spools_unit: 'bobines',
      total_print_w: 'Poids total', share: 'part', est_len: 'Longueur estimée',
      layers: 'Couches', fill_price: 'Définir le prix dans Spoolman',
      spools_in_print: 'Bobines utilisées', of_print: 'de l’impression',
      spools_used_sub: 'bobines utilisées', print_details: 'Détails',
      clearing_slot: 'Vidage de l’emplacement...', slot_cleared: 'vidé.', clear_err: 'Échec du vidage',
      saving_dry_date: 'Enregistrement de la date...', save_err: 'Échec', manual: 'Manuel',
      archiving: 'Archivage de la bobine...', archived_done: 'archivée dans Spoolman (non supprimée).',
      unarchiving: 'Restauration de la bobine...', unarchived_done: 'restaurée depuis les archives.',
      unarchive_err: 'Échec de la restauration',
    },
  };

  const _popupLang = () => {
    const ha = document.querySelector('home-assistant');
    const st = ha?.hass?.states || {};
    const pref = st['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
      st['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
      localStorage.getItem('bambuspool_lang') || 'auto';
    const raw = pref && pref !== 'auto' ? pref : String(ha?.hass?.language || navigator.language || 'en').slice(0, 2).toLowerCase();
    return POPUP_I18N[raw] ? raw : 'en';
  };
  const _pt = (k) => POPUP_I18N[_popupLang()]?.[k] || POPUP_I18N.en[k] || k;

  const normalizeHex = (raw) => {
    if (!raw || typeof raw !== 'string') return '';
    const cleaned = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) return `#${cleaned.toUpperCase()}`;
    if (/^[0-9a-fA-F]{8}$/.test(cleaned)) return `#${cleaned.slice(0, 6).toUpperCase()}`;
    return '';
  };

  const getContrastText = (hex) => {
    if (!hex) return '#F8FAFC';
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62 ? '#0F172A' : '#FFFFFF';
  };

  const formatDateTime = (iso) => {
    if (!iso || iso === 'unknown' || iso === 'unavailable') return '—';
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

  const formatNum = (val, decimals = 1, suffix = '') => {
    if (val === null || val === undefined || val === '' || val === 'unknown' || val === 'unavailable') return '—';
    const n = Number(val);
    if (Number.isNaN(n)) return String(val);
    const rounded = decimals === 0 ? Math.round(n) : Number(n.toFixed(decimals));
    return `${rounded}${suffix}`;
  };

  const formatDuration = (mins) => {
    const m = Number(mins);
    if (!Number.isFinite(m) || m <= 0) return '—';
    const r = Math.round(m);
    if (r >= 60) {
      const h = Math.floor(r / 60);
      const rem = r % 60;
      return `${h}u ${String(rem).padStart(2, '0')}m`;
    }
    return `${r} min`;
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
      const helperEid = `input_number.ams_${px}_ams_${amsNum}_slot_${slotNum}_spool_id`;
      const candidates = [
        `sensor.bambuspool_${px}_ams_${amsNum}_slot_${slotNum}_spool`,
        ...(amsNum === 1 ? [`sensor.${short}_ams_slot_${slotNum}_spool`, `sensor.${px}_ams_slot_${slotNum}_spool`] : []),
        helperEid,
      ];
      const slotEid = candidates.find((c) => states[c]) || helperEid;
      slots.push({
        slot: slotEid,
        tray: eid,
        helper: states[helperEid] ? helperEid : '',
        printerId: `${px}_ams_${amsNum}`,
        printerPrefix: px,
        amsNum,
        slotNum,
        title: `${pName} · AMS${amsNum > 1 ? ` ${amsNum}` : ''} Slot ${slotNum}`,
      });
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

  const formatEur = (val, currencyOverride) => {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return '—';
    const ha = document.querySelector('home-assistant');
    const cur = currencyOverride || ha?.hass?.config?.currency || 'EUR';
    const lang = ha?.hass?.language || 'nl-NL';
    try {
      return new Intl.NumberFormat(lang, { style: 'currency', currency: cur }).format(n);
    } catch (_e) {
      return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
    }
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const popupHistory = [];

  const closeModal = (clearHistory = true) => {
    const existing = document.getElementById('spool-detail-modal-host');
    if (existing) existing.remove();
    if (window.__spoolDetailEscHandler) {
      window.removeEventListener('keydown', window.__spoolDetailEscHandler);
      window.__spoolDetailEscHandler = null;
    }
    if (clearHistory) popupHistory.length = 0;
  };

  const openSpoolPopup = (cfg, opts = {}) => {
    if (opts.pushPrevious) {
      popupHistory.push(opts.pushPrevious);
    } else if (!opts.fromStack) {
      popupHistory.length = 0;
    }
    closeModal(false);

    const ha = document.querySelector('home-assistant');
    const states = ha?.hass?.states || {};
    const slot = cfg.slot_entity ? states[cfg.slot_entity] : null;
    const tray = cfg.tray_entity ? states[cfg.tray_entity] : null;

    const slotAttrs = slot?.attributes || {};
    const trayAttrs = tray?.attributes || {};

    const rawId = cfg.spool_id ?? slotAttrs.spool_id ?? slot?.state;
    const spoolId = Number(rawId);
    const hasSpool = Number.isFinite(spoolId) && spoolId > 0;
    const spool = hasSpool ? states[`sensor.spoolman_spool_${spoolId}`] : null;
    const allCachedList = states['sensor.bambuspool_archived_spools']?.attributes?.all_spools;
    const archivedList =
      states['sensor.bambuspool_archived_spools']?.attributes?.spools ||
      states['sensor.spoolman_archived_spools']?.attributes?.spools;
    const fallbackList = Array.isArray(allCachedList) && allCachedList.length ? allCachedList : archivedList;
    const archivedSpool =
      !spool && hasSpool && Array.isArray(fallbackList)
        ? fallbackList.find((x) => Number(x?.id) === spoolId) || null
        : null;
    const spoolExtruder = hasSpool ? states[`sensor.spoolman_spool_${spoolId}_extruder_temp`] : null;
    const spoolBed = hasSpool ? states[`sensor.spoolman_spool_${spoolId}_bed_temp`] : null;
    const spoolAttrs = spool?.attributes || archivedSpool || {};
    const spoolPriceEntity = hasSpool ? states[`sensor.spoolman_spool_${spoolId}_price`] : null;
    const rawSpoolPrice = Number(spoolPriceEntity?.state ?? spoolAttrs.price);
    const rawFilamentPrice = Number(spoolAttrs.filament_price);
    const spoolPrice =
      Number.isFinite(rawSpoolPrice) && rawSpoolPrice > 0
        ? rawSpoolPrice
        : Number.isFinite(rawFilamentPrice) && rawFilamentPrice > 0
          ? rawFilamentPrice
          : NaN;
    const hasPrice = Number.isFinite(spoolPrice) && spoolPrice > 0;
    const logSensor = states['sensor.bambuspool_print_log'] || states['sensor.spoolmanscale_print_log'];
    const drySensor = states['sensor.bambuspool_dry_log'] || states['sensor.spoolmanscale_dry_log'];
    const amsSlotsList = discoverAmsSlots(states);
    const rawDrySessions = Array.isArray(drySensor?.attributes?.sessions) ? drySensor.attributes.sessions : [];
    let spoolDrySessions = hasSpool
      ? rawDrySessions.filter((s) => Array.isArray(s.spools) && s.spools.map(Number).includes(spoolId))
      : [];
    if (hasSpool) {
      for (const eid of Object.keys(states)) {
        const dm = eid.match(/^binary_sensor\.(.+)_ams_(\d+)_(drogen|drying)$/);
        if (!dm || states[eid]?.state !== 'on') continue;
        const px = dm[1];
        const amsNum = Number(dm[2]);
        const unitSlots = amsSlotsList.filter((sl) => sl.printerPrefix === px && sl.amsNum === amsNum);
        const unitHasSpool = unitSlots.some((sl) => {
          const st = states[sl.slot];
          return Number(st?.attributes?.spool_id ?? st?.state ?? 0) === spoolId;
        });
        const srcLabel = `${px.split('_')[0].toUpperCase()} AMS${amsNum > 1 ? ` ${amsNum}` : ''}`;
        if (unitHasSpool && !spoolDrySessions.some((s) => s.status === 'active' && s.source === srcLabel)) {
          const startIso = states[eid]?.last_changed || new Date().toISOString();
          const targetTemp = Number(
            (states[`sensor.${px}_ams_${amsNum}_droogtemperatuur`] || states[`sensor.${px}_ams_${amsNum}_drying_temperature`])?.state
          );
          const targetDur = (
            states[`sensor.${px}_ams_${amsNum}_droogduur`] || states[`sensor.${px}_ams_${amsNum}_drying_time`]
          )?.state;
          spoolDrySessions = [
            {
              id: `live_${px}_ams_${amsNum}`,
              status: 'active',
              ts: startIso,
              start_ts: startIso,
              end_ts: null,
              source: srcLabel,
              printer_prefix: px,
              temp_entity: states[`sensor.${px}_ams_${amsNum}_temperatuur`]
                ? `sensor.${px}_ams_${amsNum}_temperatuur`
                : `sensor.${px}_ams_${amsNum}_temperature`,
              hum_entity: states[`sensor.${px}_ams_${amsNum}_vochtigheid`]
                ? `sensor.${px}_ams_${amsNum}_vochtigheid`
                : `sensor.${px}_ams_${amsNum}_humidity`,
              temp_c: Number.isFinite(targetTemp) ? Math.round(targetTemp) : null,
              duration: targetDur && targetDur !== 'unknown' ? String(targetDur) : null,
              spools: [spoolId],
              samples: [],
            },
            ...spoolDrySessions,
          ];
        }
      }
    }
    spoolDrySessions.sort(
      (a, b) => new Date(b.start_ts || b.ts || 0).getTime() - new Date(a.start_ts || a.ts || 0).getTime()
    );
    const lastDriedIso =
      (hasSpool && drySensor?.attributes?.logs ? drySensor.attributes.logs[String(spoolId)] : null) ||
      spoolDrySessions[0]?.start_ts ||
      spoolDrySessions[0]?.ts ||
      null;
    const spoolLogs =
      hasSpool && logSensor?.attributes?.logs && Array.isArray(logSensor.attributes.logs[String(spoolId)])
        ? logSensor.attributes.logs[String(spoolId)]
        : [];
    const currentAmsSlot =
      amsSlotsList.find((s) => s.slot === cfg.slot_entity) ||
      (hasSpool
        ? amsSlotsList.find((s) => {
            const st = states[s.slot];
            const sid = Number(st?.attributes?.spool_id ?? st?.state);
            return Number.isFinite(sid) && sid === spoolId;
          })
        : null);

    const hex =
      normalizeHex(spoolAttrs.filament_color_hex) ||
      normalizeHex(slotAttrs.color) ||
      normalizeHex(trayAttrs.color);
    const headerBg = hex || '#1E293B';
    const headerFg = getContrastText(hex);
    const badgeBg = headerFg === '#0F172A' ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.18)';

    const vendor = spoolAttrs.filament_vendor_name || '';
    const filamentName =
      spoolAttrs.filament_name ||
      slotAttrs.filament ||
      trayAttrs.name ||
      (hasSpool ? `${_pt('spool')} #${spoolId}` : _pt('empty_slot'));
    const material = spoolAttrs.filament_material || trayAttrs.type || '—';

    const spoolNozzleVal =
      spoolExtruder && spoolExtruder.state !== 'unknown' && spoolExtruder.state !== 'unavailable'
        ? spoolExtruder.state
        : null;
    const spoolBedVal =
      spoolBed && spoolBed.state !== 'unknown' && spoolBed.state !== 'unavailable'
        ? spoolBed.state
        : null;

    const nozzleMin = trayAttrs.nozzle_temp_min;
    const nozzleMax = trayAttrs.nozzle_temp_max;
    const trayNozzleText =
      nozzleMin && nozzleMax
        ? `${nozzleMin}–${nozzleMax} °C`
        : nozzleMax
          ? `${nozzleMax} °C`
          : nozzleMin
            ? `${nozzleMin} °C`
            : null;
    const nozzleText = spoolNozzleVal
      ? `${formatNum(spoolNozzleVal, 0, ' °C')}${trayNozzleText ? ` (AMS: ${trayNozzleText})` : ''}`
      : trayNozzleText || '—';

    const bedTempVal = spoolBedVal ?? trayAttrs.bed_temp;

    const dryTemp = trayAttrs.dry_temp;
    const dryTime = trayAttrs.dry_time;
    const dryText =
      dryTemp && dryTime
        ? `${dryTemp} °C (${dryTime} u)`
        : dryTemp
          ? `${dryTemp} °C`
          : '—';

    const diameter = spoolAttrs.filament_diameter ?? trayAttrs.filament_diameter;
    const density = spoolAttrs.filament_density;
    const specLine = [
      material !== '—' ? material : null,
      diameter ? `${formatNum(diameter, 2, ' mm')}` : null,
      density ? `${formatNum(density, 2, ' g/cm³')}` : null,
    ]
      .filter(Boolean)
      .join(' · ') || '—';

    const remainingG = spoolAttrs.remaining_weight ?? slotAttrs.weight_g;
    const initialG = spoolAttrs.initial_weight;
    const tareG = spoolAttrs.spool_weight;
    const usedG = spoolAttrs.used_weight;
    const usedPct = spoolAttrs.used_percentage;
    const remainingLength = spoolAttrs.remaining_length;

    const remainingLengthM =
      remainingLength !== undefined && remainingLength !== null
        ? Number(remainingLength) / 1000
        : undefined;

    const tags = Array.isArray(spoolAttrs.tags)
      ? spoolAttrs.tags
          .map((t) => (typeof t === 'object' && t !== null ? t.uid || t.id || JSON.stringify(t) : String(t)))
          .filter(Boolean)
          .join(', ')
      : typeof spoolAttrs.tags === 'object' && spoolAttrs.tags !== null
        ? spoolAttrs.tags.uid || JSON.stringify(spoolAttrs.tags)
        : spoolAttrs.tags || '—';

    const lastWeighed = slot?.last_updated ? formatDateTime(slot.last_updated) : '—';
    const lastUsed = spoolAttrs.last_used ? formatDateTime(spoolAttrs.last_used) : '—';

    const items = [
      { label: _pt('mat_size'), value: specLine },
      { label: 'Nozzle temp', value: nozzleText },
      { label: 'Bed temp', value: formatNum(bedTempVal, 0, ' °C') },
      { label: _pt('dry_set'), value: dryText },
      { label: _pt('rem_weight'), value: formatNum(remainingG, 1, ' g') },
      {
        label: _pt('start_tare'),
        value: `${formatNum(initialG, 0, ' g')} / ${formatNum(tareG, 0, ' g')}`,
      },
      {
        label: _pt('used'),
        value:
          usedG !== undefined && usedPct !== undefined
            ? `${formatNum(usedG, 1, ' g')} (${formatNum(usedPct, 1, '%')})`
            : formatNum(usedG, 1, ' g'),
      },
      { label: _pt('rem_len'), value: formatNum(remainingLengthM, 2, ' m') },
      { label: _pt('last_weigh'), value: lastWeighed },
      { label: _pt('last_used'), value: lastUsed },
      { label: 'K-factor', value: trayAttrs.k_value !== undefined ? String(trayAttrs.k_value) : '—' },
      {
        id: 'cell-last-dried',
        label: _pt('last_dried'),
        value: lastDriedIso ? formatDateTime(lastDriedIso) : '—',
        clickable: spoolDrySessions.length > 0,
        hint:
          spoolDrySessions.length > 0
            ? `${spoolDrySessions.length} ${spoolDrySessions.length === 1 ? _pt('sess') : _pt('sess_pl')} ›`
            : '',
      },
      { label: 'NFC Tag', value: tags || '—' },
    ];

    const host = document.createElement('div');
    host.id = 'spool-detail-modal-host';
    const shadow = host.attachShadow({ mode: 'open' });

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
          animation: fadeIn 140ms ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .dialog {
          width: 100%;
          max-width: min(920px, 94vw);
          max-height: 92vh;
          display: flex;
          flex-direction: column;
          background: var(--card-background-color, #ffffff);
          color: var(--primary-text-color, #0f172a);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(148, 163, 184, 0.25);
          animation: popIn 160ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (max-width: 640px) {
          .backdrop { padding: 10px; }
          .dialog {
            max-width: 100%;
            max-height: 94vh;
            border-radius: 18px;
          }
          .color-hero { padding: 18px 18px 16px; min-height: 112px; }
          .body { padding: 14px 14px 18px; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .color-hero {
          position: relative;
          flex-shrink: 0;
          background: ${headerBg};
          color: ${headerFg};
          padding: 16px 22px;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 8px;
        }
        .hero-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .badges {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .badge {
          background: ${badgeBg};
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .close-btn {
          appearance: none;
          border: none;
          background: ${badgeBg};
          color: ${headerFg};
          width: 34px;
          height: 34px;
          border-radius: 50%;
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 120ms ease, opacity 120ms ease;
        }
        .close-btn:hover {
          transform: scale(1.06);
          opacity: 0.9;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
          flex-shrink: 0;
        }
        .hero-ext-link {
          appearance: none;
          text-decoration: none;
          background: ${badgeBg};
          color: ${headerFg};
          height: 34px;
          padding: 0 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: transform 120ms ease, opacity 120ms ease;
        }
        .hero-ext-link:hover {
          transform: scale(1.04);
          opacity: 0.9;
        }
        .hero-ext-link ha-icon {
          --mdc-icon-size: 16px;
        }
        .hero-title {
          font-size: 22px;
          font-weight: 700;
          line-height: 1.25;
          margin: 0;
        }
        .hero-sub {
          font-size: 13px;
          opacity: 0.88;
          margin-top: 4px;
          font-weight: 500;
        }
        .body {
          padding: 18px 20px 22px;
          overflow-y: auto;
          flex: 1;
          min-height: 0;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }
        @media (max-width: 759px) {
          .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 460px) {
          .grid { grid-template-columns: 1fr; }
        }
        .print-top-layout {
          display: grid;
          grid-template-columns: 270px minmax(0, 1fr);
          gap: 16px;
          align-items: start;
        }
        @media (max-width: 759px) {
          .print-top-layout {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
        .cell {
          background: rgba(148, 163, 184, 0.1);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 12px;
          padding: 10px 12px;
        }
        .cell-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--secondary-text-color, #64748b);
          margin-bottom: 4px;
          font-weight: 600;
        }
        .cell-value {
          font-size: 14px;
          font-weight: 600;
        }
        .cell-clickable {
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;
        }
        .cell-clickable:hover {
          background: rgba(14, 165, 233, 0.12);
          border-color: rgba(14, 165, 233, 0.35);
          transform: translateY(-1px);
        }
        .cell-hint {
          font-size: 11px;
          color: #0284c7;
          font-weight: 700;
          margin-top: 3px;
        }
        .dry-history-view {
          display: none;
        }
        .dry-history-view.active {
          display: block;
        }
        .dry-sess-card {
          background: rgba(148, 163, 184, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 14px;
          padding: 12px 14px;
          margin-bottom: 12px;
        }
        .dry-sess-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }
        .dry-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 2px 9px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
        }
        .dry-status-pill.active {
          background: rgba(34, 197, 94, 0.18);
          color: #16a34a;
        }
        .dry-status-pill.finished {
          background: rgba(100, 116, 139, 0.16);
          color: #475569;
        }
        .log-section {
          margin-top: 16px;
          border-top: 1px solid rgba(148, 163, 184, 0.22);
          padding-top: 14px;
        }
        .log-title {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--secondary-text-color, #64748b);
          font-weight: 700;
          margin-bottom: 8px;
        }
        .log-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 180px;
          overflow-y: auto;
        }
        .log-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: rgba(148, 163, 184, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 10px;
          padding: 8px 10px;
          font-size: 12.5px;
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease;
        }
        .log-row:hover {
          background: rgba(148, 163, 184, 0.16);
          border-color: rgba(148, 163, 184, 0.35);
        }
        .log-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .log-chevron {
          opacity: 0.55;
          font-size: 15px;
          font-weight: 700;
        }
        .back-btn {
          appearance: none;
          border: none;
          background: ${badgeBg};
          color: ${headerFg};
          width: 34px;
          height: 34px;
          border-radius: 50%;
          font-size: 18px;
          line-height: 1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 120ms ease, opacity 120ms ease;
        }
        .back-btn:hover {
          transform: scale(1.06);
          opacity: 0.9;
        }
        .back-btn ha-icon {
          --mdc-icon-size: 19px;
        }
        .print-detail-view {
          display: none;
        }
        .print-detail-view.active {
          display: block;
        }
        .spool-view.hidden {
          display: none;
        }
        .ams-actions {
          margin-top: 14px;
          padding: 12px;
          border-radius: 12px;
          background: rgba(148, 163, 184, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.16);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }
        .ams-select {
          flex: 1 1 190px;
          min-width: 0;
          padding: 8px 10px;
          border-radius: 9px;
          border: 1px solid rgba(148, 163, 184, 0.3);
          background: var(--card-background-color, #ffffff);
          color: var(--primary-text-color, #0f172a);
          font-size: 13px;
          font-family: inherit;
        }
        .btn-action {
          appearance: none;
          border: none;
          border-radius: 9px;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 600;
          font-family: inherit;
          cursor: pointer;
          transition: opacity 120ms ease;
        }
        .btn-action:hover { opacity: 0.9; }
        .btn-load {
          background: var(--primary-color, #03a9f4);
          color: #ffffff;
        }
        .btn-clear {
          background: rgba(239, 68, 68, 0.14);
          color: #ef4444;
        }
        .btn-dry {
          background: rgba(245, 158, 11, 0.16);
          color: #d97706;
        }
        .btn-archive {
          background: rgba(100, 116, 139, 0.16);
          color: #475569;
        }
        .ams-feedback {
          width: 100%;
          font-size: 12px;
          color: var(--secondary-text-color, #64748b);
        }
        .log-left {
          min-width: 0;
          flex: 1;
        }
        .log-job {
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .log-meta {
          font-size: 11px;
          color: var(--secondary-text-color, #64748b);
          margin-top: 2px;
        }
        .log-weight {
          font-weight: 700;
          white-space: nowrap;
          color: #ef4444;
        }
        .log-empty {
          font-size: 12.5px;
          color: var(--secondary-text-color, #64748b);
        }
      </style>
      <div class="backdrop" part="backdrop">
        <div class="dialog" role="dialog" aria-modal="true">
          <div class="color-hero">
            <div class="hero-top">
              <div class="badges" id="hero-badges">
                <span class="badge">${escapeHtml(cfg.title || 'AMS Slot')}</span>
                <span class="badge">${hasSpool ? `${_pt('spool')} #${spoolId}` : _pt('empty')}</span>
                ${spoolAttrs.archived === true ? `<span class="badge">${_pt('archive')}</span>` : ''}
                ${hex ? `<span class="badge">${escapeHtml(hex)}</span>` : ''}
              </div>
              <button class="back-btn" id="back-to-spool-btn" type="button" aria-label="${_pt('back')}" title="${_pt('back')}" style="display:none;"><ha-icon icon="mdi:arrow-left"></ha-icon></button>
              <div class="hero-actions">
                ${
                  hasSpool
                    ? `<a class="hero-ext-link" id="hero-spoolman-link" href="${escapeHtml(
                        resolveSpoolmanUrl(states)
                      )}/spool/show/${spoolId}" target="_blank" rel="noopener noreferrer" title="Open Spoel #${spoolId} in Spoolman">
                        <span>Spoolman</span>
                        <ha-icon icon="mdi:open-in-new"></ha-icon>
                      </a>`
                    : ''
                }
                <button class="close-btn" type="button" aria-label="${_pt('close')}">&times;</button>
              </div>
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <div class="hero-title" id="hero-title">${escapeHtml(vendor ? `${vendor} · ${filamentName}` : filamentName)}</div>
                <button id="btn-edit-job" type="button" title="${_pt('rename_job')}" aria-label="${_pt('rename_job')}" style="display:none;appearance:none;border:none;background:rgba(148,163,184,0.18);color:inherit;width:28px;height:28px;border-radius:999px;cursor:pointer;align-items:center;justify-content:center;">
                  <ha-icon icon="mdi:pencil-outline" style="--mdc-icon-size:16px;"></ha-icon>
                </button>
              </div>
              <div id="hero-rename-row" style="display:none;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap;">
                <input id="inp-rename-job" type="text" placeholder="${_pt('job_name_ph')}" style="flex:1;min-width:180px;height:34px;padding:0 10px;border-radius:9px;border:1px solid rgba(148,163,184,0.45);background:var(--card-background-color,#fff);color:var(--primary-text-color,#0f172a);font:inherit;font-size:14px;font-weight:600;" />
                <button class="btn-action" id="btn-rename-job" type="button" style="background:#0d7377;color:#fff;height:34px;padding:0 14px;">${_pt('save_btn')}</button>
                <button class="close-btn" id="btn-cancel-rename" type="button" aria-label="${_pt('close')}" style="width:30px;height:30px;">&times;</button>
                <span id="rename-job-msg" style="font-size:12px;font-weight:600;"></span>
              </div>
              <div class="hero-sub" id="hero-sub">${escapeHtml(material)}</div>
            </div>
          </div>
          <div class="body">
            <div class="spool-view" id="spool-view">
              <div class="grid">
                ${items
                  .map(
                    (item) => `
                    <div class="cell ${item.clickable ? 'cell-clickable' : ''}" ${item.id ? `id="${escapeHtml(item.id)}"` : ''}>
                      <div class="cell-label">${escapeHtml(item.label)}</div>
                      <div class="cell-value">${escapeHtml(item.value)}</div>
                      ${item.hint ? `<div class="cell-hint">${escapeHtml(item.hint)}</div>` : ''}
                    </div>`
                  )
                  .join('')}
              </div>
              ${
                hasSpool || currentAmsSlot
                  ? `<div class="ams-actions">
                      ${
                        hasSpool && amsSlotsList.length
                          ? `<select class="ams-select" id="ams-target-select">
                              ${amsSlotsList.map((s) => {
                                const st = states[s.slot];
                                const sid = Number(st?.attributes?.spool_id ?? st?.state);
                                const occ = Number.isFinite(sid) && sid > 0 ? `#${sid}` : _pt('empty');
                                const sel = currentAmsSlot?.slot === s.slot ? 'selected' : '';
                                return `<option value="${escapeHtml(s.slot)}" ${sel}>${escapeHtml(s.title)} (${occ})</option>`;
                              }).join('')}
                            </select>
                            <button class="btn-action btn-load" id="btn-ams-load" type="button">Laad in AMS</button>`
                          : ''
                      }
                      ${
                        currentAmsSlot
                          ? `<button class="btn-action btn-clear" id="btn-ams-clear" type="button">${_pt('clear_slot')}</button>`
                          : ''
                      }
                      ${
                        hasSpool
                          ? `<button class="btn-action btn-dry" id="btn-dried-today" type="button">${_pt('dried_today')}</button>`
                          : ''
                      }
                      ${
                        hasSpool &&
                        spoolAttrs.archived !== true &&
                        remainingG !== undefined &&
                        remainingG !== null &&
                        Number.isFinite(Number(remainingG)) &&
                        Number(remainingG) < 5
                          ? `<button class="btn-action btn-archive" id="btn-spool-archive" type="button">${_pt('archive_btn')}</button>`
                          : ''
                      }
                      ${
                        hasSpool && spoolAttrs.archived === true
                          ? `<button class="btn-action btn-archive" id="btn-spool-unarchive" type="button">${_pt('unarchive_btn')}</button>`
                          : ''
                      }
                      <div class="ams-feedback" id="ams-feedback" style="display:none;"></div>
                    </div>`
                  : ''
              }
              ${
                hasSpool
                  ? `<div class="log-section">
                      <div class="log-title">${_pt('print_hist_hdr')}</div>
                      ${
                        spoolLogs.length
                          ? `<div class="log-list">
                              ${spoolLogs
                                .map((entry, idx) => {
                                  const initW = Number(initialG || 1000);
                                  const entryCost =
                                    entry.cost_eur !== undefined
                                      ? Number(entry.cost_eur)
                                      : hasPrice && initW > 0
                                        ? (Number(entry.used_g || 0) / initW) * spoolPrice
                                        : null;
                                  const costText =
                                    entryCost !== null && Number.isFinite(entryCost) ? ` · ${formatEur(entryCost)}` : '';
                                  return `
                                  <div class="log-row" data-log-index="${idx}">
                                    <div class="log-left">
                                      <div class="log-job">${escapeHtml(entry.job || _pt('unknown'))}</div>
                                      <div class="log-meta">${escapeHtml(entry.printer || 'Printer')}${entry.duration_min ? ` · ${escapeHtml(formatDuration(entry.duration_min))}` : ''} · ${escapeHtml(formatDateTime(entry.ts))}</div>
                                    </div>
                                    <div class="log-right">
                                      <div class="log-weight">-${escapeHtml(formatNum(entry.used_g, 2, ' g'))}${escapeHtml(costText)}</div>
                                      <span class="log-chevron">&rsaquo;</span>
                                    </div>
                                  </div>`;
                                })
                                .join('')}
                            </div>`
                          : `<div class="log-empty">${_pt('no_prints_spool')}</div>`
                      }
                    </div>`
                  : ''
              }
            </div>
            <div class="print-detail-view" id="print-detail-view">
              <div class="print-top-layout">
                <div id="print-detail-cover">
                  <img id="print-detail-img" src="" alt="${_pt('print_img')}" title="${_pt('click_zoom')}" style="width:100%;max-height:260px;object-fit:contain;border-radius:14px;background:rgba(148,163,184,0.12);cursor:zoom-in;display:none;" />
                  <div id="print-detail-placeholder" style="display:none;height:180px;border-radius:14px;border:1px solid rgba(148,163,184,0.22);background:linear-gradient(135deg, rgba(148,163,184,0.15), rgba(148,163,184,0.05));align-items:center;justify-content:center;flex-direction:column;gap:6px;color:var(--secondary-text-color,#64748b);font-size:12.5px;font-weight:500;">
                    <ha-icon icon="mdi:cube-outline" style="--mdc-icon-size:32px;opacity:0.65;"></ha-icon>
                    <span>Geen printafbeelding beschikbaar</span>
                  </div>
                </div>
                <div class="grid" id="print-detail-grid"></div>
              </div>
              <div id="print-detail-spools" class="log-section" style="margin-top:14px;padding-top:14px;display:none;"></div>
            </div>
            <div class="dry-history-view" id="dry-history-view">
              <div id="dry-history-list"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    shadow.querySelector('.backdrop').addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) closeModal();
    });
    shadow.querySelector('.close-btn').addEventListener('click', closeModal);

    const spoolView = shadow.getElementById('spool-view');
    const printView = shadow.getElementById('print-detail-view');
    const dryHistView = shadow.getElementById('dry-history-view');
    const dryHistList = shadow.getElementById('dry-history-list');
    const printGrid = shadow.getElementById('print-detail-grid');
    const backBtn = shadow.getElementById('back-to-spool-btn');
    const spoolmanLink = shadow.getElementById('hero-spoolman-link');
    const heroBadges = shadow.getElementById('hero-badges');
    const heroTitle = shadow.getElementById('hero-title');
    const heroSub = shadow.getElementById('hero-sub');
    const editJobBtn = shadow.getElementById('btn-edit-job');
    const renameRow = shadow.getElementById('hero-rename-row');

    const origBadgesHtml = heroBadges.innerHTML;
    const origTitle = heroTitle.textContent;
    const origSub = heroSub.textContent;

    const showSpoolView = () => {
      printView.classList.remove('active');
      dryHistView.classList.remove('active');
      spoolView.classList.remove('hidden');
      if (editJobBtn) editJobBtn.style.display = 'none';
      if (renameRow) renameRow.style.display = 'none';
      heroTitle.style.display = '';
      if (spoolmanLink) spoolmanLink.style.display = 'inline-flex';
      if (popupHistory.length > 0) {
        backBtn.style.display = 'inline-flex';
        heroBadges.style.display = 'none';
      } else {
        backBtn.style.display = 'none';
        heroBadges.style.display = 'flex';
        heroBadges.innerHTML = origBadgesHtml;
      }
      heroTitle.textContent = origTitle;
      heroSub.textContent = origSub;
    };

    const showDryHistoryView = () => {
      printView.classList.remove('active');
      spoolView.classList.add('hidden');
      dryHistView.classList.add('active');
      if (spoolmanLink) spoolmanLink.style.display = 'none';
      backBtn.style.display = 'inline-flex';
      heroBadges.style.display = 'none';
      heroTitle.textContent = _pt('dry_hist');
      heroSub.textContent = `${_pt('spool')} #${spoolId} · ${vendor ? `${vendor} ${filamentName}` : filamentName}`;

      if (!spoolDrySessions.length) {
        dryHistList.innerHTML = `<div class="log-empty">${_pt('no_dry_spool')}</div>`;
        return;
      }

      dryHistList.innerHTML = spoolDrySessions
        .map((sess, idx) => {
          const isAct = sess.status === 'active';
          const startIso = sess.start_ts || sess.ts;
          const endIso = sess.end_ts;
          const startMs = new Date(startIso).getTime();
          const endMs = endIso ? new Date(endIso).getTime() : Date.now();
          const elapsedMin = Number.isFinite(startMs) && Number.isFinite(endMs) ? Math.max(0, Math.round((endMs - startMs) / 60000)) : 0;
          const durText = sess.duration ? `${sess.duration}${/^\d+$/.test(String(sess.duration)) ? 'u doel' : ''}` : '';
          const otherSpools = Array.isArray(sess.spools) ? sess.spools.map(Number).filter((x) => x > 0) : [];
          return `
            <div class="dry-sess-card">
              <div class="dry-sess-head">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="dry-status-pill ${isAct ? 'active' : 'finished'}">${isAct ? _pt('active') : _pt('finished')}</span>
                  <span style="font-weight:700;font-size:13.5px;">${escapeHtml(sess.source || 'AMS')}</span>
                  ${sess.temp_c ? `<span style="font-size:12px;color:#f97316;font-weight:700;">${sess.temp_c} °C</span>` : ''}
                </div>
                <span style="font-size:12px;color:var(--secondary-text-color);">${escapeHtml(formatDuration(elapsedMin))}${durText ? ` (${escapeHtml(durText)})` : ''}</span>
              </div>
              <div style="font-size:12px;color:var(--secondary-text-color);margin-bottom:8px;">
                Start: <b>${escapeHtml(formatDateTime(startIso))}</b>
                ${endIso ? ` · Einde: <b>${escapeHtml(formatDateTime(endIso))}</b>` : ' · <b>Loopt nog</b>'}
                ${otherSpools.length > 1 ? ` · Spoelen: ${otherSpools.map((id) => `#${id}`).join(', ')}` : ''}
              </div>
              <div class="dry-hist-chart-slot" data-dh-idx="${idx}"></div>
            </div>`;
        })
        .join('');

      spoolDrySessions.forEach((sess, idx) => {
        const slot = dryHistList.querySelector(`.dry-hist-chart-slot[data-dh-idx="${idx}"]`);
        if (!slot) return;
        const chartEl = document.createElement('spoolman-drying-chart');
        chartEl.hass = ha?.hass;
        chartEl.session = sess;
        slot.appendChild(chartEl);
      });
    };

    const lastDriedCell = shadow.getElementById('cell-last-dried');
    if (lastDriedCell && spoolDrySessions.length > 0) {
      lastDriedCell.addEventListener('click', showDryHistoryView);
    }

    const showPrintDetail = (entry) => {
      const cfgPrinters =
        states['sensor.bambuspool_printers_config']?.attributes?.printers ||
        states['sensor.spoolmanscale_printers_config']?.attributes?.printers ||
        [];
      const matchedCfgPrinter = Array.isArray(cfgPrinters)
        ? cfgPrinters.find(
            (p) =>
              p &&
              (String(p.scaleName || '').toUpperCase() === String(entry.printer || '').toUpperCase() ||
                String(p.prefix || '').split('_')[0].toUpperCase() === String(entry.printer || '').toUpperCase() ||
                p.name === entry.printer)
          )
        : null;
      const printerFull = matchedCfgPrinter?.name || (entry.printer ? `Bambu Lab ${entry.printer}` : '—');

      const allPrintLogs = (states['sensor.bambuspool_print_log'] || states['sensor.spoolmanscale_print_log'])?.attributes?.logs;
      let usedSpools = Array.isArray(entry.spools) && entry.spools.length ? entry.spools : [];
      if (!usedSpools.length && allPrintLogs && typeof allPrintLogs === 'object') {
        for (const [sidKey, list] of Object.entries(allPrintLogs)) {
          if (!Array.isArray(list)) continue;
          const match = list.find(
            (x) =>
              String(x.ts || '') === String(entry.ts || '') &&
              String(x.printer || '') === String(entry.printer || '') &&
              String(x.job || '') === String(entry.job || '')
          );
          if (match) {
            const sidNum = Number(sidKey);
            const spState = states[`sensor.spoolman_spool_${sidNum}`];
            const spA =
              spState?.attributes ||
              (Array.isArray(fallbackList) ? fallbackList.find((x) => Number(x?.id) === sidNum) : null) ||
              {};
            const spName = spA.filament_name
              ? `${spA.filament_vendor_name ? `${spA.filament_vendor_name} · ` : ''}${spA.filament_name}`
              : `Spoel #${sidNum}`;
            usedSpools.push({
              spool_id: sidNum,
              slot: match.slot,
              used_g: Number(match.used_g || 0),
              hex: normalizeHex(spA.filament_color_hex),
              spoolName: spName,
              archived: Boolean(spA.archived),
            });
          }
        }
      }
      if (!usedSpools.length && hasSpool) {
        usedSpools = [
          {
            spool_id: spoolId,
            slot: entry.slot,
            used_g: Number(entry.used_g || 0),
            hex: hex || '#94A3B8',
            spoolName: vendor ? `${vendor} · ${filamentName}` : filamentName,
            archived: Boolean(spoolAttrs.archived),
          },
        ];
      }

      const totalPrintW =
        Number(entry.total_weight_g) > 0
          ? Number(entry.total_weight_g)
          : usedSpools.reduce((acc, s) => acc + (Number(s.used_g) || 0), 0) || Number(entry.used_g || 0);

      const slotsList = [...new Set(usedSpools.map((s) => s.slot).filter(Boolean))].sort((a, b) => a - b);
      const slotText = slotsList.length
        ? slotsList.map((s) => `Slot ${s}`).join(', ')
        : entry.slot
          ? `Slot ${entry.slot}`
          : '—';

      let estLengthM = null;
      const dens = Number(density);
      const diam = Number(diameter);
      const ug = usedSpools.length > 1 ? totalPrintW : Number(entry.used_g);
      if (Number.isFinite(dens) && dens > 0 && Number.isFinite(diam) && diam > 0 && Number.isFinite(ug) && ug > 0) {
        const radiusCm = (diam / 2) / 10;
        const areaCm2 = Math.PI * radiusCm * radiusCm;
        const cmLen = ug / (dens * areaCm2);
        estLengthM = cmLen / 100;
      }

      const sharePct =
        usedSpools.length <= 1 && entry.total_weight_g && Number(entry.total_weight_g) > 0 && Number.isFinite(ug)
          ? Math.min(100, (ug / Number(entry.total_weight_g)) * 100)
          : null;

      const initW = Number(initialG || 1000);
      const entryCost =
        entry.costEur !== undefined && entry.costEur !== null
          ? Number(entry.costEur)
          : entry.cost_eur !== undefined
            ? Number(entry.cost_eur)
            : hasPrice && initW > 0 && Number.isFinite(ug)
              ? (ug / initW) * spoolPrice
              : null;

      const isFailedPrint = Boolean(entry.failed) || String(entry.job || '').includes('(Mislukt');
      const failPctText =
        entry.fail_pct !== undefined && entry.fail_pct !== null && Number.isFinite(Number(entry.fail_pct))
          ? ` (${Math.round(Number(entry.fail_pct))}%)`
          : '';
      const printItems = [
        { label: 'Status', value: isFailedPrint ? `${_pt('failed')}${failPctText}` : _pt('completed') },
        { label: 'Printer', value: printerFull },
        { label: 'AMS Slot', value: slotText },
        { label: _pt('print_time'), value: formatDuration(entry.duration_min) },
        { label: _pt('finished_at'), value: formatDateTime(entry.ts) },
        ...(usedSpools.length <= 1
          ? [{ label: _pt('used_this'), value: formatNum(entry.used_g, 2, ' g') }]
          : [{ label: _pt('spools_used_cnt'), value: `${usedSpools.length} ${_pt('spools_unit')}` }]),
        {
          label: _pt('total_print_w'),
          value: totalPrintW
            ? `${formatNum(totalPrintW, 2, ' g')}${sharePct !== null ? ` (${formatNum(sharePct, 0, '%')} ${_pt('share')})` : ''}`
            : '—',
        },
        { label: _pt('est_len'), value: estLengthM !== null ? formatNum(estLengthM, 2, ' m') : '—' },
        { label: _pt('layers'), value: entry.layers ? String(entry.layers) : '—' },
        {
          label: _pt('fil_cost'),
          value: entryCost !== null && Number.isFinite(entryCost) ? formatEur(entryCost) : _pt('fill_price'),
        },
      ];

      const spoolsBox = shadow.getElementById('print-detail-spools');
      if (spoolsBox) {
        if (usedSpools.length) {
          spoolsBox.style.display = 'block';
          spoolsBox.innerHTML = `
            <div class="log-title">${_pt('spools_in_print')} (${usedSpools.length})</div>
            <div class="log-list">
              ${usedSpools
                .map((sp) => {
                  const spPct = totalPrintW > 0 ? Math.round((Number(sp.used_g || 0) / totalPrintW) * 100) : null;
                  const spCost = sp.costEur !== undefined && sp.costEur !== null ? ` · ${formatEur(sp.costEur)}` : '';
                  const swatch = sp.hex || '#94A3B8';
                  return `
                  <div class="log-row print-spool-row" data-jump-spool="${sp.spool_id}">
                    <div class="log-left" style="display:flex;align-items:center;gap:10px;">
                      <span style="width:14px;height:14px;border-radius:4px;background:${escapeHtml(swatch)};border:1px solid rgba(15,23,42,0.18);flex-shrink:0;"></span>
                      <div style="min-width:0;">
                        <div class="log-job">#${sp.spool_id} · ${escapeHtml(sp.spoolName || `${_pt('spool')} #${sp.spool_id}`)}${sp.archived ? `<span style="display:inline-block;margin-left:6px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:700;background:rgba(100,116,139,0.18);color:#64748b;">${_pt('archive')}</span>` : ''}</div>
                        <div class="log-meta">${sp.slot ? `AMS Slot ${sp.slot}` : 'AMS'}${spPct !== null ? ` · ${spPct}% ${_pt('of_print')}` : ''}</div>
                      </div>
                    </div>
                    <div class="log-right">
                      <div class="log-weight">-${escapeHtml(formatNum(sp.used_g, 2, ' g'))}${escapeHtml(spCost)}</div>
                      <span class="log-chevron">&rsaquo;</span>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>`;
          spoolsBox.querySelectorAll('.print-spool-row').forEach((rowEl) => {
            rowEl.addEventListener('click', () => {
              const targetSid = Number(rowEl.getAttribute('data-jump-spool'));
              if (!Number.isFinite(targetSid) || targetSid <= 0) return;
              if (targetSid === spoolId && !cfg.print_entry) {
                showSpoolView();
              } else {
                openSpoolPopup(
                  { spool_id: targetSid, title: 'Spoeldetails' },
                  { pushPrevious: { ...cfg, print_entry: entry } }
                );
              }
            });
          });
        } else {
          spoolsBox.style.display = 'none';
          spoolsBox.innerHTML = '';
        }
      }

      const printImg = shadow.getElementById('print-detail-img');
      const printPlaceholder = shadow.getElementById('print-detail-placeholder');
      const resolvedImg = entry.image || '';
      if (resolvedImg) {
        printImg.src = resolvedImg;
        printImg.style.display = 'block';
        printPlaceholder.style.display = 'none';
        printImg.onclick = () => openImageLightbox(resolvedImg, entry.job || 'Printafbeelding');
      } else {
        printImg.style.display = 'none';
        printPlaceholder.style.display = 'flex';
        printImg.onclick = null;
      }

      printGrid.innerHTML = printItems
        .map(
          (item) => `
          <div class="cell">
            <div class="cell-label">${escapeHtml(item.label)}</div>
            <div class="cell-value">${escapeHtml(item.value)}</div>
          </div>`
        )
        .join('');

      heroBadges.style.display = 'none';
      if (spoolmanLink) spoolmanLink.style.display = 'none';
      heroTitle.textContent = entry.job || _pt('print_details');
      heroSub.textContent =
        usedSpools.length > 1
          ? `${printerFull} · ${usedSpools.length} ${_pt('spools_used_sub')} (${usedSpools.map((s) => `#${s.spool_id}`).join(' + ')})`
          : `${printerFull} · ${_pt('spool')} #${spoolId} (${vendor ? `${vendor} ${filamentName}` : filamentName})`;
      if (popupHistory.length > 0 || !cfg.print_entry) {
        backBtn.style.display = 'inline-flex';
      } else {
        backBtn.style.display = 'none';
      }
      spoolView.classList.add('hidden');
      printView.classList.add('active');

      const renameInp = shadow.getElementById('inp-rename-job');
      const renameBtn = shadow.getElementById('btn-rename-job');
      const cancelRenameBtn = shadow.getElementById('btn-cancel-rename');
      const renameMsg = shadow.getElementById('rename-job-msg');
      if (editJobBtn) editJobBtn.style.display = 'inline-flex';
      if (renameRow) renameRow.style.display = 'none';
      heroTitle.style.display = '';
      if (renameInp) renameInp.value = String(entry.job || '');
      if (renameMsg) renameMsg.textContent = '';

      if (editJobBtn && renameRow && renameInp) {
        editJobBtn.onclick = () => {
          heroTitle.style.display = 'none';
          editJobBtn.style.display = 'none';
          renameRow.style.display = 'flex';
          renameInp.value = String(entry.job || '');
          renameInp.focus();
          renameInp.select();
        };
      }
      if (cancelRenameBtn && renameRow) {
        cancelRenameBtn.onclick = () => {
          renameRow.style.display = 'none';
          heroTitle.style.display = '';
          if (editJobBtn) editJobBtn.style.display = 'inline-flex';
          if (renameMsg) renameMsg.textContent = '';
        };
      }
      if (renameBtn && renameInp) {
        const doSave = async () => {
          const newJob = renameInp.value.trim();
          const oldJob = String(entry.job || '');
          if (!newJob || newJob === oldJob) {
            if (cancelRenameBtn) cancelRenameBtn.click();
            return;
          }
          renameBtn.disabled = true;
          if (renameMsg) { renameMsg.style.color = 'var(--secondary-text-color)'; renameMsg.textContent = '...'; }
          try {
            const curHa = document.querySelector('home-assistant')?.hass;
            const curLogs = (curHa?.states?.['sensor.bambuspool_print_log'] || curHa?.states?.['sensor.spoolmanscale_print_log'])?.attributes?.logs;
            const nextLogs = JSON.parse(JSON.stringify(curLogs && typeof curLogs === 'object' ? curLogs : {}));
            let changed = 0;
            for (const list of Object.values(nextLogs)) {
              if (!Array.isArray(list)) continue;
              for (const item of list) {
                if (
                  item &&
                  String(item.ts || '') === String(entry.ts || '') &&
                  String(item.printer || '') === String(entry.printer || '') &&
                  String(item.job || '') === oldJob
                ) {
                  item.job = newJob;
                  changed++;
                }
              }
            }
            if (changed === 0 && hasSpool) {
              const sidKey = String(spoolId);
              if (Array.isArray(nextLogs[sidKey])) {
                const f = nextLogs[sidKey].find((x) => x && String(x.ts || '') === String(entry.ts || ''));
                if (f) { f.job = newJob; changed++; }
              }
            }
            await curHa.callService('mqtt', 'publish', {
              topic: 'spoolmanscale/spool_log',
              retain: true,
              payload: JSON.stringify({ logs: nextLogs }),
            });
            entry.job = newJob;
            heroTitle.textContent = newJob;
            if (renameRow) renameRow.style.display = 'none';
            heroTitle.style.display = '';
            if (editJobBtn) editJobBtn.style.display = 'inline-flex';
          } catch (err) {
            if (renameMsg) { renameMsg.style.color = '#ef4444'; renameMsg.textContent = `${_pt('rename_err')}: ${err?.message || err}`; }
          } finally {
            renameBtn.disabled = false;
          }
        };
        renameBtn.onclick = doSave;
        renameInp.onkeydown = (ev) => {
          if (ev.key === 'Enter') doSave();
          if (ev.key === 'Escape' && cancelRenameBtn) cancelRenameBtn.click();
        };
      }
    };

    backBtn.addEventListener('click', () => {
      const inSubView = printView.classList.contains('active') || dryHistView.classList.contains('active');
      if (inSubView) {
        if (cfg.print_entry && printView.classList.contains('active') && popupHistory.length > 0) {
          const prevCfg = popupHistory.pop();
          openSpoolPopup(prevCfg, { fromStack: true });
        } else {
          showSpoolView();
        }
        return;
      }
      if (popupHistory.length > 0) {
        const prevCfg = popupHistory.pop();
        openSpoolPopup(prevCfg, { fromStack: true });
      }
    });

    const feedbackEl = shadow.getElementById('ams-feedback');
    const setFeedback = (msg) => {
      if (!feedbackEl) return;
      feedbackEl.style.display = 'block';
      feedbackEl.textContent = msg;
    };

    const loadBtn = shadow.getElementById('btn-ams-load');
    if (loadBtn && hasSpool) {
      loadBtn.addEventListener('click', async () => {
        const sel = shadow.getElementById('ams-target-select');
        const targetSlot = amsSlotsList.find((s) => s.slot === sel?.value);
        if (!targetSlot || !ha?.hass) return;
        const w = Number(remainingG ?? 0);
        try {
          setFeedback(_pt('loading_ams'));
          await ha.hass.callService('mqtt', 'publish', {
            topic: 'spoolmanscale/ams/assign',
            retain: false,
            payload: JSON.stringify({
              event: 'spoolman_assign_ams',
              spool_id: spoolId,
              printer: targetSlot.printerId,
              ams_slot: targetSlot.slotNum,
              remaining_weight_g: Number.isFinite(w) ? Math.max(0, w) : 0,
              timestamp: new Date().toISOString(),
            }),
          });
          setFeedback(`Spoel #${spoolId} geladen in ${targetSlot.title}.`);
          setTimeout(closeModal, 650);
        } catch (err) {
          setFeedback(`Fout bij laden: ${err?.message || err}`);
        }
      });
    }

    const clearBtn = shadow.getElementById('btn-ams-clear');
    if (clearBtn && currentAmsSlot) {
      clearBtn.addEventListener('click', async () => {
        if (!ha?.hass) return;
        try {
          setFeedback(_pt('clearing_slot'));
          if (currentAmsSlot.helper && states[currentAmsSlot.helper]) {
            await ha.hass.callService('input_number', 'set_value', {
              entity_id: currentAmsSlot.helper,
              value: 0,
            });
          }
          await ha.hass.callService('mqtt', 'publish', {
            topic: `spoolmanscale/ams/state/${currentAmsSlot.printerId}/${currentAmsSlot.slotNum}`,
            retain: true,
            payload: JSON.stringify({
              spool_id: 0,
              weight_g: 0,
              occupied: false,
              filament: 'Empty',
              color: '',
            }),
          });
          setFeedback(`${currentAmsSlot.title} ${_pt('slot_cleared')}`);
          setTimeout(closeModal, 650);
        } catch (err) {
          setFeedback(`${_pt('clear_err')}: ${err?.message || err}`);
        }
      });
    }

    const dryBtn = shadow.getElementById('btn-dried-today');
    if (dryBtn && hasSpool) {
      dryBtn.addEventListener('click', async () => {
        if (!ha?.hass) return;
        try {
          setFeedback(_pt('saving_dry_date'));
          const dryAttrs = (ha.hass.states?.['sensor.bambuspool_dry_log'] || ha.hass.states?.['sensor.spoolmanscale_dry_log'])?.attributes || {};
          const prevLogs =
            dryAttrs.logs && typeof dryAttrs.logs === 'object' ? { ...dryAttrs.logs } : {};
          const prevSessions = Array.isArray(dryAttrs.sessions) ? [...dryAttrs.sessions] : [];
          const nowIso = new Date().toISOString();
          prevLogs[String(spoolId)] = nowIso;
          const newSession = {
            ts: nowIso,
            source: _pt('manual'),
            temp_c: null,
            duration: null,
            spools: [spoolId],
          };
          await ha.hass.callService('mqtt', 'publish', {
            topic: 'spoolmanscale/dry_log',
            retain: true,
            payload: JSON.stringify({
              logs: prevLogs,
              sessions: [newSession, ...prevSessions].slice(0, 50),
            }),
          });
          setFeedback(_pt('dried_saved'));
        } catch (err) {
          setFeedback(`${_pt('save_err')}: ${err?.message || err}`);
        }
      });
    }

    const setArchived = async (archived) => {
      if (ha.hass.services?.bambuspool?.archive_spool) {
        await ha.hass.callService('bambuspool', 'archive_spool', { spool_id: spoolId, archived });
      } else {
        await ha.hass.callService('spoolman', 'patch_spool', { id: spoolId, archived });
      }
    };

    const archiveBtn = shadow.getElementById('btn-spool-archive');
    if (archiveBtn && hasSpool) {
      archiveBtn.addEventListener('click', async () => {
        if (!ha?.hass) return;
        try {
          setFeedback(_pt('archiving'));
          await setArchived(true);
          setFeedback(`${_pt('spool')} #${spoolId} ${_pt('archived_done')}`);
          setTimeout(closeModal, 750);
        } catch (err) {
          setFeedback(`${_pt('archive_err')}: ${err?.message || err}`);
        }
      });
    }

    const unarchiveBtn = shadow.getElementById('btn-spool-unarchive');
    if (unarchiveBtn && hasSpool) {
      unarchiveBtn.addEventListener('click', async () => {
        if (!ha?.hass) return;
        try {
          setFeedback(_pt('unarchiving'));
          await setArchived(false);
          setFeedback(`${_pt('spool')} #${spoolId} ${_pt('unarchived_done')}`);
          setTimeout(closeModal, 750);
        } catch (err) {
          setFeedback(`${_pt('unarchive_err')}: ${err?.message || err}`);
        }
      });
    }

    shadow.querySelectorAll('.log-row').forEach((row) => {
      row.addEventListener('click', () => {
        const idx = Number(row.getAttribute('data-log-index'));
        if (Number.isFinite(idx) && spoolLogs[idx]) {
          showPrintDetail(spoolLogs[idx]);
        }
      });
    });

    if (cfg.print_entry) {
      showPrintDetail(cfg.print_entry);
    } else if (popupHistory.length > 0) {
      showSpoolView();
    }

    window.__spoolDetailEscHandler = (ev) => {
      if (ev.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', window.__spoolDetailEscHandler);

    document.body.appendChild(host);
  };

  const getLibraryRowSpoolId = (ev) => {
    const path = ev.composedPath ? ev.composedPath() : [];
    const tr = path.find((el) => el?.tagName === 'TR');
    if (!tr || !tr.closest?.('tbody')) return null;
    const table = path.find((el) => el?.tagName === 'TABLE');
    const headerText = table?.querySelector('thead')?.textContent?.toLowerCase() || '';
    if (!headerText.includes('id') || !headerText.includes('filament')) return null;
    const cells = tr.querySelectorAll('td');
    if (cells.length < 4) return null;
    const idText = cells[1]?.textContent?.trim()?.replace(/^#/, '');
    if (!idText || !/^\d+$/.test(idText)) return null;
    return { id: Number(idText), tr };
  };

  const openImageLightbox = (src, title) => {
    const prev = document.getElementById('spool-image-lightbox-host');
    if (prev) prev.remove();
    const host = document.createElement('div');
    host.id = 'spool-image-lightbox-host';
    const sh = host.attachShadow({ mode: 'open' });
    sh.innerHTML = `
      <style>
        :host { all: initial; position: fixed; inset: 0; z-index: 100000; font-family: Roboto, system-ui, sans-serif; }
        .lb-backdrop {
          position: fixed; inset: 0;
          background: rgba(2, 6, 23, 0.84);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 20px; gap: 12px;
        }
        .lb-close {
          position: fixed; top: 18px; right: 20px;
          appearance: none; border: none;
          background: rgba(255,255,255,0.16); color: #fff;
          width: 40px; height: 40px; border-radius: 50%;
          font-size: 24px; cursor: pointer;
        }
        .lb-img {
          max-width: 92vw; max-height: 82vh;
          border-radius: 16px;
          box-shadow: 0 24px 60px rgba(0,0,0,0.6);
          object-fit: contain;
          background: rgba(15,23,42,0.5);
        }
        .lb-title {
          color: #f8fafc; font-size: 15px; font-weight: 600; text-align: center;
        }
      </style>
      <div class="lb-backdrop">
        <button class="lb-close" type="button" aria-label="${_pt('close')}">&times;</button>
        <img class="lb-img" src="${escapeHtml(src)}" alt="${escapeHtml(title || 'Printafbeelding')}" />
        ${title ? `<div class="lb-title">${escapeHtml(title)}</div>` : ''}
      </div>
    `;
    const closeLb = () => {
      host.remove();
      window.removeEventListener('keydown', onEsc);
    };
    const onEsc = (ev) => {
      if (ev.key === 'Escape') closeLb();
    };
    sh.querySelector('.lb-backdrop').addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) closeLb();
    });
    sh.querySelector('.lb-close').addEventListener('click', closeLb);
    window.addEventListener('keydown', onEsc);
    document.body.appendChild(host);
  };

  window.addEventListener('ll-custom', (ev) => {
    const detailCfg = ev?.detail?.spool_detail;
    if (detailCfg) {
      openSpoolPopup(detailCfg);
    }
    const imgCfg = ev?.detail?.spool_image;
    if (imgCfg?.src) {
      openImageLightbox(imgCfg.src, imgCfg.title || '');
    }
  });

  window.addEventListener(
    'mouseover',
    (ev) => {
      const hit = getLibraryRowSpoolId(ev);
      if (hit && hit.tr.style.cursor !== 'pointer') {
        hit.tr.style.cursor = 'pointer';
      }
    },
    true
  );

  window.addEventListener(
    'click',
    (ev) => {
      const hit = getLibraryRowSpoolId(ev);
      if (!hit) return;
      const states = document.querySelector('home-assistant')?.hass?.states || {};
      const hasSpoolmanEntity = Boolean(states[`sensor.spoolman_spool_${hit.id}`]);
      const allCached = states['sensor.bambuspool_archived_spools']?.attributes?.all_spools;
      const hasCached = Array.isArray(allCached) && allCached.some((x) => Number(x?.id) === hit.id);
      if (!hasSpoolmanEntity && !hasCached) return;
      const matchedAms = discoverAmsSlots(states).find((s) => {
        const st = states[s.slot];
        const sid = Number(st?.attributes?.spool_id ?? st?.state);
        return Number.isFinite(sid) && sid === hit.id;
      });
      ev.preventDefault();
      ev.stopPropagation();
      openSpoolPopup({
        spool_id: hit.id,
        slot_entity: matchedAms?.slot,
        tray_entity: matchedAms?.tray,
        title: matchedAms?.title || 'Spoolman Bibliotheek',
      });
    },
    true
  );
})();
