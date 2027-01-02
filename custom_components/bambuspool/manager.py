"""Core runtime manager for BambuSpool."""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone
import json
import logging
from pathlib import Path
import re
import time
from typing import Any

import aiohttp

from homeassistant.components import mqtt
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_STATE_CHANGED
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.network import get_url
from homeassistant.helpers.storage import Store

from .const import (
    CONF_DEDUCT_ON_FAIL,
    CONF_LOW_STOCK_G,
    CONF_MQTT_PREFIX,
    CONF_SPOOLMAN_URL,
    DEFAULT_DEDUCT_ON_FAIL,
    DEFAULT_LOW_STOCK_G,
    DEFAULT_MQTT_PREFIX,
    DEFAULT_SPOOLMAN_URL,
    SIGNAL_NEW_AMS_SLOTS,
    SIGNAL_STATE_UPDATED,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .devmode_sync import async_sync_spool_to_printer

_LOGGER = logging.getLogger(__name__)

PRINTER_STATUS_RE = re.compile(r"^sensor\.(.+)_(printstatus|print_status)$")
AMS_TRAY_RE = re.compile(r"^sensor\.(.+)_ams_(\d+)_tray_(\d+)$")
AMS_DRY_RE = re.compile(r"^binary_sensor\.(.+)_ams_(\d+)_(drogen|drying)$")
HMS_ERR_RE = re.compile(r"^binary_sensor\.(.+)_(hms_fouten|hms_errors|printfout|print_error)$")

PRINTING_STATES = {"running", "pause", "prepare", "slicing"}


def _now_iso() -> str:
    """Return current UTC timestamp in ISO-8601 format."""
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _write_cover_file(file_path: Path, data: bytes) -> None:
    """Write cover snapshot bytes on executor thread."""
    file_path.parent.mkdir(parents=True, exist_ok=True)
    file_path.write_bytes(data)


class BambuSpoolManager:
    """Coordinates Spoolman API, Bambu Lab state tracking, and MQTT scale bridge."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        """Initialize manager."""
        self.hass = hass
        self.entry = entry
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._unsubs: list[CALLBACK_TYPE] = []
        self._save_Lock = asyncio.Lock()

        self.spoolman_online: bool = False
        self.scale_online: bool = False
        self.telemetry: dict[str, Any] = {"weight_g": 0.0}
        self.mqtt_feed: list[dict[str, Any]] = []
        self.spools_by_id: dict[int, dict[str, Any]] = {}
        self.archived_spools: list[dict[str, Any]] = []

        # Persisted structures
        self.ams_assignments: dict[str, dict[str, Any]] = {}
        self.ams_slot_history: dict[str, list[dict[str, Any]]] = {}
        self.slot_counters: dict[str, int] = {}
        self.active_prints: dict[str, dict[str, Any]] = {}
        self.print_log: dict[str, list[dict[str, Any]]] = {}
        self.dry_log: dict[str, Any] = {"logs": {}, "sessions": []}
        self.active_dry_sessions: dict[str, dict[str, Any]] = {}
        self.printers_config: dict[str, Any] = {"printers": [], "settings": {}}
        self.spool_climate: dict[str, dict[str, str]] = {}

        self.known_ams_slots: dict[str, dict[str, Any]] = {}
        self._last_dry_sample_ts: dict[str, float] = {}
        self._hms_pending_tasks: dict[str, asyncio.Task[Any]] = {}
        self._hms_last_notified: dict[str, float] = {}

    def _n(self, key: str, **kwargs: Any) -> str:
        """Return localized notification string across all 12 supported languages."""
        pref = str(self.settings.get("language") or "auto").lower()
        raw_lang = str(getattr(self.hass.config, "language", "en") or "en").lower()
        lang = pref if pref != "auto" else raw_lang
        lang = "zh" if lang.startswith("zh") else lang[:2]
        supported = {"nl", "en", "de", "fr", "es", "it", "pl", "pt", "cs", "zh", "sv", "tr"}
        if lang not in supported:
            lang = "en"
        table = {
            "nl": {
                "hms_title": "BambuSpool: Fout op {printer}",
                "hms_msg": "Er is een HMS- of printfout gedetecteerd op {printer}.",
                "insuff_title": "BambuSpool: Te weinig filament ({printer})",
                "insuff_msg": "Print vereist {needed} g, maar spoel #{sid} heeft nog {rem} g.",
                "low_title": "BambuSpool: Spoel #{sid} bijna leeg",
                "low_msg": "{name} (#{sid}) staat nu op {rem} g (drempel: {thresh} g).",
                "status_failed": "mislukt ({pct}%)",
                "status_done": "voltooid",
                "print_title": "BambuSpool: Print {status}",
                "dry_title": "BambuSpool: Droogsessie voltooid",
                "dry_msg": "Droogsessie op {source} is afgerond.",
            },
            "en": {
                "hms_title": "BambuSpool: Error on {printer}",
                "hms_msg": "An HMS or print error was detected on {printer}.",
                "insuff_title": "BambuSpool: Insufficient filament ({printer})",
                "insuff_msg": "Print requires {needed} g, but spool #{sid} only has {rem} g left.",
                "low_title": "BambuSpool: Spool #{sid} low stock",
                "low_msg": "{name} (#{sid}) is now at {rem} g (threshold: {thresh} g).",
                "status_failed": "failed ({pct}%)",
                "status_done": "completed",
                "print_title": "BambuSpool: Print {status}",
                "dry_title": "BambuSpool: Drying session finished",
                "dry_msg": "Drying session on {source} has finished.",
            },
            "de": {
                "hms_title": "BambuSpool: Fehler auf {printer}",
                "hms_msg": "Ein HMS- oder Druckfehler wurde auf {printer} erkannt.",
                "insuff_title": "BambuSpool: Zu wenig Filament ({printer})",
                "insuff_msg": "Druck benötigt {needed} g, aber Spule #{sid} hat nur noch {rem} g.",
                "low_title": "BambuSpool: Spule #{sid} fast leer",
                "low_msg": "{name} (#{sid}) hat noch {rem} g (Schwelle: {thresh} g).",
                "status_failed": "fehlgeschlagen ({pct}%)",
                "status_done": "abgeschlossen",
                "print_title": "BambuSpool: Druck {status}",
                "dry_title": "BambuSpool: Trocknung abgeschlossen",
                "dry_msg": "Trocknungsvorgang auf {source} ist abgeschlossen.",
            },
            "fr": {
                "hms_title": "BambuSpool : Erreur sur {printer}",
                "hms_msg": "Une erreur HMS ou d'impression a été détectée sur {printer}.",
                "insuff_title": "BambuSpool : Filament insuffisant ({printer})",
                "insuff_msg": "L'impression nécessite {needed} g, mais la bobine #{sid} n'a que {rem} g.",
                "low_title": "BambuSpool : Bobine #{sid} presque vide",
                "low_msg": "{name} (#{sid}) est à {rem} g (seuil : {thresh} g).",
                "status_failed": "échouée ({pct}%)",
                "status_done": "terminée",
                "print_title": "BambuSpool : Impression {status}",
                "dry_title": "BambuSpool : Séchage terminé",
                "dry_msg": "La session de séchage sur {source} est terminée.",
            },
            "es": {
                "hms_title": "BambuSpool: Error en {printer}",
                "hms_msg": "Se detectó un error HMS o de impresión en {printer}.",
                "insuff_title": "BambuSpool: Filamento insuficiente ({printer})",
                "insuff_msg": "La impresión requiere {needed} g, pero la bobina #{sid} solo tiene {rem} g.",
                "low_title": "BambuSpool: Bobina #{sid} con poco stock",
                "low_msg": "{name} (#{sid}) tiene {rem} g (umbral: {thresh} g).",
                "status_failed": "fallida ({pct}%)",
                "status_done": "completada",
                "print_title": "BambuSpool: Impresión {status}",
                "dry_title": "BambuSpool: Secado finalizado",
                "dry_msg": "La sesión de secado en {source} ha terminado.",
            },
            "it": {
                "hms_title": "BambuSpool: Errore su {printer}",
                "hms_msg": "Rilevato un errore HMS o di stampa su {printer}.",
                "insuff_title": "BambuSpool: Filamento insufficiente ({printer})",
                "insuff_msg": "La stampa richiede {needed} g, ma la bobina #{sid} ha solo {rem} g.",
                "low_title": "BambuSpool: Bobina #{sid} quasi esaurita",
                "low_msg": "{name} (#{sid}) è a {rem} g (soglia: {thresh} g).",
                "status_failed": "fallita ({pct}%)",
                "status_done": "completata",
                "print_title": "BambuSpool: Stampa {status}",
                "dry_title": "BambuSpool: Asciugatura completata",
                "dry_msg": "La sessione di asciugatura su {source} è terminata.",
            },
            "pl": {
                "hms_title": "BambuSpool: Błąd na {printer}",
                "hms_msg": "Wykryto błąd HMS lub druku na {printer}.",
                "insuff_title": "BambuSpool: Za mało filamentu ({printer})",
                "insuff_msg": "Wydruk wymaga {needed} g, a szpula #{sid} ma tylko {rem} g.",
                "low_title": "BambuSpool: Niski stan szpuli #{sid}",
                "low_msg": "{name} (#{sid}) ma teraz {rem} g (próg: {thresh} g).",
                "status_failed": "nieudany ({pct}%)",
                "status_done": "zakończony",
                "print_title": "BambuSpool: Druk {status}",
                "dry_title": "BambuSpool: Suszenie zakończone",
                "dry_msg": "Sesja suszenia na {source} została zakończona.",
            },
            "pt": {
                "hms_title": "BambuSpool: Erro em {printer}",
                "hms_msg": "Foi detetado um erro HMS ou de impressão em {printer}.",
                "insuff_title": "BambuSpool: Filamento insuficiente ({printer})",
                "insuff_msg": "A impressão requer {needed} g, mas a bobina #{sid} só tem {rem} g.",
                "low_title": "BambuSpool: Bobina #{sid} com stock baixo",
                "low_msg": "{name} (#{sid}) está com {rem} g (limite: {thresh} g).",
                "status_failed": "falhou ({pct}%)",
                "status_done": "concluída",
                "print_title": "BambuSpool: Impressão {status}",
                "dry_title": "BambuSpool: Secagem concluída",
                "dry_msg": "A sessão de secagem em {source} terminou.",
            },
            "cs": {
                "hms_title": "BambuSpool: Chyba na {printer}",
                "hms_msg": "Na {printer} byla zjištěna chyba HMS nebo tisku.",
                "insuff_title": "BambuSpool: Nedostatek filamentu ({printer})",
                "insuff_msg": "Tisk vyžaduje {needed} g, ale cívka #{sid} má jen {rem} g.",
                "low_title": "BambuSpool: Cívka #{sid} téměř prázdná",
                "low_msg": "{name} (#{sid}) má nyní {rem} g (limit: {thresh} g).",
                "status_failed": "selhal ({pct}%)",
                "status_done": "dokončen",
                "print_title": "BambuSpool: Tisk {status}",
                "dry_title": "BambuSpool: Sušení dokončeno",
                "dry_msg": "Sušení na {source} bylo dokončeno.",
            },
            "zh": {
                "hms_title": "BambuSpool：{printer} 发生错误",
                "hms_msg": "在 {printer} 上检测到 HMS 或打印错误。",
                "insuff_title": "BambuSpool：耗材不足 ({printer})",
                "insuff_msg": "打印需要 {needed} g，但料盘 #{sid} 仅剩 {rem} g。",
                "low_title": "BambuSpool：料盘 #{sid} 余量不足",
                "low_msg": "{name} (#{sid}) 当前剩余 {rem} g（阈值：{thresh} g）。",
                "status_failed": "失败 ({pct}%)",
                "status_done": "已完成",
                "print_title": "BambuSpool：打印{status}",
                "dry_title": "BambuSpool：烘干完成",
                "dry_msg": "{source} 上的烘干已完成。",
            },
            "sv": {
                "hms_title": "BambuSpool: Fel på {printer}",
                "hms_msg": "Ett HMS- eller utskriftsfel upptäcktes på {printer}.",
                "insuff_title": "BambuSpool: Otillräckligt filament ({printer})",
                "insuff_msg": "Utskriften kräver {needed} g, men spole #{sid} har bara {rem} g kvar.",
                "low_title": "BambuSpool: Spole #{sid} låg nivå",
                "low_msg": "{name} (#{sid}) har nu {rem} g (gräns: {thresh} g).",
                "status_failed": "misslyckades ({pct}%)",
                "status_done": "slutförd",
                "print_title": "BambuSpool: Utskrift {status}",
                "dry_title": "BambuSpool: Torkning klar",
                "dry_msg": "Torkning på {source} har avslutats.",
            },
            "tr": {
                "hms_title": "BambuSpool: {printer} üzerinde hata",
                "hms_msg": "{printer} üzerinde bir HMS veya yazdırma hatası algılandı.",
                "insuff_title": "BambuSpool: Yetersiz filament ({printer})",
                "insuff_msg": "Yazdırma {needed} g gerektiriyor, ancak makara #{sid} yalnızca {rem} g kaldı.",
                "low_title": "BambuSpool: Makara #{sid} azaldı",
                "low_msg": "{name} (#{sid}) şu anda {rem} g (eşik: {thresh} g).",
                "status_failed": "başarısız ({pct}%)",
                "status_done": "tamamlandı",
                "print_title": "BambuSpool: Yazdırma {status}",
                "dry_title": "BambuSpool: Kurutma tamamlandı",
                "dry_msg": "{source} üzerindeki kurutma oturumu tamamlandı.",
            },
        }
        tmpl = table[lang].get(key, table["en"].get(key, key))
        return tmpl.format(**kwargs)

    @property
    def cfg(self) -> dict[str, Any]:
        """Merged entry data + options."""
        return {**self.entry.data, **self.entry.options}

    @property
    def spoolman_url(self) -> str:
        """Configured Spoolman base URL."""
        override = self.printers_config.get("settings", {}).get("spoolmanUrl")
        if override and str(override).strip():
            return str(override).strip().rstrip("/")
        return str(self.cfg.get(CONF_SPOOLMAN_URL, DEFAULT_SPOOLMAN_URL)).rstrip("/")

    @property
    def mqtt_prefix(self) -> str:
        """Configured MQTT base topic."""
        return (
            str(self.cfg.get(CONF_MQTT_PREFIX, DEFAULT_MQTT_PREFIX)).strip().strip("/")
            or DEFAULT_MQTT_PREFIX
        )

    @property
    def settings(self) -> dict[str, Any]:
        """Effective dashboard + notification settings."""
        saved = self.printers_config.get("settings")
        return saved if isinstance(saved, dict) else {}

    async def async_start(self) -> None:
        """Load persisted data, discover slots, subscribe to MQTT and HA events."""
        stored = await self._store.async_load()
        if isinstance(stored, dict):
            self.ams_assignments = stored.get("ams_assignments") or {}
            self.ams_slot_history = stored.get("ams_slot_history") or {}
            self.slot_counters = stored.get("slot_counters") or {}
            self.active_prints = stored.get("active_prints") or {}
            self.print_log = stored.get("print_log") or {}
            self.dry_log = stored.get("dry_log") or {"logs": {}, "sessions": []}
            self.active_dry_sessions = stored.get("active_dry_sessions") or {}
            self.printers_config = stored.get("printers_config") or {"printers": [], "settings": {}}
            self.spool_climate = stored.get("spool_climate") or {}

        if not self.printers_config.get("settings", {}).get("spoolmanUrl"):
            self.printers_config.setdefault("settings", {})["spoolmanUrl"] = (
                str(self.cfg.get(CONF_SPOOLMAN_URL, DEFAULT_SPOOLMAN_URL)).rstrip("/")
            )

        self.discover_ams_slots()
        await self.async_refresh_spoolman()
        await self._async_setup_mqtt()

        self._unsubs.append(
            self.hass.bus.async_listen(EVENT_STATE_CHANGED, self._handle_state_changed)
        )
        self._unsubs.append(
            async_track_time_interval(
                self.hass, self._async_periodic_tick, timedelta(seconds=30)
            )
        )
        self._unsubs.append(
            async_track_time_interval(
                self.hass, self._async_spoolman_poll_tick, timedelta(seconds=60)
            )
        )
        await self.async_publish_ams_registry()

    async def async_stop(self) -> None:
        """Unsubscribe all listeners and cancel pending debounce tasks."""
        while self._unsubs:
            unsub = self._unsubs.pop()
            unsub()
        for task in list(self._hms_pending_tasks.values()):
            if not task.done():
                task.cancel()
        self._hms_pending_tasks.clear()
        await self.async_save()

    async def async_save(self) -> None:
        """Persist state to Home Assistant .storage."""
        async with self._save_Lock:
            await self._store.async_save(
                {
                    "ams_assignments": self.ams_assignments,
                    "ams_slot_history": self.ams_slot_history,
                    "slot_counters": self.slot_counters,
                    "active_prints": self.active_prints,
                    "print_log": self.print_log,
                    "dry_log": self.dry_log,
                    "active_dry_sessions": self.active_dry_sessions,
                    "printers_config": self.printers_config,
                    "spool_climate": self.spool_climate,
                }
            )

    def _record_ams_slot_history(self, key: str, sid: int, entry: dict[str, Any]) -> None:
        """Record a spool assignment in per-slot history (newest first, max 40)."""
        if sid <= 0:
            return
        hist = list(self.ams_slot_history.get(key) or [])
        if hist and int(hist[0].get("spool_id") or 0) == sid:
            hist[0] = entry
        else:
            hist.insert(0, entry)
        self.ams_slot_history[key] = hist[:40]

    @callback
    def _notify_update(self) -> None:
        """Broadcast entity update signal."""
        async_dispatcher_send(self.hass, SIGNAL_STATE_UPDATED)

    def discover_ams_slots(self) -> list[dict[str, Any]]:
        """Scan HA states and custom printer amsTrayEntities for Bambu Lab AMS tray entities."""
        new_slots: list[dict[str, Any]] = []
        printers = self.printers_config.get("printers") if isinstance(self.printers_config, dict) else []
        for p in printers or []:
            if not isinstance(p, dict) or p.get("enabled") is False:
                continue
            px = str(p.get("prefix") or "").strip()
            trays = p.get("amsTrayEntities")
            if not px or not isinstance(trays, dict):
                continue
            for tkey, tray_eid in trays.items():
                eid = str(tray_eid or "").strip()
                if not eid or "_" not in str(tkey):
                    continue
                ams_s, slot_s = str(tkey).split("_", 1)
                if not (ams_s.isdigit() and slot_s.isdigit()):
                    continue
                ams_num, slot_num = int(ams_s), int(slot_s)
                if ams_num <= 0 or slot_num <= 0:
                    continue
                key = f"{px}_ams_{ams_num}_slot_{slot_num}"
                if key in self.known_ams_slots:
                    self.known_ams_slots[key]["tray_entity"] = eid
                else:
                    info = {
                        "key": key,
                        "prefix": px,
                        "ams_num": ams_num,
                        "slot_num": slot_num,
                        "tray_entity": eid,
                    }
                    self.known_ams_slots[key] = info
                    new_slots.append(info)

        for state in self.hass.states.async_all("sensor"):
            match = AMS_TRAY_RE.match(state.entity_id)
            if not match:
                continue
            px, ams_s, slot_s = match.group(1), match.group(2), match.group(3)
            ams_num, slot_num = int(ams_s), int(slot_s)
            key = f"{px}_ams_{ams_num}_slot_{slot_num}"
            if key not in self.known_ams_slots:
                info = {
                    "key": key,
                    "prefix": px,
                    "ams_num": ams_num,
                    "slot_num": slot_num,
                    "tray_entity": state.entity_id,
                }
                self.known_ams_slots[key] = info
                new_slots.append(info)
        return new_slots

    def _pick_entity(self, domain: str, px: str, suffixes: list[str]) -> str | None:
        """Find first existing entity matching Dutch or English suffix."""
        for sfx in suffixes:
            eid = f"{domain}.{px}_{sfx}"
            if self.hass.states.get(eid) is not None:
                return eid
        return None

    def _printer_display_name(self, px: str, use_scale_name: bool = True) -> str:
        """Resolve configured display or short scale name for a printer prefix."""
        printers = self.printers_config.get("printers", [])
        if isinstance(printers, list):
            for item in printers:
                if isinstance(item, dict) and item.get("prefix") == px:
                    if use_scale_name and item.get("scaleName"):
                        return str(item["scaleName"])
                    if item.get("name"):
                        return str(item["name"])
        return px.split("_")[0].upper()

    async def _async_spoolman_poll_tick(self, _now: Any) -> None:
        """Periodic Spoolman refresh."""
        await self.async_refresh_spoolman()

    async def async_refresh_spoolman(self) -> None:
        """Poll Spoolman health and spools (including archived)."""
        base = self.spoolman_url
        session = async_get_clientsession(self.hass)
        was_online = self.spoolman_online
        try:
            async with asyncio.timeout(8):
                resp = await session.get(f"{base}/api/v1/spool?allow_archived=true")
                if resp.status == 200:
                    data = await resp.json()
                    self.spoolman_online = True
                    if isinstance(data, list):
                        by_id: dict[int, dict[str, Any]] = {}
                        archived: list[dict[str, Any]] = []
                        for raw in data:
                            if not isinstance(raw, dict) or "id" not in raw:
                                continue
                            sid = int(raw["id"])
                            fil = raw.get("filament") or {}
                            ven = fil.get("vendor") or {}
                            flat = {
                                "id": sid,
                                "archived": bool(raw.get("archived", False)),
                                "remaining_weight": raw.get("remaining_weight", 0) or 0,
                                "initial_weight": raw.get("initial_weight")
                                or fil.get("weight")
                                or 1000,
                                "spool_weight": raw.get("spool_weight")
                                or fil.get("spool_weight")
                                or 0,
                                "used_weight": raw.get("used_weight", 0) or 0,
                                "price": raw.get("price"),
                                "filament_price": fil.get("price"),
                                "filament_name": fil.get("name") or f"Spool #{sid}",
                                "filament_material": fil.get("material") or "",
                                "filament_color_hex": fil.get("color_hex") or "",
                                "filament_vendor_name": ven.get("name") or "",
                                "filament_density": fil.get("density"),
                                "filament_diameter": fil.get("diameter"),
                                "last_used": raw.get("last_used"),
                            }
                            by_id[sid] = flat
                            if flat["archived"]:
                                archived.append(flat)
                        self.spools_by_id = by_id
                        self.archived_spools = archived
                else:
                    h_resp = await session.get(f"{base}/api/v1/health")
                    self.spoolman_online = h_resp.status < 500
        except (TimeoutError, aiohttp.ClientError, ValueError):
            self.spoolman_online = False

        if self.spoolman_online != was_online or self.spools_by_id:
            self._notify_update()

    async def _async_setup_mqtt(self) -> None:
        """Subscribe to MQTT topics if MQTT integration is loaded."""
        if "mqtt" not in self.hass.config.components:
            return
        pfx = self.mqtt_prefix
        try:
            unsub = await mqtt.async_subscribe(
                self.hass, f"{pfx}/#", self._async_on_mqtt_message, qos=0
            )
            self._unsubs.append(unsub)
        except HomeAssistantError as err:
            _LOGGER.debug("MQTT not ready yet for BambuSpool: %s", err)

    async def _async_mqtt_publish(
        self, subtopic: str, payload: Any, retain: bool = False
    ) -> None:
        """Publish JSON or text payload under configured MQTT prefix."""
        if "mqtt" not in self.hass.config.components:
            return
        raw = payload if isinstance(payload, str) else json.dumps(payload)
        try:
            await mqtt.async_publish(
                self.hass,
                f"{self.mqtt_prefix}/{subtopic.lstrip('/')}",
                raw,
                qos=0,
                retain=retain,
            )
        except HomeAssistantError as err:
            _LOGGER.debug("Skipping MQTT publish (%s): %s", subtopic, err)

    @callback
    def _async_on_mqtt_message(self, msg: mqtt.ReceiveMessage) -> None:
        """Process incoming MQTT message under <prefix>/#."""
        topic = msg.topic
        payload_str = (
            msg.payload.decode("utf-8", errors="replace")
            if isinstance(msg.payload, (bytes, bytearray))
            else str(msg.payload)
        )
        now_short = datetime.now().strftime("%H:%M:%S")
        self.mqtt_feed = [
            {"topic": topic, "payload": payload_str[:1200], "ts": now_short},
            *[m for m in self.mqtt_feed if m.get("topic") != topic or m.get("payload") != payload_str[:1200]],
        ][:40]

        pfx = self.mqtt_prefix
        rel = topic[len(pfx) + 1 :] if topic.startswith(f"{pfx}/") else ""

        if rel == "scale/availability":
            self.scale_online = payload_str.strip().lower() in {"online", "1", "true"}
            self._notify_update()
            return

        parsed: Any = None
        try:
            parsed = json.loads(payload_str)
        except ValueError:
            parsed = None

        if rel == "scale/telemetry" and isinstance(parsed, dict):
            self.telemetry = parsed
            self.scale_online = True
            self._notify_update()
            return

        if rel == "ams/assign" and isinstance(parsed, dict):
            self.hass.async_create_task(self._async_handle_ams_assign(parsed))
            return

        if rel.startswith("ams/state/") and isinstance(parsed, dict):
            parts = rel.split("/")
            if len(parts) == 4 and parts[3].isdigit():
                printer_ams = parts[2]
                slot_num = int(parts[3])
                key = f"{printer_ams}_slot_{slot_num}"
                sid = int(parsed.get("spool_id") or 0)
                if sid <= 0:
                    self.ams_assignments.pop(key, None)
                else:
                    self.ams_assignments[key] = {
                        "spool_id": sid,
                        "weight_g": float(parsed.get("weight_g") or 0),
                        "filament": str(parsed.get("filament") or ""),
                        "color": str(parsed.get("color") or ""),
                    }
                self.hass.async_create_task(self.async_save())
                self._notify_update()
            return

        if rel == "printers/config" and isinstance(parsed, dict):
            self.printers_config = parsed
            self.hass.async_create_task(self._async_on_printers_config_updated())
            return

        if rel == "dry_log" and isinstance(parsed, dict):
            if "logs" in parsed and "sessions" in parsed:
                self.dry_log = parsed
                self.hass.async_create_task(self.async_save())
                self._notify_update()
            return

        if rel == "spool_log" and isinstance(parsed, dict):
            if "logs" in parsed and isinstance(parsed["logs"], dict):
                self.print_log = parsed["logs"]
                self.hass.async_create_task(self.async_save())
                self._notify_update()
            return

        self._notify_update()

    async def _async_on_printers_config_updated(self) -> None:
        """Persist updated printer/dashboard settings, discover custom AMS slots, and refresh registry."""
        new_slots = self.discover_ams_slots()
        if new_slots:
            async_dispatcher_send(self.hass, SIGNAL_NEW_AMS_SLOTS, new_slots)
        await self.async_save()
        await self.async_publish_ams_registry()
        self._notify_update()

    async def _async_handle_ams_assign(self, data: dict[str, Any]) -> None:
        """Assign a Spoolman spool ID to a specific printer AMS slot."""
        sid = int(data.get("spool_id") or 0)
        printer_ams = str(data.get("printer") or "").strip()
        slot_num = int(data.get("ams_slot") or 0)
        if not printer_ams or slot_num <= 0:
            return
        if "_ams_" not in printer_ams:
            printer_ams = f"{printer_ams}_ams_1"

        key = f"{printer_ams}_slot_{slot_num}"
        sp = self.spools_by_id.get(sid, {})
        ha_sp = self.hass.states.get(f"sensor.spoolman_spool_{sid}")
        ha_attrs = ha_sp.attributes if ha_sp else {}
        weight_g = float(
            data.get("remaining_weight_g")
            or sp.get("remaining_weight")
            or (ha_sp.state if ha_sp and ha_sp.state not in {"unknown", "unavailable"} else 0)
            or 0
        )
        fil_name = str(
            sp.get("filament_name")
            or ha_attrs.get("filament_name")
            or (f"Spool #{sid}" if sid > 0 else "Empty")
        )
        color_hex = str(
            sp.get("filament_color_hex") or ha_attrs.get("filament_color_hex") or ""
        )

        if sid > 0:
            # A physical spool can only be in one AMS slot at a time: clear any previous slot holding sid
            for other_key, other_val in list(self.ams_assignments.items()):
                if other_key != key and int((other_val or {}).get("spool_id") or 0) == sid:
                    self.ams_assignments.pop(other_key, None)
                    other_helper = f"input_number.ams_{other_key}_spool_id"
                    if self.hass.states.get(other_helper) is not None:
                        await self.hass.services.async_call(
                            "input_number",
                            "set_value",
                            {"entity_id": other_helper, "value": 0},
                            blocking=False,
                        )
                    if "_slot_" in other_key:
                        o_prn, o_slot = other_key.rsplit("_slot_", 1)
                        await self._async_mqtt_publish(
                            f"ams/state/{o_prn}/{o_slot}",
                            {"spool_id": 0, "weight_g": 0, "occupied": False, "filament": "Empty", "color": ""},
                            retain=True,
                        )
            self.ams_assignments[key] = {
                "spool_id": sid,
                "weight_g": round(weight_g, 1),
                "filament": fil_name,
                "color": color_hex,
            }
            self._record_ams_slot_history(
                key,
                sid,
                {
                    "spool_id": sid,
                    "ts": datetime.now().isoformat(),
                    "filament": fil_name,
                    "vendor": str(sp.get("filament_vendor_name") or ha_attrs.get("filament_vendor_name") or ""),
                    "material": str(sp.get("filament_material") or ha_attrs.get("filament_material") or ""),
                    "color": color_hex,
                    "weight_g": round(weight_g, 1),
                },
            )
        else:
            self.ams_assignments.pop(key, None)

        # Keep legacy input_number in sync if present
        legacy_helper = f"input_number.ams_{printer_ams}_slot_{slot_num}_spool_id"
        if self.hass.states.get(legacy_helper) is not None:
            await self.hass.services.async_call(
                "input_number",
                "set_value",
                {"entity_id": legacy_helper, "value": max(0, sid)},
                blocking=False,
            )

        await self._async_mqtt_publish(
            f"ams/state/{printer_ams}/{slot_num}",
            {
                "spool_id": max(0, sid),
                "weight_g": round(weight_g, 1) if sid > 0 else 0,
                "occupied": sid > 0,
                "filament": fil_name if sid > 0 else "Empty",
                "color": color_hex if sid > 0 else "",
            },
            retain=True,
        )
        await self.async_save()
        self._notify_update()

        if sid > 0:
            printer_cfg, _ams_unit, _serial = self._resolve_printer_for_ams(printer_ams)
            if printer_cfg and printer_cfg.get("devmode_enabled") and printer_cfg.get("devmode_auto_sync"):
                res = await self.async_sync_spool_to_ams(sid, printer_ams, slot_num)
                if not res.get("ok"):
                    _LOGGER.warning("Developer Mode auto-sync skipped/failed: %s", res.get("error"))

    def _resolve_printer_for_ams(self, printer_ams: str) -> tuple[dict[str, Any] | None, int, str]:
        """Resolve printer config dict, 1-based AMS unit, and printer serial from a printer_ams key."""
        raw = str(printer_ams or "").strip()
        ams_unit = 1
        base_px = raw
        if "_ams_" in raw:
            base_px, unit_str = raw.rsplit("_ams_", 1)
            if unit_str.isdigit():
                ams_unit = int(unit_str)

        printers = self.printers_config.get("printers") if isinstance(self.printers_config, dict) else []
        matched: dict[str, Any] | None = None
        for p in printers or []:
            if not isinstance(p, dict):
                continue
            px = str(p.get("prefix") or "").strip()
            ams_px_vals = [str(v or "").strip() for v in (p.get("amsPrefixes") or {}).values()]
            if px == base_px or base_px in ams_px_vals or raw in ams_px_vals:
                matched = p
                break

        serial = str((matched or {}).get("devmode_serial") or "").strip()
        if not serial:
            check_px = str((matched or {}).get("prefix") or base_px).lower()
            for entry in self.hass.config_entries.async_entries("bambu_lab"):
                cand = str(entry.data.get("serial") or entry.title or "").strip()
                if cand and cand.lower() in check_px:
                    serial = cand
                    break
        return matched, ams_unit, serial

    async def async_sync_spool_to_ams(
        self,
        spool_id: int,
        printer_ams: str,
        slot_num: int,
    ) -> dict[str, Any]:
        """Sync a Spoolman spool's filament metadata to a Developer Mode printer AMS slot."""
        printer_cfg, ams_unit, serial = self._resolve_printer_for_ams(printer_ams)
        if not printer_cfg:
            return {"ok": False, "error": f"Unknown printer for {printer_ams}"}
        sp = self.spools_by_id.get(spool_id, {})
        ha_sp = self.hass.states.get(f"sensor.spoolman_spool_{spool_id}")
        ha_attrs = ha_sp.attributes if ha_sp else {}

        material = str(sp.get("filament_material") or ha_attrs.get("filament_material") or "PLA")
        color_hex = str(sp.get("filament_color_hex") or ha_attrs.get("filament_color_hex") or "808080")
        extruder_temp = sp.get("filament_extruder_temp") or ha_attrs.get("filament_extruder_temp")
        nozzle_temp = int(extruder_temp) if extruder_temp not in (None, "", 0, "0") else None

        return await async_sync_spool_to_printer(
            self.hass,
            printer_cfg,
            serial=serial,
            ams_unit=ams_unit,
            slot_num=slot_num,
            material=material,
            color_hex=color_hex,
            nozzle_temp=nozzle_temp,
        )

    async def async_publish_ams_registry(self) -> None:
        """Publish active AMS printer registry to MQTT for ESP32 scale compatibility."""
        printers_out: list[dict[str, Any]] = []
        saved_list = self.printers_config.get("printers", [])
        saved_map = {
            p["prefix"]: p
            for p in saved_list
            if isinstance(p, dict) and p.get("prefix")
        }

        seen_px: set[str] = set()
        for state in self.hass.states.async_all("sensor"):
            m = PRINTER_STATUS_RE.match(state.entity_id)
            if not m:
                continue
            px = m.group(1)
            if px in seen_px:
                continue
            seen_px.add(px)
            cfg = saved_map.get(px, {})
            if cfg.get("enabled") is False:
                continue
            ams_type = cfg.get("amsType", "ams")
            if ams_type == "none":
                continue
            slot_count = 1 if ams_type == "ams_ht" else 4
            raw_units = cfg.get("amsUnits")
            units = raw_units if isinstance(raw_units, list) else [1]
            scale_name = cfg.get("scaleName") or px.split("_")[0].upper()
            for u in units:
                u_num = int(u)
                printers_out.append(
                    {
                        "id": f"{px}_ams_{u_num}",
                        "name": f"{scale_name} AMS {u_num}"
                        if len(units) > 1
                        else scale_name,
                        "slots": slot_count,
                    }
                )

        if printers_out:
            await self._async_mqtt_publish(
                "ams/registry", {"printers": printers_out}, retain=True
            )

    def get_slot_spool_id(self, px: str, ams_num: int, slot_num: int) -> int:
        """Resolve assigned Spoolman spool ID for an AMS slot."""
        key = f"{px}_ams_{ams_num}_slot_{slot_num}"
        assigned = self.ams_assignments.get(key)
        if assigned and int(assigned.get("spool_id") or 0) > 0:
            return int(assigned["spool_id"])
        helper = self.hass.states.get(f"input_number.ams_{key}_spool_id")
        if helper and helper.state not in {"unknown", "unavailable"}:
            try:
                return int(float(helper.state))
            except ValueError:
                pass
        return 0

    async def _async_periodic_tick(self, _now: Any) -> None:
        """Every 30s: check new AMS slots, sample active trays & drying sessions."""
        new_slots = self.discover_ams_slots()
        if new_slots:
            async_dispatcher_send(self.hass, SIGNAL_NEW_AMS_SLOTS, new_slots)

        dirty = False
        # 1. Track active AMS trays on running printers
        for state in self.hass.states.async_all("sensor"):
            m = PRINTER_STATUS_RE.match(state.entity_id)
            if not m or state.state != "running":
                continue
            px = m.group(1)
            if px not in self.active_prints:
                job_eid = self._pick_entity("sensor", px, ["taaknaam", "task_name"])
                job_val = (
                    self.hass.states.get(job_eid).state
                    if job_eid and self.hass.states.get(job_eid)
                    else ""
                )
                self.active_prints[px] = {
                    "start_ts": _now_iso(),
                    "job": job_val,
                    "cover_url": "",
                }
                dirty = True

            if not self.active_prints[px].get("cover_url"):
                cover_url = await self._async_capture_cover_snapshot(px)
                if cover_url:
                    self.active_prints[px]["cover_url"] = cover_url
                    dirty = True

            for key, info in self.known_ams_slots.items():
                if info["prefix"] != px:
                    continue
                tray_st = self.hass.states.get(info["tray_entity"])
                if tray_st and (
                    tray_st.attributes.get("active") is True
                    or tray_st.attributes.get("in_extruder") is True
                ):
                    self.slot_counters[key] = self.slot_counters.get(key, 0) + 1
                    dirty = True

        # 2. Sample active drying sessions every >=110s
        now_mono = asyncio.get_running_loop().time()
        for state in self.hass.states.async_all("binary_sensor"):
            dm = AMS_DRY_RE.match(state.entity_id)
            if not dm or state.state != "on":
                continue
            px, ams_s = dm.group(1), dm.group(2)
            ams_num = int(ams_s)
            dkey = f"{px}_ams_{ams_num}"
            if dkey not in self.active_dry_sessions:
                self._start_drying_session(px, ams_num)
                dirty = True
            if now_mono - self._last_dry_sample_ts.get(dkey, 0.0) >= 110.0:
                self._last_dry_sample_ts[dkey] = now_mono
                self._append_drying_sample(px, ams_num)
                self._sync_active_drying_into_log()
                dirty = True

        if dirty:
            await self.async_save()
            self._notify_update()

    async def _async_capture_cover_snapshot(self, px: str) -> str:
        """Download current Bambu cover image into /config/www/bambuspool_covers/."""
        cover_eid = self._pick_entity("image", px, ["cover_afbeelding", "cover_image"])
        if not cover_eid:
            return ""
        st = self.hass.states.get(cover_eid)
        pic = st.attributes.get("entity_picture") if st else None
        if not pic:
            return ""
        try:
            base = get_url(self.hass, prefer_external=False)
        except Exception:  # noqa: BLE001
            base = "http://127.0.0.1:8123"
        full_url = pic if str(pic).startswith("http") else f"{base.rstrip('/')}{pic}"
        session = async_get_clientsession(self.hass)
        try:
            async with asyncio.timeout(8):
                resp = await session.get(full_url)
                if resp.status != 200:
                    return ""
                img_bytes = await resp.read()
                if len(img_bytes) < 120:
                    return ""
        except (TimeoutError, aiohttp.ClientError):
            return ""

        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        short = px.split("_")[0].lower()
        rel_name = f"{stamp}_{short}.png"
        out_path = Path(self.hass.config.path("www", "bambuspool_covers", rel_name))
        await self.hass.async_add_executor_job(_write_cover_file, out_path, img_bytes)
        return f"/local/bambuspool_covers/{rel_name}"

    @callback
    def _handle_state_changed(self, event: Event) -> None:
        """React to printer status, AMS drying, and HMS error transitions."""
        eid: str = event.data.get("entity_id", "")
        old_state = event.data.get("old_state")
        new_state = event.data.get("new_state")
        if new_state is None:
            return
        old_val = old_state.state if old_state else ""
        new_val = new_state.state
        if old_val == new_val:
            return

        pm = PRINTER_STATUS_RE.match(eid)
        if pm:
            px = pm.group(1)
            self.hass.async_create_task(
                self._async_on_printer_status_change(px, old_val, new_val)
            )
            return

        dm = AMS_DRY_RE.match(eid)
        if dm:
            px, ams_num = dm.group(1), int(dm.group(2))
            self.hass.async_create_task(
                self._async_on_drying_change(px, ams_num, old_val, new_val)
            )
            return

        hm = HMS_ERR_RE.match(eid)
        if hm:
            px = hm.group(1)
            if new_val == "on" and old_val != "on":
                if self.settings.get("notifyHmsError", True) and eid not in self._hms_pending_tasks:
                    self._hms_pending_tasks[eid] = self.hass.async_create_task(
                        self._async_debounced_hms_notify(eid, px)
                    )
            elif new_val != "on":
                task = self._hms_pending_tasks.pop(eid, None)
                if task and not task.done():
                    task.cancel()

    async def _async_debounced_hms_notify(self, eid: str, px: str) -> None:
        """Wait 10s before notifying so brief HMS sensor blips do not spam."""
        try:
            await asyncio.sleep(10)
        except asyncio.CancelledError:
            return
        finally:
            self._hms_pending_tasks.pop(eid, None)

        st = self.hass.states.get(eid)
        if not st or st.state != "on":
            return
        now = time.time()
        if now - self._hms_last_notified.get(eid, 0.0) < 300:
            return
        self._hms_last_notified[eid] = now
        p_name = self._printer_display_name(px, use_scale_name=False)
        await self._async_send_notification(
            self._n("hms_title", printer=p_name),
            self._n("hms_msg", printer=p_name),
        )

    async def _async_on_printer_status_change(
        self, px: str, old_val: str, new_val: str
    ) -> None:
        """Handle print start, finish, and failure."""
        # Skip duplicate logging if personal YAML automation is active on the same HA instance
        yaml_auto = self.hass.states.get(
            "automation.spoolmanscale_deduct_print_weight_from_spoolman_on_finish"
        )
        if yaml_auto and yaml_auto.state == "on":
            return

        if new_val in {"prepare", "running"} and old_val not in PRINTING_STATES:
            for key, info in self.known_ams_slots.items():
                if info["prefix"] == px:
                    self.slot_counters[key] = 0
            job_eid = self._pick_entity("sensor", px, ["taaknaam", "task_name"])
            job_name = (
                self.hass.states.get(job_eid).state
                if job_eid and self.hass.states.get(job_eid)
                else ""
            )
            cover_url = await self._async_capture_cover_snapshot(px)
            self.active_prints[px] = {
                "start_ts": _now_iso(),
                "job": job_name,
                "cover_url": cover_url,
            }
            await self._async_check_insufficient_filament(px)
            await self.async_save()
            return

        if new_val in {"finish", "failed"} and old_val in PRINTING_STATES:
            await self._async_finalize_print(px, failed=(new_val == "failed"))

    async def _async_check_insufficient_filament(self, px: str) -> None:
        """Warn if total print weight exceeds active spool's remaining weight."""
        if not self.settings.get("notifyInsufficient", True):
            return
        w_eid = self._pick_entity("sensor", px, ["gewicht_van_print", "print_weight"])
        needed_g = float(
            self.hass.states.get(w_eid).state
            if w_eid
            and self.hass.states.get(w_eid)
            and self.hass.states.get(w_eid).state not in {"unknown", "unavailable"}
            else 0
        )
        if needed_g <= 0:
            return
        for info in self.known_ams_slots.values():
            if info["prefix"] != px:
                continue
            tray = self.hass.states.get(info["tray_entity"])
            if not tray or not (
                tray.attributes.get("active") or tray.attributes.get("in_extruder")
            ):
                continue
            sid = self.get_slot_spool_id(px, info["ams_num"], info["slot_num"])
            if sid <= 0:
                continue
            rem_g = float(self.spools_by_id.get(sid, {}).get("remaining_weight") or 0)
            if 0 < rem_g < needed_g:
                p_name = self._printer_display_name(px, use_scale_name=False)
                await self._async_send_notification(
                    self._n("insuff_title", printer=p_name),
                    self._n("insuff_msg", needed=f"{needed_g:.1f}", sid=sid, rem=f"{rem_g:.1f}"),
                )

    async def _async_finalize_print(self, px: str, failed: bool) -> None:
        """Deduct filament weight, store history entry, and dispatch alerts."""
        active_info = self.active_prints.pop(px, {})
        cover_url = active_info.get("cover_url") or await self._async_capture_cover_snapshot(px)

        job_eid = self._pick_entity("sensor", px, ["taaknaam", "task_name"])
        job_name = (
            (self.hass.states.get(job_eid).state if job_eid and self.hass.states.get(job_eid) else "")
            or active_info.get("job")
            or "Print"
        )
        w_eid = self._pick_entity("sensor", px, ["gewicht_van_print", "print_weight"])
        prog_eid = self._pick_entity("sensor", px, ["printvoortgang", "print_progress"])
        tl_eid = self._pick_entity("sensor", px, ["hoeveelheid_lagen", "total_layers"])

        try:
            raw_weight = float(self.hass.states.get(w_eid).state) if w_eid and self.hass.states.get(w_eid) else 0.0
        except (TypeError, ValueError):
            raw_weight = 0.0
        try:
            prog_pct = float(self.hass.states.get(prog_eid).state) if prog_eid and self.hass.states.get(prog_eid) else 100.0
        except (TypeError, ValueError):
            prog_pct = 100.0
        try:
            layers = int(float(self.hass.states.get(tl_eid).state)) if tl_eid and self.hass.states.get(tl_eid) else 0
        except (TypeError, ValueError):
            layers = 0

        deduct_fail = bool(
            self.settings.get(
                "deductOnFail",
                self.cfg.get(CONF_DEDUCT_ON_FAIL, DEFAULT_DEDUCT_ON_FAIL),
            )
        )
        effective_weight = (
            raw_weight * max(0.0, min(100.0, prog_pct)) / 100.0
            if failed and deduct_fail
            else (0.0 if failed else raw_weight)
        )

        start_iso = active_info.get("start_ts")
        duration_min = 0
        if start_iso:
            try:
                dt_start = datetime.fromisoformat(start_iso)
                if dt_start.tzinfo is None:
                    dt_start = dt_start.replace(tzinfo=timezone.utc)
                duration_min = max(
                    1,
                    int((datetime.now(timezone.utc) - dt_start).total_seconds() // 60),
                )
            except (ValueError, TypeError):
                duration_min = 0

        # Collect tick counts across this printer's slots
        slot_ticks: list[tuple[dict[str, Any], int, int]] = []
        for key, info in self.known_ams_slots.items():
            if info["prefix"] != px:
                continue
            ticks = int(self.slot_counters.get(key, 0))
            sid = self.get_slot_spool_id(px, info["ams_num"], info["slot_num"])
            if ticks > 0 and sid > 0:
                slot_ticks.append((info, sid, ticks))
            self.slot_counters[key] = 0

        # Fallback if print finished so quickly no 30s tick fired: check active tray or first loaded slot
        if not slot_ticks:
            for info in self.known_ams_slots.values():
                if info["prefix"] != px:
                    continue
                sid = self.get_slot_spool_id(px, info["ams_num"], info["slot_num"])
                if sid > 0:
                    slot_ticks.append((info, sid, 1))
                    break

        total_ticks = sum(t for _, _, t in slot_ticks) or 1
        now_ts = _now_iso()
        printer_short = self._printer_display_name(px, use_scale_name=True)
        raw_low = self.settings.get("lowStockG")
        low_threshold = float(
            raw_low
            if raw_low is not None
            else self.cfg.get(CONF_LOW_STOCK_G, DEFAULT_LOW_STOCK_G)
        )

        for info, sid, ticks in slot_ticks:
            share_g = round(effective_weight * (ticks / total_ticks), 2)
            if share_g > 0:
                await self._async_deduct_spool_weight(sid, share_g)

            entry_obj = {
                "ts": now_ts,
                "printer": printer_short,
                "slot": info["slot_num"],
                "job": job_name,
                "used_g": share_g,
                "total_weight_g": round(effective_weight, 2),
                "duration_min": duration_min,
                "layers": layers,
                "image": cover_url,
                "failed": failed,
                "fail_pct": round(prog_pct) if failed else None,
                "deducted": share_g > 0,
            }
            sid_key = str(sid)
            prev_list = list(self.print_log.get(sid_key, []))
            self.print_log[sid_key] = [entry_obj, *prev_list][:100]

        await self.async_refresh_spoolman()

        # Check low stock
        if self.settings.get("notifyLowStock", True) and low_threshold > 0:
            for _, sid, _ in slot_ticks:
                rem = float(self.spools_by_id.get(sid, {}).get("remaining_weight") or 0)
                if 0 <= rem <= low_threshold:
                    name = self.spools_by_id.get(sid, {}).get("filament_name", f"#{sid}")
                    await self._async_send_notification(
                        self._n("low_title", sid=sid),
                        self._n("low_msg", name=name, sid=sid, rem=f"{rem:.0f}", thresh=f"{low_threshold:.0f}"),
                    )

        if self.settings.get("notifyPrintDone", False):
            p_full = self._printer_display_name(px, use_scale_name=False)
            status_lbl = (
                self._n("status_failed", pct=f"{prog_pct:.0f}")
                if failed
                else self._n("status_done")
            )
            await self._async_send_notification(
                self._n("print_title", status=status_lbl),
                f"{p_full}: '{job_name}' ({effective_weight:.1f} g).",
            )

        await self._async_mqtt_publish(
            "spool_log", {"logs": self.print_log}, retain=True
        )
        await self.async_save()
        self._notify_update()

    async def async_set_spool_archived(self, spool_id: int, archived: bool) -> None:
        """Archive or unarchive a spool in Spoolman (without deleting it)."""
        if self.hass.services.has_service("spoolman", "patch_spool"):
            try:
                await self.hass.services.async_call(
                    "spoolman",
                    "patch_spool",
                    {"id": spool_id, "archived": archived},
                    blocking=True,
                )
                await self.async_refresh_spoolman()
                return
            except HomeAssistantError:
                pass
        session = async_get_clientsession(self.hass)
        try:
            async with asyncio.timeout(8):
                await session.patch(
                    f"{self.spoolman_url}/api/v1/spool/{spool_id}",
                    json={"archived": archived},
                )
        except (TimeoutError, aiohttp.ClientError) as err:
            _LOGGER.warning("Failed to patch archive state for spool #%s: %s", spool_id, err)
        await self.async_refresh_spoolman()

    async def _async_spoolman_req(
        self, method: str, path: str, json_body: dict[str, Any] | None = None
    ) -> Any:
        """Execute a Spoolman REST API request and return parsed JSON."""
        session = async_get_clientsession(self.hass)
        url = f"{self.spoolman_url}{path}"
        async with asyncio.timeout(12):
            async with session.request(method, url, json=json_body) as resp:
                if resp.status >= 400:
                    err_text = await resp.text()
                    raise HomeAssistantError(f"Spoolman {method} {path} failed ({resp.status}): {err_text[:250]}")
                return await resp.json()

    async def async_get_spoolman_catalog(self) -> dict[str, Any]:
        """Fetch vendors, filaments and optional external filament DB from Spoolman."""
        vendors: list[dict[str, Any]] = []
        filaments: list[dict[str, Any]] = []
        external: list[dict[str, Any]] = []
        try:
            v_res = await self._async_spoolman_req("GET", "/api/v1/vendor")
            if isinstance(v_res, list):
                vendors = v_res
        except (HomeAssistantError, TimeoutError, aiohttp.ClientError) as err:
            _LOGGER.warning("Failed to fetch Spoolman vendors: %s", err)
        try:
            f_res = await self._async_spoolman_req("GET", "/api/v1/filament")
            if isinstance(f_res, list):
                filaments = f_res
        except (HomeAssistantError, TimeoutError, aiohttp.ClientError) as err:
            _LOGGER.warning("Failed to fetch Spoolman filaments: %s", err)
        try:
            ext_res = await self._async_spoolman_req("GET", "/api/v1/external/filament")
            if isinstance(ext_res, list):
                external = ext_res
        except (HomeAssistantError, TimeoutError, aiohttp.ClientError):
            external = []
        return {"vendors": vendors, "filaments": filaments, "external_filaments": external}

    async def async_create_spool_in_spoolman(self, payload: dict[str, Any]) -> dict[str, Any]:
        """Create vendor (if needed), filament (if needed), and 1..N spools in Spoolman."""
        filament_id = payload.get("filament_id")
        vendor_id = payload.get("vendor_id")

        if not filament_id:
            fil_data = dict(payload.get("filament") or {})
            vendor_name = str(payload.get("vendor_name") or fil_data.pop("vendor_name", "") or "").strip()
            if not vendor_id and vendor_name:
                try:
                    existing_vendors = await self._async_spoolman_req("GET", "/api/v1/vendor")
                    if isinstance(existing_vendors, list):
                        for v in existing_vendors:
                            if str(v.get("name") or "").strip().lower() == vendor_name.lower():
                                vendor_id = int(v["id"])
                                break
                except (HomeAssistantError, TimeoutError, aiohttp.ClientError):
                    pass
                if not vendor_id:
                    created_v = await self._async_spoolman_req("POST", "/api/v1/vendor", {"name": vendor_name})
                    vendor_id = int(created_v["id"])

            if vendor_id:
                fil_data["vendor_id"] = int(vendor_id)
            if fil_data.get("color_hex"):
                fil_data["color_hex"] = str(fil_data["color_hex"]).strip().lstrip("#")[:6].upper()
            clean_fil = {k: v for k, v in fil_data.items() if v not in (None, "")}
            if "name" not in clean_fil:
                clean_fil["name"] = str(clean_fil.get("material") or "Filament")
            if "density" not in clean_fil:
                clean_fil["density"] = 1.24
            if "diameter" not in clean_fil:
                clean_fil["diameter"] = 1.75
            created_fil = await self._async_spoolman_req("POST", "/api/v1/filament", clean_fil)
            filament_id = int(created_fil["id"])
        else:
            filament_id = int(filament_id)

        count = max(1, min(10, int(payload.get("count") or 1)))
        spool_base = dict(payload.get("spool") or {})
        spool_base["filament_id"] = filament_id
        clean_spool = {k: v for k, v in spool_base.items() if v not in (None, "")}

        created_ids: list[int] = []
        for _ in range(count):
            created_sp = await self._async_spoolman_req("POST", "/api/v1/spool", clean_spool)
            if isinstance(created_sp, dict) and created_sp.get("id"):
                created_ids.append(int(created_sp["id"]))

        await self.async_refresh_spoolman()

        assign_printer = str(payload.get("assign_printer") or "").strip()
        assign_slot = int(payload.get("assign_slot") or 0)
        if created_ids and assign_printer and assign_slot > 0:
            await self._async_handle_ams_assign(
                {
                    "printer": assign_printer,
                    "ams_slot": assign_slot,
                    "spool_id": created_ids[0],
                }
            )

        return {
            "created_spool_ids": created_ids,
            "filament_id": filament_id,
            "vendor_id": vendor_id,
        }

    async def async_handle_frontend_sync(
        self, subtopic: str, payload: dict[str, Any], retain: bool = False
    ) -> None:
        """Persist frontend state changes directly in HA storage and best-effort publish to MQTT."""
        rel = subtopic.strip().lstrip("/")
        if rel == "printers/config":
            self.printers_config = payload
            await self._async_on_printers_config_updated()
            await self._async_mqtt_publish("printers/config", payload, retain=True)
            return
        if rel == "spool/climate":
            raw_ids = payload.get("spool_ids")
            if not isinstance(raw_ids, list):
                raw_ids = [payload.get("spool_id")] if payload.get("spool_id") else []
            temp_eid = str(payload.get("temp_entity") or "").strip()
            hum_eid = str(payload.get("humidity_entity") or "").strip()
            for raw_id in raw_ids:
                try:
                    sid_str = str(int(raw_id))
                except (TypeError, ValueError):
                    continue
                if int(sid_str) <= 0:
                    continue
                if not temp_eid and not hum_eid:
                    self.spool_climate.pop(sid_str, None)
                else:
                    self.spool_climate[sid_str] = {
                        "temp_entity": temp_eid,
                        "humidity_entity": hum_eid,
                    }
            await self.async_save()
            self._notify_update()
            return
        if rel == "ams/assign":
            await self._async_handle_ams_assign(payload)
            return
        if rel.startswith("ams/state/"):
            parts = rel.split("/")
            if len(parts) == 4 and parts[3].isdigit():
                key = f"{parts[2]}_slot_{int(parts[3])}"
                sid = int(payload.get("spool_id") or 0)
                if sid <= 0:
                    self.ams_assignments.pop(key, None)
                else:
                    self.ams_assignments[key] = {
                        "spool_id": sid,
                        "weight_g": float(payload.get("weight_g") or 0),
                        "filament": str(payload.get("filament") or ""),
                        "color": str(payload.get("color") or ""),
                    }
                await self.async_save()
                self._notify_update()
            await self._async_mqtt_publish(rel, payload, retain=retain)
            return
        if rel == "dry_log":
            if "logs" in payload and "sessions" in payload:
                self.dry_log = payload
                await self.async_save()
                self._notify_update()
            await self._async_mqtt_publish("dry_log", payload, retain=True)
            return
        if rel == "spool_log":
            if isinstance(payload.get("logs"), dict):
                self.print_log = payload["logs"]
                await self.async_save()
                self._notify_update()
            await self._async_mqtt_publish("spool_log", payload, retain=True)
            return
        await self._async_mqtt_publish(rel, payload, retain=retain)

    async def _async_deduct_spool_weight(self, spool_id: int, used_g: float) -> None:
        """Deduct filament weight via Spoolman HA service or direct Spoolman HTTP API."""
        if used_g <= 0:
            return
        if self.hass.services.has_service("spoolman", "use_spool_filament"):
            try:
                await self.hass.services.async_call(
                    "spoolman",
                    "use_spool_filament",
                    {"id": spool_id, "use_weight": round(used_g, 2)},
                    blocking=True,
                )
                return
            except HomeAssistantError:
                pass

        session = async_get_clientsession(self.hass)
        try:
            async with asyncio.timeout(8):
                resp = await session.put(
                    f"{self.spoolman_url}/api/v1/spool/{spool_id}/use",
                    json={"use_weight": round(used_g, 2)},
                )
                if resp.status >= 400:
                    _LOGGER.warning(
                        "Spoolman weight deduction HTTP %s for spool #%s",
                        resp.status,
                        spool_id,
                    )
        except (TimeoutError, aiohttp.ClientError) as err:
            _LOGGER.warning("Failed to deduct %.2fg from Spoolman #%s: %s", used_g, spool_id, err)

    def _start_drying_session(self, px: str, ams_num: int) -> None:
        """Start tracking an active AMS drying session."""
        dkey = f"{px}_ams_{ams_num}"
        t_tgt_eid = self._pick_entity(
            "sensor",
            px,
            [f"ams_{ams_num}_droogtemperatuur", f"ams_{ams_num}_drying_temperature"],
        )
        dur_eid = self._pick_entity(
            "sensor",
            px,
            [f"ams_{ams_num}_droogduur", f"ams_{ams_num}_drying_time"],
        )
        temp_eid = self._pick_entity(
            "sensor",
            px,
            [f"ams_{ams_num}_temperatuur", f"ams_{ams_num}_temperature"],
        )
        hum_eid = self._pick_entity(
            "sensor",
            px,
            [f"ams_{ams_num}_vochtigheid", f"ams_{ams_num}_humidity"],
        )
        try:
            tgt_c = round(float(self.hass.states.get(t_tgt_eid).state)) if t_tgt_eid and self.hass.states.get(t_tgt_eid) else None
        except (TypeError, ValueError):
            tgt_c = None
        dur_val = (
            self.hass.states.get(dur_eid).state
            if dur_eid and self.hass.states.get(dur_eid)
            else None
        )
        spools = [
            sid
            for slot in (1, 2, 3, 4)
            if (sid := self.get_slot_spool_id(px, ams_num, slot)) > 0
        ]
        now_iso = _now_iso()
        short = self._printer_display_name(px, use_scale_name=True)
        src = f"{short} AMS {ams_num}" if ams_num > 1 else f"{short} AMS"
        self.active_dry_sessions[dkey] = {
            "id": f"dry_{dkey}_{int(datetime.now(timezone.utc).timestamp())}",
            "status": "active",
            "ts": now_iso,
            "start_ts": now_iso,
            "end_ts": None,
            "source": src,
            "printer_prefix": px,
            "temp_entity": temp_eid or "",
            "hum_entity": hum_eid or "",
            "temp_c": tgt_c,
            "duration": str(dur_val) if dur_val and dur_val not in {"unknown", "unavailable"} else None,
            "spools": spools,
            "samples": [],
        }
        self._append_drying_sample(px, ams_num)
        self._sync_active_drying_into_log()

    def _append_drying_sample(self, px: str, ams_num: int) -> None:
        """Record a temperature & humidity point for an active AMS drying session."""
        dkey = f"{px}_ams_{ams_num}"
        sess = self.active_dry_sessions.get(dkey)
        if not sess:
            return
        temp_eid = sess.get("temp_entity")
        hum_eid = sess.get("hum_entity")
        t_val: float | None = None
        h_val: float | None = None
        if temp_eid and self.hass.states.get(temp_eid):
            try:
                t_val = round(float(self.hass.states.get(temp_eid).state), 1)
            except (TypeError, ValueError):
                t_val = None
        if hum_eid and self.hass.states.get(hum_eid):
            try:
                h_val = round(float(self.hass.states.get(hum_eid).state), 1)
            except (TypeError, ValueError):
                h_val = None
        if t_val is not None or h_val is not None:
            samples = list(sess.get("samples", []))
            samples.append({"ts": _now_iso(), "t": t_val, "h": h_val})
            if len(samples) > 360:
                step = max(1, len(samples) // 180)
                samples = [
                    s for idx, s in enumerate(samples) if idx % step == 0 or idx == len(samples) - 1
                ]
            sess["samples"] = samples

    def _sync_active_drying_into_log(self) -> None:
        """Ensure active sessions appear at the top of dry_log['sessions']."""
        active_ids = {s["id"] for s in self.active_dry_sessions.values()}
        completed = [
            s
            for s in self.dry_log.get("sessions", [])
            if isinstance(s, dict) and s.get("id") not in active_ids and s.get("status") != "active"
        ]
        self.dry_log["sessions"] = [*self.active_dry_sessions.values(), *completed][:60]

    async def _async_on_drying_change(
        self, px: str, ams_num: int, old_val: str, new_val: str
    ) -> None:
        """Handle AMS drying start/finish."""
        yaml_dry = self.hass.states.get(
            "automation.spoolmanscale_auto_log_ams_drying_on_finish"
        )
        if yaml_dry and yaml_dry.state == "on":
            return

        dkey = f"{px}_ams_{ams_num}"
        if new_val == "on":
            self._start_drying_session(px, ams_num)
            await self._async_mqtt_publish("dry_log", self.dry_log, retain=True)
            await self.async_save()
            self._notify_update()
        elif old_val == "on" and new_val == "off":
            self._append_drying_sample(px, ams_num)
            sess = self.active_dry_sessions.pop(dkey, None)
            end_iso = _now_iso()
            if sess:
                sess["status"] = "finished"
                sess["end_ts"] = end_iso
                logs = dict(self.dry_log.get("logs", {}))
                for sid in sess.get("spools", []):
                    logs[str(sid)] = end_iso
                self.dry_log["logs"] = logs
                others = [
                    s
                    for s in self.dry_log.get("sessions", [])
                    if isinstance(s, dict) and s.get("id") != sess["id"]
                ]
                self.dry_log["sessions"] = [sess, *others][:60]
                if self.settings.get("notifyDryDone", False):
                    await self._async_send_notification(
                        self._n("dry_title"),
                        self._n("dry_msg", source=sess.get("source", "AMS")),
                    )
                await self._async_mqtt_publish("dry_log", self.dry_log, retain=True)
                await self.async_save()
                self._notify_update()

    async def _async_send_notification(self, title: str, message: str) -> None:
        """Send notification to configured Home Assistant notify services."""
        raw_svcs = str(self.settings.get("notifyServices") or "").strip()
        targets = [s.strip() for s in raw_svcs.split(",") if s.strip()]
        if not targets:
            await self.hass.services.async_call(
                "persistent_notification",
                "create",
                {"title": title, "message": message},
                blocking=False,
            )
            return
        for full_svc in targets:
            if "." not in full_svc:
                continue
            domain, service = full_svc.split(".", 1)
            if self.hass.services.has_service(domain, service):
                await self.hass.services.async_call(
                    domain,
                    service,
                    {"title": title, "message": message},
                    blocking=False,
                )
