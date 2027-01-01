"""Constants for the BambuSpool integration."""

DOMAIN = "bambuspool"
VERSION = "1.0.0"

STATIC_URL_BASE = "/bambuspool_static"
PANEL_URL_PATH = "bambuspool"
PANEL_COMPONENT_NAME = "bambuspool-panel"

STORAGE_KEY = "bambuspool.state"
STORAGE_VERSION = 1

CONF_SPOOLMAN_URL = "spoolman_url"
CONF_PRINTERS = "printers"
CONF_SHOW_SIDEBAR = "show_sidebar"
CONF_SIDEBAR_TITLE = "sidebar_title"
CONF_SIDEBAR_ICON = "sidebar_icon"
CONF_LOW_STOCK_G = "low_stock_g"
CONF_DEDUCT_ON_FAIL = "deduct_on_fail"
CONF_MQTT_PREFIX = "mqtt_prefix"

DEFAULT_SPOOLMAN_URL = "http://localhost:7912"
DEFAULT_SHOW_SIDEBAR = True
DEFAULT_SIDEBAR_TITLE = "BambuSpool"
DEFAULT_SIDEBAR_ICON = "mdi:printer-3d-nozzle"
DEFAULT_LOW_STOCK_G = 100
DEFAULT_DEDUCT_ON_FAIL = True
DEFAULT_MQTT_PREFIX = "spoolmanscale"

SIGNAL_STATE_UPDATED = f"{DOMAIN}_state_updated"
SIGNAL_NEW_AMS_SLOTS = f"{DOMAIN}_new_ams_slots"
