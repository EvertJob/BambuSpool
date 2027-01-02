"""The BambuSpool integration."""
from __future__ import annotations

from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_SHOW_SIDEBAR,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    DEFAULT_SHOW_SIDEBAR,
    DEFAULT_SIDEBAR_ICON,
    DEFAULT_SIDEBAR_TITLE,
    DOMAIN,
    PANEL_COMPONENT_NAME,
    PANEL_URL_PATH,
    STATIC_URL_BASE,
    VERSION,
)
from .manager import BambuSpoolManager
from .flow_engine import BambuFlowEngine

PLATFORMS: list[Platform] = [Platform.SENSOR, Platform.BINARY_SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

FRONTEND_MODULES = (
    "drying-chart.js",
    "stl-viewer.js",
    "bambu-flow-builder.js",
    "spool-detail-popup.js",
    "spoolman-library-card.js",
    "spoolman-tabs-card.js",
)


async def _async_register_frontend(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Register bundled static files, Lovelace card modules, and sidebar panel."""
    hass.data.setdefault(DOMAIN, {})
    www_dir = Path(__file__).parent / "www"

    def _get_mtimes() -> dict[str, int]:
        mtimes: dict[str, int] = {}
        for name in (*FRONTEND_MODULES, "bambuspool-panel.js"):
            fpath = www_dir / name
            try:
                mtimes[name] = int(fpath.stat().st_mtime)
            except OSError:
                mtimes[name] = 0
        return mtimes

    mtimes = await hass.async_add_executor_job(_get_mtimes)

    if not hass.data[DOMAIN].get("static_registered"):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    STATIC_URL_BASE,
                    str(www_dir),
                    cache_headers=False,
                )
            ]
        )
        for mod in FRONTEND_MODULES:
            ver = f"{VERSION}-{mtimes.get(mod, 0)}"
            add_extra_js_url(hass, f"{STATIC_URL_BASE}/{mod}?v={ver}")
        hass.data[DOMAIN]["static_registered"] = True

    cfg: dict[str, Any] = {**entry.data, **entry.options}
    show_sidebar = cfg.get(CONF_SHOW_SIDEBAR, DEFAULT_SHOW_SIDEBAR)
    title = cfg.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE) or DEFAULT_SIDEBAR_TITLE
    icon = cfg.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON) or DEFAULT_SIDEBAR_ICON

    if PANEL_URL_PATH in hass.data.get("frontend_panels", {}):
        frontend.async_remove_panel(hass, PANEL_URL_PATH)

    if show_sidebar:
        max_mtime = max(mtimes.values(), default=0)
        panel_ver = f"{VERSION}-{max_mtime}"
        frontend.async_register_built_in_panel(
            hass,
            component_name="custom",
            sidebar_title=title,
            sidebar_icon=icon,
            frontend_url_path=PANEL_URL_PATH,
            config={
                "_panel_custom": {
                    "name": PANEL_COMPONENT_NAME,
                    "module_url": f"{STATIC_URL_BASE}/bambuspool-panel.js?v={panel_ver}",
                }
            },
            require_admin=False,
        )


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up BambuSpool domain."""
    hass.data.setdefault(DOMAIN, {})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up BambuSpool from a config entry."""
    hass.data.setdefault(DOMAIN, {})
    await _async_register_frontend(hass, entry)

    manager = BambuSpoolManager(hass, entry)
    await manager.async_start()
    hass.data[DOMAIN][entry.entry_id] = manager

    if "flow_engine" not in hass.data[DOMAIN]:
        flow_engine = BambuFlowEngine(hass)
        await flow_engine.async_start()
        hass.data[DOMAIN]["flow_engine"] = flow_engine

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    if not hass.services.has_service(DOMAIN, "archive_spool"):
        async def _handle_archive_spool(call: ServiceCall) -> None:
            sid = int(call.data["spool_id"])
            archived = bool(call.data.get("archived", True))
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    await mgr.async_set_spool_archived(sid, archived)

        hass.services.async_register(
            DOMAIN,
            "archive_spool",
            _handle_archive_spool,
            schema=vol.Schema(
                {
                    vol.Required("spool_id"): cv.positive_int,
                    vol.Optional("archived", default=True): cv.boolean,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "save_flows"):
        async def _handle_save_flows(call: ServiceCall) -> None:
            fe: BambuFlowEngine | None = hass.data.get(DOMAIN, {}).get("flow_engine")
            if fe:
                await fe.async_save_flows(list(call.data.get("nodes") or []), list(call.data.get("edges") or []))

        hass.services.async_register(
            DOMAIN,
            "save_flows",
            _handle_save_flows,
            schema=vol.Schema(
                {
                    vol.Required("nodes"): list,
                    vol.Required("edges"): list,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "simulate_flow"):
        async def _handle_simulate_flow(call: ServiceCall) -> None:
            fe: BambuFlowEngine | None = hass.data.get(DOMAIN, {}).get("flow_engine")
            if fe:
                await fe.async_simulate(dict(call.data))

        hass.services.async_register(
            DOMAIN,
            "simulate_flow",
            _handle_simulate_flow,
            schema=vol.Schema(
                {
                    vol.Required("entity_id"): cv.string,
                    vol.Required("state"): cv.string,
                    vol.Optional("old_state", default=""): cv.string,
                    vol.Optional("attributes", default=dict): dict,
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "create_spool"):
        async def _handle_create_spool(call: ServiceCall) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    await mgr.async_create_spool_in_spoolman(dict(call.data))
                    break

        hass.services.async_register(
            DOMAIN,
            "create_spool",
            _handle_create_spool,
            schema=vol.Schema(
                {
                    vol.Optional("filament_id"): cv.positive_int,
                    vol.Optional("vendor_id"): cv.positive_int,
                    vol.Optional("vendor_name"): cv.string,
                    vol.Optional("filament"): dict,
                    vol.Optional("spool"): dict,
                    vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
                    vol.Optional("assign_printer"): cv.string,
                    vol.Optional("assign_slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
                }
            ),
        )

    if not hass.services.has_service(DOMAIN, "sync_spool_to_ams"):
        async def _handle_sync_spool_to_ams(call: ServiceCall) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    res = await mgr.async_sync_spool_to_ams(
                        int(call.data["spool_id"]),
                        str(call.data["printer"]),
                        int(call.data["ams_slot"]),
                    )
                    if not res.get("ok"):
                        raise HomeAssistantError(res.get("error") or "Developer Mode sync failed")
                    break

        hass.services.async_register(
            DOMAIN,
            "sync_spool_to_ams",
            _handle_sync_spool_to_ams,
            schema=vol.Schema(
                {
                    vol.Required("spool_id"): cv.positive_int,
                    vol.Required("printer"): cv.string,
                    vol.Required("ams_slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
                }
            ),
        )

    if not hass.data[DOMAIN].get("ws_registered"):
        @websocket_api.websocket_command({vol.Required("type"): "bambuspool/spoolman_catalog"})
        @websocket_api.async_response
        async def _ws_spoolman_catalog(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    res = await mgr.async_get_spoolman_catalog()
                    connection.send_result(msg["id"], res)
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        @websocket_api.websocket_command(
            {
                vol.Required("type"): "bambuspool/devmode_sync",
                vol.Required("spool_id"): cv.positive_int,
                vol.Required("printer"): cv.string,
                vol.Required("ams_slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
            }
        )
        @websocket_api.async_response
        async def _ws_devmode_sync(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    res = await mgr.async_sync_spool_to_ams(
                        int(msg["spool_id"]),
                        str(msg["printer"]),
                        int(msg["ams_slot"]),
                    )
                    connection.send_result(msg["id"], res)
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        @websocket_api.websocket_command(
            {
                vol.Required("type"): "bambuspool/create_spool",
                vol.Optional("filament_id"): vol.Any(None, cv.positive_int),
                vol.Optional("vendor_id"): vol.Any(None, cv.positive_int),
                vol.Optional("vendor_name"): vol.Any(None, cv.string),
                vol.Optional("filament"): dict,
                vol.Optional("spool"): dict,
                vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
                vol.Optional("assign_printer"): vol.Any(None, cv.string),
                vol.Optional("assign_slot"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=0, max=4))),
            }
        )
        @websocket_api.async_response
        async def _ws_create_spool(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            payload = {k: v for k, v in msg.items() if k not in ("id", "type")}
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    try:
                        res = await mgr.async_create_spool_in_spoolman(payload)
                        connection.send_result(msg["id"], res)
                    except Exception as err:  # noqa: BLE001
                        connection.send_error(msg["id"], "create_failed", str(err))
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        @websocket_api.websocket_command(
            {
                vol.Required("type"): "bambuspool/devmode_sync",
                vol.Required("spool_id"): cv.positive_int,
                vol.Required("printer"): cv.string,
                vol.Required("ams_slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
            }
        )
        @websocket_api.async_response
        async def _ws_devmode_sync(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    res = await mgr.async_sync_spool_to_ams(
                        int(msg["spool_id"]),
                        str(msg["printer"]),
                        int(msg["ams_slot"]),
                    )
                    connection.send_result(msg["id"], res)
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        websocket_api.async_register_command(hass, _ws_spoolman_catalog)
        websocket_api.async_register_command(hass, _ws_create_spool)

        @websocket_api.websocket_command(
            {
                vol.Required("type"): "bambuspool/sync",
                vol.Required("subtopic"): cv.string,
                vol.Required("payload"): dict,
                vol.Optional("retain", default=False): cv.boolean,
            }
        )
        @websocket_api.async_response
        async def _ws_sync(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    try:
                        await mgr.async_handle_frontend_sync(
                            msg["subtopic"], msg["payload"], bool(msg.get("retain", False))
                        )
                        connection.send_result(msg["id"], {"ok": True})
                    except Exception as err:  # noqa: BLE001
                        connection.send_error(msg["id"], "sync_failed", str(err))
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        @websocket_api.websocket_command(
            {
                vol.Required("type"): "bambuspool/devmode_sync",
                vol.Required("spool_id"): cv.positive_int,
                vol.Required("printer"): cv.string,
                vol.Required("ams_slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
            }
        )
        @websocket_api.async_response
        async def _ws_devmode_sync(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
        ) -> None:
            for mgr in hass.data.get(DOMAIN, {}).values():
                if isinstance(mgr, BambuSpoolManager):
                    res = await mgr.async_sync_spool_to_ams(
                        int(msg["spool_id"]),
                        str(msg["printer"]),
                        int(msg["ams_slot"]),
                    )
                    connection.send_result(msg["id"], res)
                    return
            connection.send_error(msg["id"], "not_ready", "BambuSpool manager not initialized")

        websocket_api.async_register_command(hass, _ws_sync)
        hass.data[DOMAIN]["ws_registered"] = True

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Handle options update."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a BambuSpool config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        manager: BambuSpoolManager | None = hass.data[DOMAIN].pop(entry.entry_id, None)
        if manager:
            await manager.async_stop()
        if not any(isinstance(v, BambuSpoolManager) for v in hass.data.get(DOMAIN, {}).values()):
            fe: BambuFlowEngine | None = hass.data[DOMAIN].pop("flow_engine", None)
            if fe:
                await fe.async_stop()
        if PANEL_URL_PATH in hass.data.get("frontend_panels", {}):
            frontend.async_remove_panel(hass, PANEL_URL_PATH)
    return unload_ok
