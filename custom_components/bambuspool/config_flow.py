"""Config flow for BambuSpool."""
from __future__ import annotations

import asyncio
import re
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import selector
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import (
    CONF_DEDUCT_ON_FAIL,
    CONF_LOW_STOCK_G,
    CONF_MQTT_PREFIX,
    CONF_PRINTERS,
    CONF_SHOW_SIDEBAR,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    CONF_SPOOLMAN_URL,
    DEFAULT_DEDUCT_ON_FAIL,
    DEFAULT_LOW_STOCK_G,
    DEFAULT_MQTT_PREFIX,
    DEFAULT_SHOW_SIDEBAR,
    DEFAULT_SIDEBAR_ICON,
    DEFAULT_SIDEBAR_TITLE,
    DEFAULT_SPOOLMAN_URL,
    DOMAIN,
)

PRINTER_STATUS_RE = re.compile(r"^sensor\.(.+)_(printstatus|print_status)$")


def discover_bambu_printers(hass: HomeAssistant) -> list[selector.SelectOptionDict]:
    """Find Bambu Lab printers from Home Assistant states."""
    options: list[selector.SelectOptionDict] = []
    seen: set[str] = set()
    for state in hass.states.async_all("sensor"):
        match = PRINTER_STATUS_RE.match(state.entity_id)
        if not match:
            continue
        prefix = match.group(1)
        if prefix in seen:
            continue
        seen.add(prefix)
        short = prefix.split("_")[0].upper()
        friendly = state.attributes.get("friendly_name", "")
        label = (
            friendly.replace(" Printstatus", "")
            .replace(" Print status", "")
            .replace(" printstatus", "")
            .replace(" print_status", "")
            .strip()
            or f"Bambu Lab {short} ({prefix})"
        )
        options.append(selector.SelectOptionDict(value=prefix, label=label))
    return options


async def validate_spoolman_url(hass: HomeAssistant, url: str) -> str | None:
    """Validate Spoolman URL by checking /api/v1/health or /api/v1/info."""
    cleaned = url.strip().rstrip("/")
    if not cleaned.startswith(("http://", "https://")):
        return "invalid_url"
    session = async_get_clientsession(hass)
    for endpoint in ("/api/v1/health", "/api/v1/info"):
        try:
            async with asyncio.timeout(6):
                resp = await session.get(f"{cleaned}{endpoint}")
                if resp.status < 500:
                    return None
        except (TimeoutError, aiohttp.ClientError):
            continue
    return "cannot_connect"


def _build_schema(
    printer_opts: list[selector.SelectOptionDict],
    defaults: dict[str, Any],
) -> vol.Schema:
    """Build config/options schema."""
    default_printers = defaults.get(
        CONF_PRINTERS, [o["value"] for o in printer_opts]
    )
    fields: dict[Any, Any] = {
        vol.Required(
            CONF_SPOOLMAN_URL,
            default=defaults.get(CONF_SPOOLMAN_URL, DEFAULT_SPOOLMAN_URL),
        ): selector.TextSelector(
            selector.TextSelectorConfig(type=selector.TextSelectorType.URL)
        ),
    }
    if printer_opts:
        fields[
            vol.Optional(CONF_PRINTERS, default=default_printers)
        ] = selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=printer_opts,
                multiple=True,
                mode=selector.SelectSelectorMode.DROPDOWN,
            )
        )
    fields.update(
        {
            vol.Required(
                CONF_SHOW_SIDEBAR,
                default=defaults.get(CONF_SHOW_SIDEBAR, DEFAULT_SHOW_SIDEBAR),
            ): selector.BooleanSelector(),
            vol.Optional(
                CONF_SIDEBAR_TITLE,
                default=defaults.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
            ): selector.TextSelector(),
            vol.Optional(
                CONF_SIDEBAR_ICON,
                default=defaults.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON),
            ): selector.IconSelector(),
            vol.Optional(
                CONF_LOW_STOCK_G,
                default=defaults.get(CONF_LOW_STOCK_G, DEFAULT_LOW_STOCK_G),
            ): selector.NumberSelector(
                selector.NumberSelectorConfig(
                    min=10,
                    max=500,
                    step=10,
                    unit_of_measurement="g",
                    mode=selector.NumberSelectorMode.BOX,
                )
            ),
            vol.Required(
                CONF_DEDUCT_ON_FAIL,
                default=defaults.get(CONF_DEDUCT_ON_FAIL, DEFAULT_DEDUCT_ON_FAIL),
            ): selector.BooleanSelector(),
            vol.Optional(
                CONF_MQTT_PREFIX,
                default=defaults.get(CONF_MQTT_PREFIX, DEFAULT_MQTT_PREFIX),
            ): selector.TextSelector(),
        }
    )
    return vol.Schema(fields)


class BambuSpoolConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for BambuSpool."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Handle the initial step."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        errors: dict[str, str] = {}
        printer_opts = discover_bambu_printers(self.hass)

        if user_input is not None:
            err = await validate_spoolman_url(
                self.hass, user_input[CONF_SPOOLMAN_URL]
            )
            if err:
                errors["base"] = err
            else:
                user_input[CONF_SPOOLMAN_URL] = (
                    user_input[CONF_SPOOLMAN_URL].strip().rstrip("/")
                )
                user_input[CONF_MQTT_PREFIX] = (
                    user_input.get(CONF_MQTT_PREFIX, DEFAULT_MQTT_PREFIX)
                    .strip()
                    .strip("/")
                    or DEFAULT_MQTT_PREFIX
                )
                return self.async_create_entry(
                    title=user_input.get(CONF_SIDEBAR_TITLE) or DEFAULT_SIDEBAR_TITLE,
                    data=user_input,
                )

        return self.async_show_form(
            step_id="user",
            data_schema=_build_schema(printer_opts, user_input or {}),
            errors=errors,
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> config_entries.OptionsFlow:
        """Get the options flow for this handler."""
        return BambuSpoolOptionsFlow()


class BambuSpoolOptionsFlow(config_entries.OptionsFlow):
    """Handle BambuSpool options."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Manage the options."""
        errors: dict[str, str] = {}
        current = {**self.config_entry.data, **self.config_entry.options}
        printer_opts = discover_bambu_printers(self.hass)

        if user_input is not None:
            err = await validate_spoolman_url(
                self.hass, user_input[CONF_SPOOLMAN_URL]
            )
            if err:
                errors["base"] = err
            else:
                user_input[CONF_SPOOLMAN_URL] = (
                    user_input[CONF_SPOOLMAN_URL].strip().rstrip("/")
                )
                user_input[CONF_MQTT_PREFIX] = (
                    user_input.get(CONF_MQTT_PREFIX, DEFAULT_MQTT_PREFIX)
                    .strip()
                    .strip("/")
                    or DEFAULT_MQTT_PREFIX
                )
                return self.async_create_entry(title="", data=user_input)

        return self.async_show_form(
            step_id="init",
            data_schema=_build_schema(printer_opts, user_input or current),
            errors=errors,
        )
