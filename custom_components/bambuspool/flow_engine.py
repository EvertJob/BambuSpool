"""Visual Flow Engine for BambuSpool (Bambu Lab Home Assistant automation)."""
from __future__ import annotations

import ast
import asyncio
from collections import deque
from datetime import datetime, timezone
import json
import logging
import operator
from pathlib import Path
import re
from typing import Any

from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

_LOGGER = logging.getLogger(__name__)

FLOW_STORAGE_KEY = "bambuspool.flows"
FLOW_STORAGE_VERSION = 1
FLOW_ENTITY_ID = "sensor.bambuspool_flows"

_SAFE_OPS: dict[type, Any] = {
    ast.Eq: operator.eq,
    ast.NotEq: operator.ne,
    ast.Lt: operator.lt,
    ast.LtE: operator.le,
    ast.Gt: operator.gt,
    ast.GtE: operator.ge,
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Mod: operator.mod,
}


def _safe_eval_expr(expr: str, ctx: dict[str, Any]) -> bool:
    """Safely evaluate simple condition expressions like `state == 'failed'` or `progress >= 50`."""
    raw = (expr or "").strip()
    if not raw:
        return True
    try:
        tree = ast.parse(raw, mode="eval")
    except SyntaxError:
        return False

    def _eval(node: ast.AST) -> Any:
        if isinstance(node, ast.Expression):
            return _eval(node.body)
        if isinstance(node, ast.Constant):
            return node.value
        if isinstance(node, ast.Name):
            if node.id in ctx:
                return ctx[node.id]
            if node.id in ("true", "True"):
                return True
            if node.id in ("false", "False"):
                return False
            return node.id
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.Not):
            return not bool(_eval(node.operand))
        if isinstance(node, ast.BoolOp):
            vals = [_eval(v) for v in node.values]
            return all(vals) if isinstance(node.op, ast.And) else any(vals)
        if isinstance(node, ast.BinOp) and type(node.op) in _SAFE_OPS:
            return _SAFE_OPS[type(node.op)](_eval(node.left), _eval(node.right))
        if isinstance(node, ast.Compare):
            left = _eval(node.left)
            for op, comp in zip(node.ops, node.comparators, strict=False):
                right = _eval(comp)
                if isinstance(op, ast.In):
                    ok = left in right
                elif isinstance(op, ast.NotIn):
                    ok = left not in right
                elif type(op) in _SAFE_OPS:
                    ok = _SAFE_OPS[type(op)](left, right)
                else:
                    return False
                if not ok:
                    return False
                left = right
            return True
        if isinstance(node, ast.List | ast.Tuple):
            return [_eval(elt) for elt in node.elts]
        return False

    try:
        return bool(_eval(tree))
    except Exception:
        return False


def _render_template(text: str, ctx: dict[str, Any]) -> str:
    """Replace {{var}} placeholders with context values."""
    if not text:
        return ""
    return re.sub(
        r"\{\{\s*([a-zA-Z0-9_]+)\s*\}\}",
        lambda m: str(ctx.get(m.group(1), "")),
        text,
    )


class BambuFlowEngine:
    """Persistent visual flow runner listening to Home Assistant state_changed events."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the flow engine."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, FLOW_STORAGE_VERSION, FLOW_STORAGE_KEY)
        self._nodes: list[dict[str, Any]] = []
        self._edges: list[dict[str, Any]] = []
        self._logs: deque[dict[str, Any]] = deque(maxlen=60)
        self._last_trace: dict[str, Any] = {}
        self._delay_tasks: dict[str, asyncio.Task[None]] = {}
        self._cooldown_ts: dict[str, float] = {}
        self._unsub_state: Any = None
        self._trace_seq = 0

    async def async_start(self) -> None:
        """Load persisted flows and start listening to HA events."""
        data = await self._store.async_load()
        if isinstance(data, dict):
            self._nodes = list(data.get("nodes") or [])
            self._edges = list(data.get("edges") or [])
        self._unsub_state = self.hass.bus.async_listen("state_changed", self._on_state_changed)
        self._publish_state()
        _LOGGER.info("BambuSpool Flow Engine started with %d nodes and %d edges", len(self._nodes), len(self._edges))

    async def async_stop(self) -> None:
        """Stop listening and cancel pending delay tasks."""
        if self._unsub_state:
            self._unsub_state()
            self._unsub_state = None
        for task in list(self._delay_tasks.values()):
            task.cancel()
        self._delay_tasks.clear()

    async def async_save_flows(self, nodes: list[dict[str, Any]], edges: list[dict[str, Any]]) -> None:
        """Persist updated flows and refresh sensor state."""
        self._nodes = list(nodes or [])
        self._edges = list(edges or [])
        await self._store.async_save({"nodes": self._nodes, "edges": self._edges})
        self._append_log("info", "Flow deployed", {"nodes": len(self._nodes), "edges": len(self._edges)})
        self._publish_state()

    def _publish_state(self) -> None:
        """Publish flow definitions and recent debug logs to sensor.bambuspool_flows."""
        self.hass.states.async_set(
            FLOW_ENTITY_ID,
            str(len(self._nodes)),
            {
                "nodes": self._nodes,
                "edges": self._edges,
                "logs": list(self._logs),
                "last_trace": self._last_trace,
                "friendly_name": "BambuSpool Flows",
            },
        )

    def _append_log(self, level: str, message: str, payload: Any = None) -> None:
        """Append an entry to the live debug log buffer."""
        self._logs.appendleft(
            {
                "ts": datetime.now(timezone.utc).isoformat(),
                "level": level,
                "message": message,
                "payload": payload,
            }
        )

    def _build_context(self, entity_id: str, new_state: dict[str, Any], old_state: dict[str, Any] | None) -> dict[str, Any]:
        """Build an extensive Bambu Lab + Spoolman context dict from a state_changed event."""
        attrs = new_state.get("attributes") or {}
        state_val = new_state.get("state", "")
        old_val = old_state.get("state", "") if old_state else ""
        prefix = ""
        m = re.match(
            r"^(?:binary_)?(?:sensor|light)\.([a-z0-9_]+?)_(?:print_status|printstatus|print_progress|voortgang|current_layer|huidige_laag|hms_errors|hms_fouten|ams_|nozzle_temp|bed_temp|chamber_temp|door|deur|chamber_light|kamerverlichting)",
            entity_id,
        )
        if m:
            prefix = m.group(1)
        elif "." in entity_id:
            parts = entity_id.split(".", 1)[1].split("_")
            if len(parts) >= 2:
                prefix = "_".join(parts[:2])

        states = self.hass.states

        def _read_entity(domains: tuple[str, ...], suffixes: tuple[str, ...], default: Any = "") -> Any:
            if not prefix:
                return default
            for dom in domains:
                for suf in suffixes:
                    st = states.get(f"{dom}.{prefix}_{suf}")
                    if st and st.state not in ("unknown", "unavailable", ""):
                        return st.state
            return default

        def _num(val: Any, default: float = 0.0) -> float:
            try:
                return float(val)
            except (TypeError, ValueError):
                return default

        progress = attrs.get("progress")
        if progress is None:
            progress = state_val if ("progress" in entity_id or "voortgang" in entity_id) else _read_entity(("sensor",), ("print_progress", "voortgang"), 0)
        progress_num = _num(progress, 0.0)

        layer = attrs.get("current_layer")
        if layer is None:
            layer = state_val if ("current_layer" in entity_id or "huidige_laag" in entity_id) else _read_entity(("sensor",), ("current_layer", "huidige_laag"), 0)
        layer_num = int(_num(layer, 0))
        total_layers = int(_num(attrs.get("total_layers") or _read_entity(("sensor",), ("total_layer_count", "totaal_aantal_lagen"), 0), 0))

        print_name = attrs.get("print_name") or attrs.get("subtask_name") or _read_entity(("sensor",), ("subtask_name", "gcode_filename", "print_name"), "Bambu Print")
        remaining_time = attrs.get("remaining_time") or _read_entity(("sensor",), ("remaining_time", "resterende_tijd"), "—")
        finish_time = _read_entity(("sensor",), ("end_time", "eindtijd"), "—")
        elapsed_time = _read_entity(("sensor",), ("elapsed_time", "verstreken_tijd"), "—")
        gcode_file = _read_entity(("sensor",), ("gcode_filename", "gcode_bestand"), "")

        nozzle_temp = _num(attrs.get("nozzle_temp") or _read_entity(("sensor",), ("nozzle_temperature", "nozzle_temperatuur"), 0), 0.0)
        nozzle_target = _num(_read_entity(("sensor",), ("nozzle_target_temperature", "nozzle_doeltemperatuur"), 0), 0.0)
        bed_temp = _num(attrs.get("bed_temp") or _read_entity(("sensor",), ("bed_temperature", "bedtemperatuur"), 0), 0.0)
        bed_target = _num(_read_entity(("sensor",), ("bed_target_temperature", "doeltemperatuur_van_het_printbed"), 0), 0.0)
        chamber_temp = _num(attrs.get("chamber_temp") or _read_entity(("sensor",), ("chamber_temperature", "kamertemperatuur"), 0), 0.0)

        speed_profile = _read_entity(("sensor", "select"), ("speed_profile", "snelheidsprofiel"), "standard")
        part_fan = _read_entity(("sensor", "fan"), ("cooling_fan_speed", "onderdeelkoelventilator"), "0")
        aux_fan = _read_entity(("sensor", "fan"), ("aux_fan_speed", "hulpventilator"), "0")
        chamber_fan = _read_entity(("sensor", "fan"), ("chamber_fan_speed", "kamerventilator"), "0")
        chamber_light = _read_entity(("light",), ("chamber_light", "kamerverlichting"), "off")
        door_open = _read_entity(("binary_sensor",), ("door", "deur", "enclosure_door"), "off")

        hms_count = attrs.get("hms_error_count")
        if hms_count is None:
            hms_count = 1 if ("hms" in entity_id and str(state_val).lower() == "on") else 0
        hms_errors = ""
        if prefix:
            hms_st = states.get(f"binary_sensor.{prefix}_hms_errors") or states.get(f"binary_sensor.{prefix}_hms_fouten")
            if hms_st:
                hms_errors = str(hms_st.attributes.get("errors") or hms_st.attributes.get("hms_errors") or hms_st.state)

        active_slot = _read_entity(("sensor",), ("active_tray_index", "actieve_tray"), "")
        active_tray_type = ""
        active_tray_color = ""
        active_spool_id = ""
        active_spool_name = ""
        active_spool_rem = ""
        if prefix:
            for st in states.async_all("sensor"):
                if st.entity_id.startswith(f"sensor.{prefix}_") and "_tray_" in st.entity_id and st.attributes.get("active"):
                    active_tray_type = str(st.attributes.get("type") or st.state or "")
                    active_tray_color = str(st.attributes.get("color") or "")
                    break
            for st in states.async_all("sensor"):
                if (
                    st.entity_id.startswith(f"sensor.bambuspool_{prefix}_ams_")
                    or st.entity_id.startswith(f"sensor.spoolmanscale_{prefix}_ams_")
                ) and st.attributes.get("active"):
                    active_spool_id = str(st.attributes.get("spool_id") or st.state or "")
                    active_spool_name = str(st.attributes.get("filament") or "")
                    active_spool_rem = str(st.attributes.get("weight_g") or "")
                    break

        print_weight_g = _num(_read_entity(("sensor",), ("print_weight", "printgewicht"), 0), 0.0)

        return {
            "entity_id": entity_id,
            "prefix": prefix,
            "printer_name": prefix.upper() if prefix else "Bambu",
            "state": state_val,
            "old_state": old_val,
            "progress": progress_num,
            "layer": layer_num,
            "total_layers": total_layers,
            "print_name": print_name,
            "subtask_name": print_name,
            "gcode_file": gcode_file,
            "remaining_time": remaining_time,
            "finish_time": finish_time,
            "elapsed_time": elapsed_time,
            "nozzle_temp": nozzle_temp,
            "nozzle_target": nozzle_target,
            "bed_temp": bed_temp,
            "bed_target": bed_target,
            "chamber_temp": chamber_temp,
            "speed_profile": speed_profile,
            "part_fan": part_fan,
            "aux_fan": aux_fan,
            "chamber_fan": chamber_fan,
            "chamber_light": chamber_light,
            "door_open": door_open,
            "hms_error_count": int(hms_count or 0),
            "hms_errors": hms_errors,
            "active_ams_slot": active_slot,
            "active_tray_type": active_tray_type,
            "active_tray_color": active_tray_color,
            "active_spool_id": active_spool_id,
            "active_spool_name": active_spool_name,
            "active_spool_remaining_g": active_spool_rem,
            "print_weight_g": print_weight_g,
            "timestamp": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S"),
            "attributes": attrs,
        }

    def _matches_trigger(self, node: dict[str, Any], entity_id: str, ctx: dict[str, Any]) -> bool:
        """Check whether a trigger node matches the incoming entity_id."""
        ntype = node.get("type", "")
        cfg = node.get("data") or {}
        target_eid = (cfg.get("entity_id") or "").strip()
        prefix = (cfg.get("printer_prefix") or "").strip()

        if target_eid:
            return entity_id == target_eid

        if prefix and not entity_id.endswith(f"_{prefix}") and f".{prefix}_" not in entity_id:
            return False

        if ntype == "trigger_status":
            return any(s in entity_id for s in ("_print_status", "_printstatus", "_current_stage"))
        if ntype == "trigger_progress":
            mode = cfg.get("mode", "progress")
            if mode == "layer":
                return "_current_layer" in entity_id or "_huidige_laag" in entity_id
            if not ("_print_progress" in entity_id or "_voortgang" in entity_id):
                return False
            every = int(cfg.get("every_pct") or 0)
            if every > 0:
                p = int(ctx.get("progress") or 0)
                return p > 0 and (p % every == 0)
            return True
        if ntype == "trigger_hms":
            return "_hms_" in entity_id or "_ams_" in entity_id or "filament" in entity_id
        if ntype == "trigger_temp":
            src = cfg.get("temp_source", "any")
            if src == "nozzle":
                return "nozzle_temp" in entity_id
            if src == "bed":
                return "bed_temp" in entity_id or "bedtemperatuur" in entity_id
            if src == "chamber":
                return "chamber_temp" in entity_id or "kamertemperatuur" in entity_id
            return any(s in entity_id for s in ("nozzle_temp", "bed_temp", "bedtemperatuur", "chamber_temp", "kamertemperatuur"))
        if ntype == "trigger_door":
            return any(s in entity_id for s in ("_door", "_deur", "chamber_light", "kamerverlichting"))
        if ntype == "trigger_drying":
            return "_ams_" in entity_id and ("_drying" in entity_id or "_drogen" in entity_id)
        return False

    def _is_enabled(self) -> bool:
        """Return whether visual flows are enabled in BambuSpool settings."""
        cfg = self.hass.states.get("sensor.bambuspool_printers_config") or self.hass.states.get("sensor.spoolmanscale_printers_config")
        if cfg:
            val = (cfg.attributes.get("settings") or {}).get("flowsEnabled")
            if isinstance(val, bool):
                return val
        return True

    @callback
    def _on_state_changed(self, event: Event) -> None:
        """Handle live Home Assistant state_changed events."""
        if not self._nodes or not self._is_enabled():
            return
        entity_id = event.data.get("entity_id", "")
        if not (entity_id.startswith("sensor.") or entity_id.startswith("binary_sensor.") or entity_id.startswith("light.")):
            return
        if entity_id == FLOW_ENTITY_ID:
            return
        # Quick pre-filter for Bambu-like entities to avoid unnecessary work on unrelated sensors
        if not any(k in entity_id for k in ("print_status", "printstatus", "print_progress", "voortgang", "current_layer", "huidige_laag", "hms_", "ams_", "current_stage", "nozzle_temp", "bed_temp", "bedtemperatuur", "chamber_temp", "kamertemperatuur", "_door", "_deur", "chamber_light", "kamerverlichting", "_drying", "_drogen")):
            return
        new_st = event.data.get("new_state")
        if new_st is None:
            return
        old_st = event.data.get("old_state")
        new_dict = {"state": new_st.state, "attributes": dict(new_st.attributes)}
        old_dict = {"state": old_st.state, "attributes": dict(old_st.attributes)} if old_st else None
        self.hass.async_create_task(self.async_process_event(entity_id, new_dict, old_dict, simulated=False))

    async def async_simulate(self, payload: dict[str, Any]) -> dict[str, Any]:
        """Simulate a Bambu Lab state_changed event through the flow engine."""
        entity_id = str(payload.get("entity_id") or "sensor.bambu_print_status")
        new_state = {
            "state": str(payload.get("state", "running")),
            "attributes": dict(payload.get("attributes") or {}),
        }
        old_state = {
            "state": str(payload.get("old_state", "")),
            "attributes": {},
        }
        return await self.async_process_event(entity_id, new_state, old_state, simulated=True)

    async def async_process_event(
        self,
        entity_id: str,
        new_state: dict[str, Any],
        old_state: dict[str, Any] | None,
        *,
        simulated: bool = False,
    ) -> dict[str, Any]:
        """Run matching trigger nodes and propagate through connected edges."""
        ctx = self._build_context(entity_id, new_state, old_state)
        self._trace_seq += 1
        trace_nodes: list[str] = []
        trace_edges: list[str] = []

        for node in self._nodes:
            if not str(node.get("type", "")).startswith("trigger_"):
                continue
            if self._matches_trigger(node, entity_id, ctx):
                await self._run_node(node, ctx, trace_nodes, trace_edges, simulated=simulated)

        if trace_nodes:
            self._last_trace = {
                "id": self._trace_seq,
                "ts": datetime.now(timezone.utc).isoformat(),
                "simulated": simulated,
                "entity_id": entity_id,
                "nodes": trace_nodes,
                "edges": trace_edges,
            }
            self._publish_state()
        return self._last_trace

    def _outgoing_edges(self, node_id: str, handle: str | None = None) -> list[dict[str, Any]]:
        """Return outgoing edges for a node, optionally filtered by sourceHandle."""
        out: list[dict[str, Any]] = []
        for ed in self._edges:
            if ed.get("source") != node_id:
                continue
            sh = ed.get("sourceHandle")
            if handle is None or not sh or sh == handle:
                out.append(ed)
        return out

    async def _run_node(
        self,
        node: dict[str, Any],
        ctx: dict[str, Any],
        trace_nodes: list[str],
        trace_edges: list[str],
        *,
        simulated: bool,
    ) -> None:
        """Execute a single node and propagate to downstream connected nodes."""
        nid = node.get("id", "")
        ntype = node.get("type", "")
        cfg = node.get("data") or {}
        if nid not in trace_nodes:
            trace_nodes.append(nid)

        handle_filter: str | None = None

        if ntype == "logic_rbe":
            if str(ctx.get("state")) == str(ctx.get("old_state")):
                return
        elif ntype == "logic_if":
            expr = cfg.get("expression") or "True"
            ok = _safe_eval_expr(expr, ctx)
            handle_filter = "true" if ok else "false"
        elif ntype == "logic_time_window":
            start_s = str(cfg.get("start_time") or "07:00")
            end_s = str(cfg.get("end_time") or "23:00")
            now_hm = datetime.now().strftime("%H:%M")
            in_win = (start_s <= now_hm <= end_s) if start_s <= end_s else (now_hm >= start_s or now_hm <= end_s)
            handle_filter = "true" if in_win else "false"
        elif ntype == "logic_cooldown":
            cd_sec = max(1.0, float(cfg.get("cooldown_sec") or 60))
            now_ts = datetime.now(timezone.utc).timestamp()
            last_ts = self._cooldown_ts.get(nid, 0.0)
            if not simulated and (now_ts - last_ts) < cd_sec:
                return
            self._cooldown_ts[nid] = now_ts
        elif ntype == "logic_delay":
            delay_sec = max(0.0, float(cfg.get("delay_sec") or 0))
            if simulated:
                delay_sec = min(delay_sec, 1.5)
            prev = self._delay_tasks.pop(nid, None)
            if prev and not prev.done():
                prev.cancel()

            async def _delayed() -> None:
                try:
                    await asyncio.sleep(delay_sec)
                    if not self._is_enabled():
                        return
                    for ed in self._outgoing_edges(nid):
                        target = next((n for n in self._nodes if n.get("id") == ed.get("target")), None)
                        if target:
                            t_nodes: list[str] = [nid]
                            t_edges: list[str] = [ed.get("id", "")]
                            await self._run_node(target, ctx, t_nodes, t_edges, simulated=simulated)
                            self._trace_seq += 1
                            self._last_trace = {
                                "id": self._trace_seq,
                                "ts": datetime.now(timezone.utc).isoformat(),
                                "simulated": simulated,
                                "entity_id": ctx.get("entity_id"),
                                "nodes": t_nodes,
                                "edges": t_edges,
                            }
                            self._publish_state()
                except asyncio.CancelledError:
                    return

            self._delay_tasks[nid] = self.hass.async_create_task(_delayed())
            return

        elif ntype == "action_debug":
            self._append_log("debug" if not simulated else "sim", f"[{cfg.get('label') or 'Debug'}] {ctx.get('entity_id')} = {ctx.get('state')}", ctx)

        elif ntype == "action_notify_snap":
            title = _render_template(cfg.get("title") or "Bambu Lab: {{print_name}}", ctx)
            message = _render_template(cfg.get("message") or "Status: {{state}} ({{progress}}%)", ctx)
            target = (cfg.get("notify_service") or "notify.persistent_notification").strip()
            cam = (cfg.get("camera_entity") or (f"camera.{ctx['prefix']}_camera" if ctx.get("prefix") else "")).strip()
            include_snap = bool(cfg.get("include_snapshot", True))
            img_url = ""
            if include_snap and cam and self.hass.states.get(cam):
                snap_file = Path(self.hass.config.path("www")) / "bambuspool_flow_snap.jpg"
                try:
                    await self.hass.services.async_call(
                        "camera",
                        "snapshot",
                        {"entity_id": cam, "filename": str(snap_file)},
                        blocking=True,
                    )
                    img_url = "/local/bambuspool_flow_snap.jpg"
                except Exception as err:
                    self._append_log("warn", f"Snapshot failed ({cam}): {err}", None)
            domain_svc = target.split(".", 1)
            svc_domain = domain_svc[0] if len(domain_svc) == 2 else "notify"
            svc_name = domain_svc[1] if len(domain_svc) == 2 else target
            svc_data: dict[str, Any] = {"title": title, "message": message}
            if img_url and svc_name != "persistent_notification":
                svc_data["data"] = {"image": img_url}
            if not simulated or cfg.get("run_on_sim"):
                try:
                    if svc_name == "persistent_notification":
                        pn_msg = f"{message}\n\n![Snapshot]({img_url})" if img_url else message
                        await self.hass.services.async_call(
                            "persistent_notification",
                            "create",
                            {"title": title, "message": pn_msg},
                            blocking=False,
                        )
                    else:
                        await self.hass.services.async_call(svc_domain, svc_name, svc_data, blocking=False)
                except Exception as err:
                    self._append_log("error", f"Notify failed ({target}): {err}", None)
            self._append_log("action" if not simulated else "sim", f"Notify -> {target}: {title} | {message}", {"image": img_url})

        elif ntype == "action_webhook":
            url = (cfg.get("webhook_url") or "").strip()
            msg = _render_template(cfg.get("message") or "**{{print_name}}** — {{state}} ({{progress}}%)", ctx)
            if url and (not simulated or cfg.get("run_on_sim")):
                try:
                    session = async_get_clientsession(self.hass)
                    payload = {"content": msg} if "discord" in url.lower() else {"text": msg}
                    async with session.post(url, json=payload, timeout=10) as resp:
                        if resp.status >= 400:
                            self._append_log("warn", f"Webhook HTTP {resp.status}", None)
                except Exception as err:
                    self._append_log("error", f"Webhook failed: {err}", None)
            self._append_log("action" if not simulated else "sim", f"Webhook -> {msg}", None)

        elif ntype == "action_service":
            svc_full = (cfg.get("service") or "").strip()
            eid = (cfg.get("entity_id") or "").strip()
            if "." in svc_full:
                dom, svc = svc_full.split(".", 1)
                sdata: dict[str, Any] = {}
                if cfg.get("service_data"):
                    try:
                        sdata = json.loads(cfg["service_data"])
                    except Exception:
                        sdata = {}
                if eid:
                    sdata["entity_id"] = eid
                if not simulated or cfg.get("run_on_sim"):
                    try:
                        await self.hass.services.async_call(dom, svc, sdata, blocking=False)
                    except Exception as err:
                        self._append_log("error", f"Service {svc_full} failed: {err}", None)
                self._append_log("action" if not simulated else "sim", f"Service -> {svc_full} ({eid or 'no entity'})", sdata)

        elif ntype == "action_ha_event":
            ev_name = (cfg.get("event_name") or "bambuspool_flow_event").strip()
            ev_data = {"entity_id": ctx.get("entity_id"), "state": ctx.get("state"), "progress": ctx.get("progress"), "print_name": ctx.get("print_name")}
            if not simulated or cfg.get("run_on_sim"):
                self.hass.bus.async_fire(ev_name, ev_data)
            self._append_log("action" if not simulated else "sim", f"HA Event -> {ev_name}", ev_data)

        for ed in self._outgoing_edges(nid, handle=handle_filter):
            eid = ed.get("id")
            if eid and eid not in trace_edges:
                trace_edges.append(eid)
            target = next((n for n in self._nodes if n.get("id") == ed.get("target")), None)
            if target:
                await self._run_node(target, ctx, trace_nodes, trace_edges, simulated=simulated)
