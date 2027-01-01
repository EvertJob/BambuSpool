"""Binary sensor platform for BambuSpool."""
from __future__ import annotations

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, SIGNAL_STATE_UPDATED, VERSION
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
    """Set up BambuSpool binary sensors."""
    manager: BambuSpoolManager = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            BambuSpoolServerOnlineBinarySensor(manager, entry),
            BambuSpoolScaleOnlineBinarySensor(manager, entry),
        ]
    )


class BambuSpoolServerOnlineBinarySensor(BinarySensorEntity):
    """Connectivity status of the Spoolman API server."""

    _attr_should_poll = False
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        self._manager = manager
        self._attr_unique_id = f"{entry.entry_id}_server_online"
        self._attr_name = "BambuSpool Spoolman Server"
        self.entity_id = "binary_sensor.bambuspool_server_online"
        self._attr_device_info = _device_info(entry)

    @property
    def is_on(self) -> bool:
        return self._manager.spoolman_online

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_STATE_UPDATED, self.async_write_ha_state
            )
        )


class BambuSpoolScaleOnlineBinarySensor(BinarySensorEntity):
    """Connectivity status of the optional ESP32 filament scale."""

    _attr_should_poll = False
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY

    def __init__(self, manager: BambuSpoolManager, entry: ConfigEntry) -> None:
        self._manager = manager
        self._attr_unique_id = f"{entry.entry_id}_scale_online"
        self._attr_name = "BambuSpool Scale Online"
        self.entity_id = "binary_sensor.bambuspool_scale_online"
        self._attr_device_info = _device_info(entry)

    @property
    def is_on(self) -> bool:
        return self._manager.scale_online

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_STATE_UPDATED, self.async_write_ha_state
            )
        )
