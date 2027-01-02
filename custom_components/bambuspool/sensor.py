"""Sensor platform for BambuSpool."""
from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory, UnitOfMass
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, SIGNAL_NEW_AMS_SLOTS, SIGNAL_STATE_UPDATED, VERSION
from .manager import BambuSpoolManager


def _device_info(entry: ConfigEntry) -> DeviceInfo:
    """Shared BambuSpool hub device info."""
    return DeviceInfo(
        identifiers={(DOMAIN, entry.entry_id)},
        name="BambuSpool",
        manufacturer="BambuSpool",
        model="Filament & AMS Hub",
        sw_version=VERSION,
    )


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up BambuSpool sensors."""
    manager: BambuSpoolManager = hass.data[DOMAIN][entry.entry_id]

    entities: list[SensorEntity] = [
        BambuSpoolIntegrationConfigSensor(manager, entry),
        BambuSpoolArchivedSpoolsSensor(manager, entry),
        BambuSpoolPrintLogSensor(manager, entry),
        BambuSpoolDryLogSensor(manager, entry),
        BambuSpoolPrintersConfigSensor(manager, entry),
        BambuSpoolMqttFeedSensor(manager, entry),
        BambuSpoolTelemetrySensor(manager, entry),
    ]

    entities.extend(
        BambuSpoolAmsSlotSensor(manager, entry, slot_info)
        for slot_info in manager.known_ams_slots.values()
    )

    async_add_entities(entities)

    @callback
    def _async_add_new_slots(new_slots: list[dict[str, Any]]) -> None:
        async_add_entities(
            [BambuSpoolAmsSlotSensor(manager, entry, s) for s in new_slots]
        )

    entry.async_on_unload(
        async_dispatcher_connect(hass, SIGNAL_NEW_AMS_SLOTS, _async_add_new_slots)
    )


class _BambuSpoolBaseSensor(SensorEntity):
    """Base sensor subscribed to BambuSpool manager updates."""

    _attr_should_poll = False

    def __init__(
        self,
        manager: BambuSpoolManager,
        entry: ConfigEntry,
        slug: str,
        name: str,
    ) -> None:
        self._manager = manager
        self._attr_unique_id = f"{entry.entry_id}_{slug}"
        self._attr_name = name
        self.entity_id = f"sensor.bambuspool_{slug}"
        self._attr_device_info = _device_info(entry)

    async def async_added_to_hass(self) -> None:
        """Subscribe to dispatcher updates."""
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_STATE_UPDATED, self.async_write_ha_state
            )
        )


class BambuSpoolIntegrationConfigSensor(_BambuSpoolBaseSensor):
    """Diagnostic sensor exposing integration configuration to frontend cards."""

    _attr_icon = "mdi:cog-outline"
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(
            manager, entry, "integration_config", "BambuSpool Integration Config"
        )

    @property
    def native_value(self) -> str:
        return VERSION

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "spoolman_url": self._manager.spoolman_url,
            "mqtt_prefix": self._manager.mqtt_prefix,
            "version": VERSION,
        }


class BambuSpoolArchivedSpoolsSensor(_BambuSpoolBaseSensor):
    """Sensor exposing archived spools fetched from Spoolman."""

    _attr_icon = "mdi:archive-outline"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(
            manager, entry, "archived_spools", "BambuSpool Archived Spools"
        )

    @property
    def native_value(self) -> int:
        return len(self._manager.archived_spools)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "spools": self._manager.archived_spools,
            "all_spools": list(self._manager.spools_by_id.values()),
        }


class BambuSpoolPrintLogSensor(_BambuSpoolBaseSensor):
    """Sensor exposing persistent print history."""

    _attr_icon = "mdi:history"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(manager, entry, "print_log", "BambuSpool Print Log")

    @property
    def native_value(self) -> int:
        seen: set[str] = set()
        for items in self._manager.print_log.values():
            for it in items:
                seen.add(f"{it.get('ts')}_{it.get('printer')}_{it.get('job')}")
        return len(seen)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"logs": self._manager.print_log}


class BambuSpoolDryLogSensor(_BambuSpoolBaseSensor):
    """Sensor exposing AMS drying sessions and time-series samples."""

    _attr_icon = "mdi:hair-dryer"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(manager, entry, "dry_log", "BambuSpool Drying Log")

    @property
    def native_value(self) -> int:
        return len(self._manager.dry_log.get("sessions", []))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._manager.dry_log


class BambuSpoolPrintersConfigSensor(_BambuSpoolBaseSensor):
    """Sensor exposing configured printers & UI settings."""

    _attr_icon = "mdi:printer-3d"

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(
            manager, entry, "printers_config", "BambuSpool Printers Config"
        )

    @property
    def native_value(self) -> int:
        printers = self._manager.printers_config.get("printers", [])
        return len(printers) if isinstance(printers, list) else 0

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            **self._manager.printers_config,
            "spool_climate": self._manager.spool_climate,
        }


class BambuSpoolMqttFeedSensor(_BambuSpoolBaseSensor):
    """Diagnostic sensor exposing recent scale/AMS MQTT messages."""

    _attr_icon = "mdi:transit-connection-variant"
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(manager, entry, "mqtt_feed", "BambuSpool MQTT Feed")

    @property
    def native_value(self) -> int:
        return len(self._manager.mqtt_feed)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"messages": self._manager.mqtt_feed}


class BambuSpoolTelemetrySensor(_BambuSpoolBaseSensor):
    """Sensor exposing live ESP32 filament scale weight & telemetry."""

    _attr_icon = "mdi:scale"
    _attr_native_unit_of_measurement = UnitOfMass.GRAMS
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        super().__init__(manager, entry, "telemetry", "BambuSpool Scale Telemetry")

    @property
    def native_value(self) -> float:
        raw = self._manager.telemetry.get(
            "weight_g", self._manager.telemetry.get("net_weight_g", 0.0)
        )
        try:
            return round(float(raw), 1)
        except (TypeError, ValueError):
            return 0.0

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self._manager.telemetry


class BambuSpoolAmsSlotSensor(_BambuSpoolBaseSensor):
    """Sensor tracking the assigned Spoolman spool ID for an AMS slot."""

    _attr_icon = "mdi:printer-3d-nozzle"

    def __init__(
        self,
        manager: BambuSpoolManager,
        entry: ConfigEntry,
        slot_info: dict[str, Any],
    ) -> None:
        self._px: str = slot_info["prefix"]
        self._ams_num: int = slot_info["ams_num"]
        self._slot_num: int = slot_info["slot_num"]
        self._slot_key: str = slot_info["key"]
        short = self._px.split("_")[0].upper()
        super().__init__(
            manager,
            entry,
            f"{self._slot_key}_spool",
            f"BambuSpool {short} AMS {self._ams_num} Slot {self._slot_num} Spool",
        )

    @property
    def native_value(self) -> int:
        return self._manager.get_slot_spool_id(
            self._px, self._ams_num, self._slot_num
        )

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        sid = self.native_value
        assigned = self._manager.ams_assignments.get(self._slot_key, {})
        sp = self._manager.spools_by_id.get(sid, {}) if sid > 0 else {}
        return {
            "spool_id": sid,
            "occupied": sid > 0,
            "weight_g": sp.get("remaining_weight", assigned.get("weight_g", 0)),
            "filament": sp.get("filament_name", assigned.get("filament", "Empty")),
            "color": sp.get("filament_color_hex", assigned.get("color", "")),
            "printer_prefix": self._px,
            "ams_num": self._ams_num,
            "slot_num": self._slot_num,
            "slot_history": self._manager.ams_slot_history.get(self._slot_key, []),
        }
