"""Diagnostics support for BambuSpool."""
from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN, VERSION
from .manager import BambuSpoolManager

TO_REDACT = {
    "devmode_access_code",
    "devmode_host",
    "devmode_serial",
    "ip",
    "notifyServices",
    "prefix",
    "printer_prefix",
    "scaleHost",
    "serial",
    "spoolmanUrl",
    "spoolman_url",
    "webhook_url",
}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return privacy-redacted diagnostics for a BambuSpool config entry."""
    manager: BambuSpoolManager = hass.data[DOMAIN][entry.entry_id]
    return {
        "version": VERSION,
        "entry": async_redact_data(
            {"data": dict(entry.data), "options": dict(entry.options)},
            TO_REDACT,
        ),
        "health": {
            "spoolman_online": manager.spoolman_online,
            "scale_online": manager.scale_online,
            "active_spools_cached": len(manager.spools_by_id),
            "archived_spools_cached": len(manager.archived_spools),
            "known_ams_slots_count": len(manager.known_ams_slots),
            "print_log_spools_count": len(manager.print_log),
            "dry_sessions_count": len(manager.dry_log.get("sessions", [])),
        },
        "printers_config": async_redact_data(manager.printers_config, TO_REDACT),
    }
