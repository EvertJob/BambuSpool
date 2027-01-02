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
    es: {
      spool: 'Bobina', empty: 'Vacío', empty_slot: 'Ranura vacía', archive: 'Archivada',
      back: 'Atrás', close: 'Cerrar', mat_size: 'Material y tamaño',
      dry_set: 'Ajuste de secado', rem_weight: 'Peso restante', start_tare: 'Inicial / Tara',
      used: 'Usado', rem_len: 'Longitud restante', last_weigh: 'Último pesaje',
      last_used: 'Último uso', last_dried: 'Último secado',
      print_hist_hdr: 'Historial de impresión (pulsa para detalles)',
      no_prints_spool: 'Aún no hay impresiones para esta bobina.',
      dry_hist: 'Historial de secado', no_dry_spool: 'Aún no hay sesiones de secado para esta bobina.',
      failed: 'Fallida', completed: 'Completada', used_this: 'Usado (esta bobina)',
      fil_cost: 'Coste del filamento', clear_slot: 'Vaciar ranura', dried_today: 'Secada hoy',
      archive_btn: 'Archivar', unarchive_btn: 'Restaurar',
      sess: 'sesión', sess_pl: 'sesiones', spools: 'Bobinas',
      active: 'Activa', finished: 'Finalizada', unknown: 'Desconocido',
      print_img: 'Vista previa', click_zoom: 'Clic para ampliar',
      loading_ams: 'Cargando en AMS...', dried_saved: '¡Fecha de secado guardada!',
      archive_err: 'Error al archivar',
      rename_job: 'Renombrar', job_name_ph: 'Nombre del trabajo...', job_renamed: '¡Renombrado!', rename_err: 'Error al renombrar',
      save_btn: 'Guardar', print_time: 'Tiempo de impresión', finished_at: 'Finalizado el',
      spools_used_cnt: 'Bobinas usadas', spools_unit: 'bobinas',
      total_print_w: 'Peso total', share: 'parte', est_len: 'Longitud estimada',
      layers: 'Capas', fill_price: 'Configurar precio en Spoolman',
      spools_in_print: 'Bobinas usadas en esta impresión', of_print: 'de la impresión',
      spools_used_sub: 'bobinas usadas', print_details: 'Detalles de impresión',
      clearing_slot: 'Vaciando ranura...', slot_cleared: 'vaciada.', clear_err: 'Error al vaciar',
      saving_dry_date: 'Guardando fecha de secado...', save_err: 'Error al guardar', manual: 'Manual',
      archiving: 'Archivando bobina...', archived_done: 'archivada en Spoolman (no eliminada).',
      unarchiving: 'Restaurando bobina...', unarchived_done: 'restaurada del archivo.',
      unarchive_err: 'Error al restaurar',
    },
    it: {
      spool: 'Bobina', empty: 'Vuoto', empty_slot: 'Slot vuoto', archive: 'Archiviata',
      back: 'Indietro', close: 'Chiudi', mat_size: 'Materiale e dimensione',
      dry_set: 'Impostazione essiccazione', rem_weight: 'Peso residuo', start_tare: 'Iniziale / Tara',
      used: 'Usato', rem_len: 'Lunghezza residua', last_weigh: 'Ultima pesatura',
      last_used: 'Ultimo utilizzo', last_dried: 'Ultima essiccazione',
      print_hist_hdr: 'Cronologia stampe (tocca per i dettagli)',
      no_prints_spool: 'Nessuna stampa registrata per questa bobina.',
      dry_hist: 'Cronologia essiccazione', no_dry_spool: 'Nessuna sessione di essiccazione per questa bobina.',
      failed: 'Fallita', completed: 'Completata', used_this: 'Usato (questa bobina)',
      fil_cost: 'Costo filamento', clear_slot: 'Svuota slot', dried_today: 'Essiccata oggi',
      archive_btn: 'Archivia', unarchive_btn: 'Ripristina',
      sess: 'sessione', sess_pl: 'sessioni', spools: 'Bobine',
      active: 'Attiva', finished: 'Terminata', unknown: 'Sconosciuto',
      print_img: 'Anteprima stampa', click_zoom: 'Clicca per ingrandire',
      loading_ams: 'Caricamento in AMS...', dried_saved: 'Data salvata!',
      archive_err: 'Archiviazione fallita',
      rename_job: 'Rinomina', job_name_ph: 'Nome lavoro...', job_renamed: 'Rinominato!', rename_err: 'Rinomina fallita',
      save_btn: 'Salva', print_time: 'Tempo di stampa', finished_at: 'Terminato il',
      spools_used_cnt: 'Bobine usate', spools_unit: 'bobine',
      total_print_w: 'Peso totale', share: 'quota', est_len: 'Lunghezza stimata',
      layers: 'Layer', fill_price: 'Imposta prezzo in Spoolman',
      spools_in_print: 'Bobine usate in questa stampa', of_print: 'della stampa',
      spools_used_sub: 'bobine usate', print_details: 'Dettagli stampa',
      clearing_slot: 'Svuotamento slot...', slot_cleared: 'svuotato.', clear_err: 'Errore svuotamento',
      saving_dry_date: 'Salvataggio data...', save_err: 'Errore salvataggio', manual: 'Manuale',
      archiving: 'Archiviazione bobina...', archived_done: 'archiviata in Spoolman (non eliminata).',
      unarchiving: 'Ripristino bobina...', unarchived_done: 'ripristinata dall’archivio.',
      unarchive_err: 'Ripristino fallito',
    },
    pl: {
      spool: 'Szpula', empty: 'Puste', empty_slot: 'Pusty slot', archive: 'Zarchiwizowana',
      back: 'Wstecz', close: 'Zamknij', mat_size: 'Materiał i rozmiar',
      dry_set: 'Ustawienia suszenia', rem_weight: 'Pozostała waga', start_tare: 'Początkowa / Tara',
      used: 'Zużyto', rem_len: 'Pozostała długość', last_weigh: 'Ostatnie ważenie',
      last_used: 'Ostatnio użyta', last_dried: 'Ostatnio suszona',
      print_hist_hdr: 'Historia wydruków (kliknij po szczegóły)',
      no_prints_spool: 'Brak zapisanych wydruków dla tej szpuli.',
      dry_hist: 'Historia suszenia', no_dry_spool: 'Brak sesji suszenia dla tej szpuli.',
      failed: 'Nieudany', completed: 'Ukończony', used_this: 'Zużyto (ta szpula)',
      fil_cost: 'Koszt filamentu', clear_slot: 'Wyczyść slot', dried_today: 'Suszona dzisiaj',
      archive_btn: 'Archiwizuj', unarchive_btn: 'Przywróć',
      sess: 'sesja', sess_pl: 'sesje', spools: 'Szpule',
      active: 'Aktywna', finished: 'Zakończona', unknown: 'Nieznany',
      print_img: 'Podgląd wydruku', click_zoom: 'Kliknij, aby powiększyć',
      loading_ams: 'Ładowanie do AMS...', dried_saved: 'Data suszenia zapisana!',
      archive_err: 'Błąd archiwizacji',
      rename_job: 'Zmień nazwę', job_name_ph: 'Nazwa wydruku...', job_renamed: 'Zmieniono nazwę!', rename_err: 'Błąd zmiany nazwy',
      save_btn: 'Zapisz', print_time: 'Czas druku', finished_at: 'Zakończono',
      spools_used_cnt: 'Użyte szpule', spools_unit: 'szpul',
      total_print_w: 'Całkowita waga', share: 'udział', est_len: 'Szacowana długość',
      layers: 'Warstwy', fill_price: 'Ustaw cenę w Spoolman',
      spools_in_print: 'Szpule użyte w tym wydruku', of_print: 'wydruku',
      spools_used_sub: 'użytych szpul', print_details: 'Szczegóły wydruku',
      clearing_slot: 'Czyszczenie slotu...', slot_cleared: 'wyczyszczony.', clear_err: 'Błąd czyszczenia',
      saving_dry_date: 'Zapisywanie daty...', save_err: 'Błąd zapisu', manual: 'Ręcznie',
      archiving: 'Archiwizowanie szpuli...', archived_done: 'zarchiwizowana w Spoolman (nie usunięta).',
      unarchiving: 'Przywracanie szpuli...', unarchived_done: 'przywrócona z archiwum.',
      unarchive_err: 'Błąd przywracania',
    },
    pt: {
      spool: 'Bobina', empty: 'Vazia', empty_slot: 'Slot vazio', archive: 'Arquivada',
      back: 'Voltar', close: 'Fechar', mat_size: 'Material e tamanho',
      dry_set: 'Configuração de secagem', rem_weight: 'Peso restante', start_tare: 'Inicial / Tara',
      used: 'Usado', rem_len: 'Comprimento restante', last_weigh: 'Última pesagem',
      last_used: 'Último uso', last_dried: 'Última secagem',
      print_hist_hdr: 'Histórico de impressões (toque para detalhes)',
      no_prints_spool: 'Nenhuma impressão registrada para esta bobina.',
      dry_hist: 'Histórico de secagem', no_dry_spool: 'Nenhuma sessão de secagem registrada.',
      failed: 'Falhou', completed: 'Concluída', used_this: 'Usado (esta bobina)',
      fil_cost: 'Custo do filamento', clear_slot: 'Limpar slot', dried_today: 'Seca hoje',
      archive_btn: 'Arquivar', unarchive_btn: 'Restaurar',
      sess: 'sessão', sess_pl: 'sessões', spools: 'Bobinas',
      active: 'Ativa', finished: 'Concluída', unknown: 'Desconhecido',
      print_img: 'Pré-visualização', click_zoom: 'Clique para ampliar',
      loading_ams: 'Carregando no AMS...', dried_saved: 'Data de secagem salva!',
      archive_err: 'Falha ao arquivar',
      rename_job: 'Renomear', job_name_ph: 'Nome do trabalho...', job_renamed: 'Renomeado!', rename_err: 'Falha ao renomear',
      save_btn: 'Salvar', print_time: 'Tempo de impressão', finished_at: 'Concluído em',
      spools_used_cnt: 'Bobinas usadas', spools_unit: 'bobinas',
      total_print_w: 'Peso total', share: 'parte', est_len: 'Comprimento estimado',
      layers: 'Camadas', fill_price: 'Definir preço no Spoolman',
      spools_in_print: 'Bobinas usadas nesta impressão', of_print: 'da impressão',
      spools_used_sub: 'bobinas usadas', print_details: 'Detalhes da impressão',
      clearing_slot: 'Limpando slot...', slot_cleared: 'limpo.', clear_err: 'Falha ao limpar',
      saving_dry_date: 'Salvando data...', save_err: 'Falha ao salvar', manual: 'Manual',
      archiving: 'Arquivando bobina...', archived_done: 'arquivada no Spoolman (não excluída).',
      unarchiving: 'Restaurando bobina...', unarchived_done: 'restaurada do arquivo.',
      unarchive_err: 'Falha ao restaurar',
    },
    cs: {
      spool: 'Cívka', empty: 'Prázdná', empty_slot: 'Prázdný slot', archive: 'Archivováno',
      back: 'Zpět', close: 'Zavřít', mat_size: 'Materiál a velikost',
      dry_set: 'Nastavení sušení', rem_weight: 'Zbývající hmotnost', start_tare: 'Počáteční / Tára',
      used: 'Spotřebováno', rem_len: 'Zbývající délka', last_weigh: 'Poslední vážení',
      last_used: 'Naposledy použito', last_dried: 'Naposledy sušeno',
      print_hist_hdr: 'Historie tisku (klepněte pro detaily)',
      no_prints_spool: 'Pro tuto cívku zatím nejsou žádné tisky.',
      dry_hist: 'Historie sušení', no_dry_spool: 'Pro tuto cívku nejsou žádné relace sušení.',
      failed: 'Selhalo', completed: 'Dokončeno', used_this: 'Spotřebováno (tato cívka)',
      fil_cost: 'Cena filamentu', clear_slot: 'Vyčistit slot', dried_today: 'Usušeno dnes',
      archive_btn: 'Archivovat', unarchive_btn: 'Obnovit',
      sess: 'relace', sess_pl: 'relací', spools: 'Cívky',
      active: 'Aktivní', finished: 'Dokončeno', unknown: 'Neznámý',
      print_img: 'Náhled tisku', click_zoom: 'Klikněte pro zvětšení',
      loading_ams: 'Načítání do AMS...', dried_saved: 'Datum sušení uloženo!',
      archive_err: 'Archivace selhala',
      rename_job: 'Přejmenovat', job_name_ph: 'Název úlohy...', job_renamed: 'Přejmenováno!', rename_err: 'Přejmenování selhalo',
      save_btn: 'Uložit', print_time: 'Čas tisku', finished_at: 'Dokončeno',
      spools_used_cnt: 'Použité cívky', spools_unit: 'cívek',
      total_print_w: 'Celková hmotnost', share: 'podíl', est_len: 'Odhadovaná délka',
      layers: 'Vrstvy', fill_price: 'Nastavit cenu ve Spoolman',
      spools_in_print: 'Cívky použité v tomto tisku', of_print: 'tisku',
      spools_used_sub: 'použitých cívek', print_details: 'Detaily tisku',
      clearing_slot: 'Čištění slotu...', slot_cleared: 'vyčištěn.', clear_err: 'Vyčištění selhalo',
      saving_dry_date: 'Ukládání data...', save_err: 'Uložení selhalo', manual: 'Ručně',
      archiving: 'Archivace cívky...', archived_done: 'archivována ve Spoolman (nesmazána).',
      unarchiving: 'Obnovování cívky...', unarchived_done: 'obnovena z archivu.',
      unarchive_err: 'Obnovení selhalo',
    },
    zh: {
      spool: '料盘', empty: '空', empty_slot: '空槽位', archive: '已归档',
      back: '返回', close: '关闭', mat_size: '材料与规格',
      dry_set: '烘干设置', rem_weight: '剩余重量', start_tare: '初始 / 皮重',
      used: '已用', rem_len: '剩余长度', last_weigh: '上次称重',
      last_used: '上次使用', last_dried: '上次烘干',
      print_hist_hdr: '打印历史（点击查看详情）',
      no_prints_spool: '该料盘暂无打印记录。',
      dry_hist: '烘干历史', no_dry_spool: '该料盘暂无烘干记录。',
      failed: '失败', completed: '已完成', used_this: '本次消耗',
      fil_cost: '耗材成本', clear_slot: '清空槽位', dried_today: '今天已烘干',
      archive_btn: '归档', unarchive_btn: '取消归档',
      sess: '次', sess_pl: '次', spools: '料盘',
      active: '进行中', finished: '已结束', unknown: '未知',
      print_img: '打印预览', click_zoom: '点击放大',
      loading_ams: '正在装入 AMS...', dried_saved: '烘干日期已保存！',
      archive_err: '归档失败',
      rename_job: '重命名', job_name_ph: '任务名称...', job_renamed: '已重命名！', rename_err: '重命名失败',
      save_btn: '保存', print_time: '打印时间', finished_at: '完成时间',
      spools_used_cnt: '使用料盘数', spools_unit: '个料盘',
      total_print_w: '总打印重量', share: '占比', est_len: '估算长度',
      layers: '层数', fill_price: '在 Spoolman 中设置价格',
      spools_in_print: '本次打印使用的料盘', of_print: '占比',
      spools_used_sub: '个料盘', print_details: '打印详情',
      clearing_slot: '正在清空槽位...', slot_cleared: '已清空。', clear_err: '清空失败',
      saving_dry_date: '正在保存日期...', save_err: '保存失败', manual: '手动',
      archiving: '正在归档料盘...', archived_done: '已在 Spoolman 中归档（未删除）。',
      unarchiving: '正在恢复料盘...', unarchived_done: '已从归档恢复。',
      unarchive_err: '恢复失败',
    },
    sv: {
      spool: 'Spole', empty: 'Tom', empty_slot: 'Tom plats', archive: 'Arkiverad',
      back: 'Tillbaka', close: 'Stäng', mat_size: 'Material & storlek',
      dry_set: 'Torkinställning', rem_weight: 'Återstående vikt', start_tare: 'Start / Tara',
      used: 'Använt', rem_len: 'Återstående längd', last_weigh: 'Senast vägd',
      last_used: 'Senast använd', last_dried: 'Senast torkad',
      print_hist_hdr: 'Utskriftshistorik (tryck för detaljer)',
      no_prints_spool: 'Inga utskrifter loggade för denna spole ännu.',
      dry_hist: 'Torkningshistorik', no_dry_spool: 'Inga torksessioner registrerade ännu.',
      failed: 'Misslyckad', completed: 'Slutförd', used_this: 'Använt (denna spole)',
      fil_cost: 'Filamentkostnad', clear_slot: 'Töm plats', dried_today: 'Torkad idag',
      archive_btn: 'Arkivera', unarchive_btn: 'Återställ',
      sess: 'session', sess_pl: 'sessioner', spools: 'Spolar',
      active: 'Aktiv', finished: 'Klar', unknown: 'Okänd',
      print_img: 'Förhandsvisning', click_zoom: 'Klicka för att förstora',
      loading_ams: 'Laddar i AMS...', dried_saved: 'Torkdatum sparat!',
      archive_err: 'Arkivering misslyckades',
      rename_job: 'Byt namn', job_name_ph: 'Jobbnamn...', job_renamed: 'Namn bytt!', rename_err: 'Namnbyte misslyckades',
      save_btn: 'Spara', print_time: 'Utskriftstid', finished_at: 'Slutförd',
      spools_used_cnt: 'Använda spolar', spools_unit: 'spolar',
      total_print_w: 'Total vikt', share: 'andel', est_len: 'Beräknad längd',
      layers: 'Lager', fill_price: 'Ange pris i Spoolman',
      spools_in_print: 'Spolar använda i denna utskrift', of_print: 'av utskriften',
      spools_used_sub: 'spolar använda', print_details: 'Utskriftsdetaljer',
      clearing_slot: 'Tömmer plats...', slot_cleared: 'tömd.', clear_err: 'Kunde inte tömma',
      saving_dry_date: 'Sparar datum...', save_err: 'Kunde inte spara', manual: 'Manuell',
      archiving: 'Arkiverar spole...', archived_done: 'arkiverad i Spoolman (ej raderad).',
      unarchiving: 'Återställer spole...', unarchived_done: 'återställd från arkivet.',
      unarchive_err: 'Återställning misslyckades',
    },
    tr: {
      spool: 'Makara', empty: 'Boş', empty_slot: 'Boş yuva', archive: 'Arşivlendi',
      back: 'Geri', close: 'Kapat', mat_size: 'Malzeme ve boyut',
      dry_set: 'Kurutma ayarı', rem_weight: 'Kalan ağırlık', start_tare: 'Başlangıç / Dara',
      used: 'Kullanılan', rem_len: 'Kalan uzunluk', last_weigh: 'Son tartım',
      last_used: 'Son kullanım', last_dried: 'Son kurutma',
      print_hist_hdr: 'Baskı geçmişi (detaylar için dokunun)',
      no_prints_spool: 'Bu makara için henüz baskı kaydı yok.',
      dry_hist: 'Kurutma geçmişi', no_dry_spool: 'Bu makara için henüz kurutma oturumu yok.',
      failed: 'Başarısız', completed: 'Tamamlandı', used_this: 'Kullanılan (bu makara)',
      fil_cost: 'Filament maliyeti', clear_slot: 'Yuvayı temizle', dried_today: 'Bugün kurutuldu',
      archive_btn: 'Arşivle', unarchive_btn: 'Geri yükle',
      sess: 'oturum', sess_pl: 'oturum', spools: 'Makaralar',
      active: 'Aktif', finished: 'Bitti', unknown: 'Bilinmiyor',
      print_img: 'Baskı önizleme', click_zoom: 'Büyütmek için tıklayın',
      loading_ams: 'AMS’ye yükleniyor...', dried_saved: 'Kurutma tarihi kaydedildi!',
      archive_err: 'Arşivleme başarısız',
      rename_job: 'Yeniden adlandır', job_name_ph: 'İş adı...', job_renamed: 'Yeniden adlandırıldı!', rename_err: 'Adlandırma başarısız',
      save_btn: 'Kaydet', print_time: 'Baskı süresi', finished_at: 'Bitiş zamanı',
      spools_used_cnt: 'Kullanılan makaralar', spools_unit: 'makara',
      total_print_w: 'Toplam ağırlık', share: 'pay', est_len: 'Tahmini uzunluk',
      layers: 'Katman', fill_price: 'Spoolman’da fiyat belirle',
      spools_in_print: 'Bu baskıda kullanılan makaralar', of_print: 'baskıdan',
      spools_used_sub: 'makara kullanıldı', print_details: 'Baskı detayları',
      clearing_slot: 'Yuva temizleniyor...', slot_cleared: 'temizlendi.', clear_err: 'Temizleme başarısız',
      saving_dry_date: 'Tarih kaydediliyor...', save_err: 'Kaydetme başarısız', manual: 'Manuel',
      archiving: 'Makara arşivleniyor...', archived_done: 'Spoolman’da arşivlendi (silinmedi).',
      unarchiving: 'Makara geri yükleniyor...', unarchived_done: 'arşivden geri yüklendi.',
      unarchive_err: 'Geri yükleme başarısız',
    },
  };

  const SLOT_HIST_I18N = {
    nl: { slot_hist_title: 'AMS Slot Geschiedenis', slot_hist_tip: 'Klik voor geschiedenis van dit AMS-slot', slot_hist_empty: 'Nog geen spoelgeschiedenis gelogd voor dit AMS-slot.', slot_hist_load: 'Laad in AMS', slot_hist_active: 'Nu geladen' },
    en: { slot_hist_title: 'AMS Slot History', slot_hist_tip: 'Click for history of this AMS slot', slot_hist_empty: 'No spool history logged for this AMS slot yet.', slot_hist_load: 'Load in AMS', slot_hist_active: 'Loaded' },
    de: { slot_hist_title: 'AMS-Slot-Verlauf', slot_hist_tip: 'Klicken für Verlauf dieses AMS-Slots', slot_hist_empty: 'Noch kein Spulenverlauf für diesen AMS-Slot protokolliert.', slot_hist_load: 'In AMS laden', slot_hist_active: 'Geladen' },
    fr: { slot_hist_title: 'Historique du slot AMS', slot_hist_tip: 'Cliquer pour voir l’historique de ce slot AMS', slot_hist_empty: 'Aucun historique de bobine enregistré pour ce slot AMS.', slot_hist_load: 'Charger dans AMS', slot_hist_active: 'Chargée' },
    es: { slot_hist_title: 'Historial de ranura AMS', slot_hist_tip: 'Haz clic para ver el historial de esta ranura AMS', slot_hist_empty: 'Aún no hay historial de bobinas para esta ranura AMS.', slot_hist_load: 'Cargar en AMS', slot_hist_active: 'Cargada' },
    it: { slot_hist_title: 'Cronologia slot AMS', slot_hist_tip: 'Clicca per la cronologia di questo slot AMS', slot_hist_empty: 'Nessuna cronologia bobine registrata per questo slot AMS.', slot_hist_load: 'Carica in AMS', slot_hist_active: 'Caricata' },
    pl: { slot_hist_title: 'Historia slotu AMS', slot_hist_tip: 'Kliknij, aby zobaczyć historię tego slotu AMS', slot_hist_empty: 'Brak zapisanej historii szpul dla tego slotu AMS.', slot_hist_load: 'Załaduj do AMS', slot_hist_active: 'Załadowana' },
    pt: { slot_hist_title: 'Histórico do slot AMS', slot_hist_tip: 'Clique para ver o histórico deste slot AMS', slot_hist_empty: 'Ainda não há histórico de bobinas para este slot AMS.', slot_hist_load: 'Carregar no AMS', slot_hist_active: 'Carregada' },
    cs: { slot_hist_title: 'Historie slotu AMS', slot_hist_tip: 'Klikněte pro historii tohoto slotu AMS', slot_hist_empty: 'Pro tento slot AMS zatím není zaznamenána žádná historie cívek.', slot_hist_load: 'Načíst do AMS', slot_hist_active: 'Načteno' },
    zh: { slot_hist_title: 'AMS 槽位历史', slot_hist_tip: '点击查看此 AMS 槽位的料盘历史', slot_hist_empty: '此 AMS 槽位尚无料盘历史记录。', slot_hist_load: '装入 AMS', slot_hist_active: '当前已装入' },
    sv: { slot_hist_title: 'AMS-fackshistorik', slot_hist_tip: 'Klicka för historik för detta AMS-fack', slot_hist_empty: 'Ingen spolhistorik loggad för detta AMS-fack ännu.', slot_hist_load: 'Ladda i AMS', slot_hist_active: 'Laddad' },
    tr: { slot_hist_title: 'AMS Yuvası Geçmişi', slot_hist_tip: 'Bu AMS yuvasının geçmişi için tıklayın', slot_hist_empty: 'Bu AMS yuvası için henüz makara geçmişi kaydedilmedi.', slot_hist_load: 'AMS’ye yükle', slot_hist_active: 'Yüklü' },
  };
  const CLIM_I18N = {
    nl: { clim_title: 'Klimaatsensoren', clim_temp: 'Temperatuursensor', clim_hum: 'Luchtvochtigheidssensor', clim_none: '— Geen —', clim_save: 'Opslaan', clim_apply_loc: 'Ook op zelfde locatie', clim_apply_pfx: 'Ook op voorvoegsel', clim_saved: 'Klimaatsensoren opgeslagen' },
    en: { clim_title: 'Climate sensors', clim_temp: 'Temperature sensor', clim_hum: 'Humidity sensor', clim_none: '— None —', clim_save: 'Save', clim_apply_loc: 'Apply to same location', clim_apply_pfx: 'Apply to location prefix', clim_saved: 'Climate sensors saved' },
    de: { clim_title: 'Klimasensoren', clim_temp: 'Temperatursensor', clim_hum: 'Luftfeuchtigkeitssensor', clim_none: '— Keine —', clim_save: 'Speichern', clim_apply_loc: 'Auf gleichen Ort anwenden', clim_apply_pfx: 'Auf Orts-Präfix anwenden', clim_saved: 'Klimasensoren gespeichert' },
    fr: { clim_title: 'Capteurs climatiques', clim_temp: 'Capteur de température', clim_hum: 'Capteur d’humidité', clim_none: '— Aucun —', clim_save: 'Enregistrer', clim_apply_loc: 'Appliquer au même lieu', clim_apply_pfx: 'Appliquer au préfixe', clim_saved: 'Capteurs enregistrés' },
    es: { clim_title: 'Sensores climáticos', clim_temp: 'Sensor de temperatura', clim_hum: 'Sensor de humedad', clim_none: '— Ninguno —', clim_save: 'Guardar', clim_apply_loc: 'Aplicar a misma ubicación', clim_apply_pfx: 'Aplicar al prefijo', clim_saved: 'Sensores guardados' },
    it: { clim_title: 'Sensori climatici', clim_temp: 'Sensore temperatura', clim_hum: 'Sensore umidità', clim_none: '— Nessuno —', clim_save: 'Salva', clim_apply_loc: 'Applica a stessa posizione', clim_apply_pfx: 'Applica al prefisso', clim_saved: 'Sensori salvati' },
    pl: { clim_title: 'Czujniki klimatu', clim_temp: 'Czujnik temperatury', clim_hum: 'Czujnik wilgotności', clim_none: '— Brak —', clim_save: 'Zapisz', clim_apply_loc: 'Zastosuj do tej samej lokalizacji', clim_apply_pfx: 'Zastosuj do prefiksu', clim_saved: 'Czujniki zapisane' },
    pt: { clim_title: 'Sensores climáticos', clim_temp: 'Sensor de temperatura', clim_hum: 'Sensor de humidade', clim_none: '— Nenhum —', clim_save: 'Guardar', clim_apply_loc: 'Aplicar à mesma localização', clim_apply_pfx: 'Aplicar ao prefixo', clim_saved: 'Sensores guardados' },
    cs: { clim_title: 'Klimatické senzory', clim_temp: 'Senzor teploty', clim_hum: 'Senzor vlhkosti', clim_none: '— Žádný —', clim_save: 'Uložit', clim_apply_loc: 'Použít na stejné místo', clim_apply_pfx: 'Použít na předponu', clim_saved: 'Senzory uloženy' },
    zh: { clim_title: '环境传感器', clim_temp: '温度传感器', clim_hum: '湿度传感器', clim_none: '— 无 —', clim_save: '保存', clim_apply_loc: '应用到相同位置', clim_apply_pfx: '应用到位置前缀', clim_saved: '环境传感器已保存' },
    sv: { clim_title: 'Klimatsensorer', clim_temp: 'Temperatursensor', clim_hum: 'Luftfuktighetssensor', clim_none: '— Ingen —', clim_save: 'Spara', clim_apply_loc: 'Använd på samma plats', clim_apply_pfx: 'Använd på platsprefix', clim_saved: 'Klimatsensorer sparade' },
    tr: { clim_title: 'İklim sensörleri', clim_temp: 'Sıcaklık sensörü', clim_hum: 'Nem sensörü', clim_none: '— Yok —', clim_save: 'Kaydet', clim_apply_loc: 'Aynı konuma uygula', clim_apply_pfx: 'Konum ön ekine uygula', clim_saved: 'Sensörler kaydedildi' },
  };
  for (const _k of Object.keys(SLOT_HIST_I18N)) {
    if (POPUP_I18N[_k]) Object.assign(POPUP_I18N[_k], SLOT_HIST_I18N[_k], CLIM_I18N[_k] || {});
  }

  const _popupLang = () => {
    const ha = document.querySelector('home-assistant');
    const st = ha?.hass?.states || {};
    const pref = st['sensor.bambuspool_printers_config']?.attributes?.settings?.language ||
      st['sensor.spoolmanscale_printers_config']?.attributes?.settings?.language ||
      localStorage.getItem('bambuspool_lang') || 'auto';
    const raw = (pref && pref !== 'auto' ? pref : String(ha?.hass?.language || navigator.language || 'en')).slice(0, 2).toLowerCase();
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
    const seenTrays = new Set();
    const amsModelMap = { ams_lite: 'AMS Lite', ams: 'AMS', ams_2_pro: 'AMS 2 Pro', ams_ht: 'AMS HT' };
    const addSlot = (px, amsNum, slotNum, trayEid, pCfg) => {
      if (!trayEid || seenTrays.has(trayEid)) return;
      seenTrays.add(trayEid);
      const short = px.split('_')[0];
      const shortUp = short.toUpperCase();
      const pName = pCfg?.name || `Bambu Lab ${shortUp}`;
      const amsBase = amsModelMap[pCfg?.amsType] || 'AMS';
      const helperEid = `input_number.ams_${px}_ams_${amsNum}_slot_${slotNum}_spool_id`;
      const candidates = [
        `sensor.bambuspool_${px}_ams_${amsNum}_slot_${slotNum}_spool`,
        `sensor.bambuspool_${short}_ams_${amsNum}_slot_${slotNum}_spool`,
        ...(amsNum === 1 ? [`sensor.${short}_ams_slot_${slotNum}_spool`, `sensor.${px}_ams_slot_${slotNum}_spool`] : []),
        helperEid,
      ];
      const slotEid = candidates.find((c) => states[c]) || helperEid;
      slots.push({
        slot: slotEid,
        tray: trayEid,
        helper: states[helperEid] ? helperEid : '',
        printerId: `${px}_ams_${amsNum}`,
        printerPrefix: px,
        amsNum,
        slotNum,
        title: `${pName} · ${amsBase}${amsNum > 1 ? ` ${amsNum}` : ''} Slot ${slotNum}`,
      });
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

    const spoolClimMap =
      (states['sensor.bambuspool_printers_config'] || states['sensor.spoolmanscale_printers_config'])?.attributes?.spool_climate || {};
    const spoolClim = hasSpool ? (spoolClimMap[String(spoolId)] || {}) : {};
    const climSensorOpts = (curVal) => {
      const eids = Object.keys(states).filter((k) => k.startsWith('sensor.')).sort();
      return `<option value="">${escapeHtml(_pt('clim_none'))}</option>` + eids.map((eid) => {
        const fn = states[eid]?.attributes?.friendly_name || eid;
        return `<option value="${escapeHtml(eid)}" ${curVal === eid ? 'selected' : ''}>${escapeHtml(fn)} (${escapeHtml(eid)})</option>`;
      }).join('');
    };
    const climParts = [];
    const cT = spoolClim.temp_entity ? states[spoolClim.temp_entity] : null;
    const cH = spoolClim.humidity_entity ? states[spoolClim.humidity_entity] : null;
    if (cT && !['unknown', 'unavailable'].includes(cT.state)) {
      climParts.push(`🌡️ ${cT.state}${cT.attributes?.unit_of_measurement || '°C'}`);
    }
    if (cH && !['unknown', 'unavailable'].includes(cH.state)) {
      climParts.push(`💧 ${cH.state}${cH.attributes?.unit_of_measurement || '%'}`);
    }

    const items = [
      { label: _pt('mat_size'), value: specLine },
      ...(climParts.length ? [{ label: _pt('clim_title'), value: climParts.join(' · ') }] : []),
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
                ${
                  currentAmsSlot
                    ? `<button type="button" class="badge" id="slot-hist-badge" title="${escapeHtml(_pt('slot_hist_tip'))}" style="cursor:pointer;border:1px solid rgba(15,23,42,0.16);display:inline-flex;align-items:center;gap:5px;">
                        <ha-icon icon="mdi:history" style="--mdc-icon-size:14px;"></ha-icon>
                        <span>${escapeHtml(cfg.title || currentAmsSlot.title || 'AMS Slot')}</span>
                      </button>`
                    : `<span class="badge">${escapeHtml(cfg.title || 'AMS Slot')}</span>`
                }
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
                hasSpool
                  ? `<details style="margin:10px 0 6px;padding:8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.22);background:rgba(148,163,184,0.06);">
                      <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--secondary-text-color);">${escapeHtml(_pt('clim_title'))}${climParts.length ? ` · ${escapeHtml(climParts.join(' · '))}` : ''}</summary>
                      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
                        <div>
                          <div style="font-size:11px;font-weight:700;color:var(--secondary-text-color);margin-bottom:4px;">${escapeHtml(_pt('clim_temp'))}</div>
                          <select class="ams-select" id="clim-temp-sel" style="width:100%;">${climSensorOpts(spoolClim.temp_entity || '')}</select>
                        </div>
                        <div>
                          <div style="font-size:11px;font-weight:700;color:var(--secondary-text-color);margin-bottom:4px;">${escapeHtml(_pt('clim_hum'))}</div>
                          <select class="ams-select" id="clim-hum-sel" style="width:100%;">${climSensorOpts(spoolClim.humidity_entity || '')}</select>
                        </div>
                      </div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                        <button class="btn-action btn-load" id="btn-clim-save" type="button">${escapeHtml(_pt('clim_save'))}</button>
                        ${
                          spoolAttrs.location
                            ? `<button class="btn-action btn-dry" id="btn-clim-loc" type="button">${escapeHtml(_pt('clim_apply_loc'))} (${escapeHtml(spoolAttrs.location)})</button>
                               <button class="btn-action btn-dry" id="btn-clim-pfx" type="button">${escapeHtml(_pt('clim_apply_pfx'))} (${escapeHtml(String(spoolAttrs.location).split(/[,/|-]/)[0].trim())})</button>`
                            : ''
                        }
                      </div>
                    </details>`
                  : ''
              }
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
                            <button class="btn-action btn-load" id="btn-ams-load" type="button">Laad in AMS</button>
                            ${
                              ((states['sensor.bambuspool_printers_config'] || states['sensor.spoolmanscale_printers_config'])?.attributes?.printers || []).some((pr) => pr?.devmode_enabled)
                                ? `<button class="btn-action btn-dry" id="btn-devmode-sync" type="button">Sync → Printer (LAN)</button>`
                                : ''
                            }`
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
            <div class="dry-history-view" id="ams-history-view">
              <div id="ams-history-list"></div>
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
    const amsHistView = shadow.getElementById('ams-history-view');
    const amsHistList = shadow.getElementById('ams-history-list');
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
      amsHistView.classList.remove('active');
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
        bindSlotBadge();
      }
      heroTitle.textContent = origTitle;
      heroSub.textContent = origSub;
    };

    const showAmsHistoryView = () => {
      if (!currentAmsSlot) return;
      printView.classList.remove('active');
      dryHistView.classList.remove('active');
      spoolView.classList.add('hidden');
      amsHistView.classList.add('active');
      if (spoolmanLink) spoolmanLink.style.display = 'none';
      backBtn.style.display = 'inline-flex';
      heroBadges.style.display = 'none';
      heroTitle.textContent = _pt('slot_hist_title');
      heroSub.textContent = cfg.title || currentAmsSlot.title || 'AMS Slot';

      const slotState = states[currentAmsSlot.slot];
      const rawHist = Array.isArray(slotState?.attributes?.slot_history) ? [...slotState.attributes.slot_history] : [];
      if (hasSpool && !rawHist.some((x) => Number(x?.spool_id) === Number(spoolId))) {
        rawHist.unshift({
          spool_id: spoolId,
          ts: slotState?.last_changed || new Date().toISOString(),
          filament: filamentName,
          vendor,
          material,
          color: hex,
          weight_g: remainingG,
        });
      }

      if (!rawHist.length) {
        amsHistList.innerHTML = `<div class="log-empty">${_pt('slot_hist_empty')}</div>`;
        return;
      }

      amsHistList.innerHTML = `<div class="log-list">${rawHist.map((entry) => {
        const hSid = Number(entry.spool_id || 0);
        const liveSp = states[`sensor.spoolman_spool_${hSid}`];
        const liveA = liveSp?.attributes || {};
        const hVendor = entry.vendor || liveA.filament_vendor_name || '';
        const hFil = liveA.filament_name || entry.filament || `${_pt('spool')} #${hSid}`;
        const hMat = liveA.filament_material || entry.material || '';
        const hHx = normalizeHex(liveA.filament_color_hex || entry.color || '#64748B');
        const hW = liveSp && !['unknown', 'unavailable'].includes(liveSp.state) ? Number(liveSp.state) : Number(entry.weight_g ?? 0);
        const isCurrent = hasSpool && Number(spoolId) === hSid;
        return `
          <div class="log-row ams-hist-row" data-hist-sid="${hSid}" style="gap:12px;">
            <span style="width:16px;height:16px;border-radius:50%;background:${escapeHtml(hHx)};border:1px solid rgba(148,163,184,0.45);flex-shrink:0;"></span>
            <div class="log-left">
              <div class="log-job">#${hSid} · ${escapeHtml(hVendor ? `${hVendor} · ${hFil}` : hFil)} ${hMat ? `(${escapeHtml(hMat)})` : ''}</div>
              <div class="log-meta">${entry.ts ? escapeHtml(formatDateTime(entry.ts)) : ''} · ${Math.round(Number.isFinite(hW) ? hW : 0)} g</div>
            </div>
            <button type="button" class="btn-action btn-slot-hist-load" data-load-sid="${hSid}" data-load-w="${Number.isFinite(hW) ? Math.max(0, hW) : 0}" ${isCurrent ? 'disabled' : ''} style="background:${isCurrent ? 'rgba(148,163,184,0.22)' : '#0d7377'};color:${isCurrent ? 'var(--secondary-text-color,#64748b)' : '#fff'};padding:6px 12px;font-size:12px;flex-shrink:0;">
              ${isCurrent ? escapeHtml(_pt('slot_hist_active')) : escapeHtml(_pt('slot_hist_load'))}
            </button>
          </div>`;
      }).join('')}</div>`;

      amsHistList.querySelectorAll('.ams-hist-row').forEach((row) => {
        row.addEventListener('click', () => {
          const hSid = Number(row.getAttribute('data-hist-sid') || 0);
          if (!hSid) return;
          popupHistory.push({ ...cfg });
          openSpoolPopup({ spool_id: hSid, slot_entity: currentAmsSlot.slot, tray_entity: cfg.tray_entity, title: cfg.title }, { fromStack: true });
        });
      });

      amsHistList.querySelectorAll('.btn-slot-hist-load').forEach((btn) => {
        btn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          const hSid = Number(btn.getAttribute('data-load-sid') || 0);
          const hW = Number(btn.getAttribute('data-load-w') || 0);
          if (!hSid || !ha?.hass) return;
          btn.disabled = true;
          const assignPayload = {
            event: 'spoolman_assign_ams',
            spool_id: hSid,
            printer: currentAmsSlot.printerId,
            ams_slot: currentAmsSlot.slotNum,
            remaining_weight_g: hW,
            timestamp: new Date().toISOString(),
          };
          try {
            if (typeof ha.hass.callWS === 'function') {
              try {
                await ha.hass.callWS({ type: 'bambuspool/sync', subtopic: 'ams/assign', payload: assignPayload, retain: false });
              } catch (_e) {
                await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/ams/assign', retain: false, payload: JSON.stringify(assignPayload) });
              }
            } else {
              await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/ams/assign', retain: false, payload: JSON.stringify(assignPayload) });
            }
            btn.textContent = _pt('slot_hist_active');
            btn.style.background = 'rgba(148,163,184,0.22)';
            btn.style.color = 'var(--secondary-text-color,#64748b)';
            setTimeout(() => closeModal(), 650);
          } catch (_err) {
            btn.disabled = false;
          }
        });
      });
    };

    const bindSlotBadge = () => {
      const sb = shadow.getElementById('slot-hist-badge');
      if (sb) sb.addEventListener('click', showAmsHistoryView);
    };
    bindSlotBadge();

    const showDryHistoryView = () => {
      printView.classList.remove('active');
      amsHistView.classList.remove('active');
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
            const syncPayload = { logs: nextLogs };
            if (typeof curHa.callWS === 'function') {
              try {
                await curHa.callWS({ type: 'bambuspool/sync', subtopic: 'spool_log', payload: syncPayload, retain: true });
              } catch (_e) {
                await curHa.callService('mqtt', 'publish', { topic: 'spoolmanscale/spool_log', retain: true, payload: JSON.stringify(syncPayload) });
              }
            } else {
              await curHa.callService('mqtt', 'publish', { topic: 'spoolmanscale/spool_log', retain: true, payload: JSON.stringify(syncPayload) });
            }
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
      const inSubView = printView.classList.contains('active') || dryHistView.classList.contains('active') || amsHistView.classList.contains('active');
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
          const assignPayload = {
            event: 'spoolman_assign_ams',
            spool_id: spoolId,
            printer: targetSlot.printerId,
            ams_slot: targetSlot.slotNum,
            remaining_weight_g: Number.isFinite(w) ? Math.max(0, w) : 0,
            timestamp: new Date().toISOString(),
          };
          if (typeof ha.hass.callWS === 'function') {
            try {
              await ha.hass.callWS({ type: 'bambuspool/sync', subtopic: 'ams/assign', payload: assignPayload, retain: false });
            } catch (_e) {
              await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/ams/assign', retain: false, payload: JSON.stringify(assignPayload) });
            }
          } else {
            await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/ams/assign', retain: false, payload: JSON.stringify(assignPayload) });
          }
          setFeedback(`Spoel #${spoolId} geladen in ${targetSlot.title}.`);
          setTimeout(closeModal, 650);
        } catch (err) {
          setFeedback(`Fout bij laden: ${err?.message || err}`);
        }
      });
    }

    const devmodeSyncBtn = shadow.getElementById('btn-devmode-sync');
    if (devmodeSyncBtn && hasSpool) {
      devmodeSyncBtn.addEventListener('click', async () => {
        const sel = shadow.getElementById('ams-target-select');
        const targetSlot = amsSlotsList.find((s) => s.slot === sel?.value) || currentAmsSlot;
        if (!targetSlot || !ha?.hass?.callWS) return;
        devmodeSyncBtn.disabled = true;
        try {
          setFeedback('Developer Mode LAN-sync verzenden...');
          const res = await ha.hass.callWS({
            type: 'bambuspool/devmode_sync',
            spool_id: spoolId,
            printer: targetSlot.printerId,
            ams_slot: targetSlot.slotNum,
          });
          if (res?.ok) {
            setFeedback(`Developer Mode sync geslaagd voor ${targetSlot.title}.`);
          } else {
            setFeedback(`Developer Mode sync geweigerd: ${res?.error || 'onbekende fout'}`);
          }
        } catch (err) {
          setFeedback(`Fout bij LAN-sync: ${err?.message || err}`);
        } finally {
          devmodeSyncBtn.disabled = false;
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
          const clearPayload = {
            spool_id: 0,
            weight_g: 0,
            occupied: false,
            filament: 'Empty',
            color: '',
          };
          const clearSub = `ams/state/${currentAmsSlot.printerId}/${currentAmsSlot.slotNum}`;
          if (typeof ha.hass.callWS === 'function') {
            try {
              await ha.hass.callWS({ type: 'bambuspool/sync', subtopic: clearSub, payload: clearPayload, retain: true });
            } catch (_e) {
              await ha.hass.callService('mqtt', 'publish', { topic: `spoolmanscale/${clearSub}`, retain: true, payload: JSON.stringify(clearPayload) });
            }
          } else {
            await ha.hass.callService('mqtt', 'publish', { topic: `spoolmanscale/${clearSub}`, retain: true, payload: JSON.stringify(clearPayload) });
          }
          setFeedback(`${currentAmsSlot.title} ${_pt('slot_cleared')}`);
          setTimeout(closeModal, 650);
        } catch (err) {
          setFeedback(`${_pt('clear_err')}: ${err?.message || err}`);
        }
      });
    }

    const climSave = async (ids) => {
      if (!ha?.hass?.callWS) return;
      const temp_entity = shadow.getElementById('clim-temp-sel')?.value || '';
      const humidity_entity = shadow.getElementById('clim-hum-sel')?.value || '';
      try {
        await ha.hass.callWS({
          type: 'bambuspool/sync',
          subtopic: 'spool/climate',
          payload: { spool_ids: ids, temp_entity, humidity_entity },
          retain: false,
        });
        setFeedback(`${_pt('clim_saved')} (${ids.length})`);
      } catch (err) {
        setFeedback(`${err?.message || err}`);
      }
    };
    shadow.getElementById('btn-clim-save')?.addEventListener('click', () => climSave([spoolId]));
    shadow.getElementById('btn-clim-loc')?.addEventListener('click', () => {
      const loc = String(spoolAttrs.location || '').trim().toLowerCase();
      if (!loc) return;
      const ids = Object.keys(states)
        .filter((k) => /^sensor\.spoolman_spool_\d+$/.test(k))
        .filter((k) => String(states[k]?.attributes?.location || '').trim().toLowerCase() === loc)
        .map((k) => Number(states[k]?.attributes?.id ?? k.replace('sensor.spoolman_spool_', '')))
        .filter((n) => Number.isFinite(n) && n > 0);
      climSave(ids.length ? ids : [spoolId]);
    });
    shadow.getElementById('btn-clim-pfx')?.addEventListener('click', () => {
      const pfx = String(spoolAttrs.location || '').split(/[,/|-]/)[0].trim().toLowerCase();
      if (!pfx) return;
      const ids = Object.keys(states)
        .filter((k) => /^sensor\.spoolman_spool_\d+$/.test(k))
        .filter((k) => String(states[k]?.attributes?.location || '').trim().toLowerCase().startsWith(pfx))
        .map((k) => Number(states[k]?.attributes?.id ?? k.replace('sensor.spoolman_spool_', '')))
        .filter((n) => Number.isFinite(n) && n > 0);
      climSave(ids.length ? ids : [spoolId]);
    });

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
          const dryPayload = {
            logs: prevLogs,
            sessions: [newSession, ...prevSessions].slice(0, 50),
          };
          if (typeof ha.hass.callWS === 'function') {
            try {
              await ha.hass.callWS({ type: 'bambuspool/sync', subtopic: 'dry_log', payload: dryPayload, retain: true });
            } catch (_e) {
              await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/dry_log', retain: true, payload: JSON.stringify(dryPayload) });
            }
          } else {
            await ha.hass.callService('mqtt', 'publish', { topic: 'spoolmanscale/dry_log', retain: true, payload: JSON.stringify(dryPayload) });
          }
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
