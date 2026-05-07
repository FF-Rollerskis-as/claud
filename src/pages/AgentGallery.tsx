import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, List, Pause, Play, Trash2, X, Activity, Cog, FileText } from "lucide-react";
import { agents, type Agent } from "../lib/data";
import StatusDot from "../components/StatusDot";
import Sparkline from "../components/Sparkline";
import { cn } from "../lib/cn";

type ViewMode = "grid" | "table";

export default function AgentGallery() {
  const [view, setView] = useState<ViewMode>("grid");
  const [selected, setSelected] = useState<Agent | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-fog-2">
          {agents.length} agents · {agents.filter((a) => a.status === "online").length} online
        </p>
        <div className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-ink-1/60 p-1">
          <button
            onClick={() => setView("grid")}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
              view === "grid" ? "bg-flag-red text-white" : "text-fog-2 hover:text-fog-1",
            )}
          >
            <LayoutGrid size={13} /> Grid
          </button>
          <button
            onClick={() => setView("table")}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
              view === "table" ? "bg-flag-red text-white" : "text-fog-2 hover:text-fog-1",
            )}
          >
            <List size={13} /> Table
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <GridView onSelect={setSelected} />
      ) : (
        <TableView onSelect={setSelected} />
      )}

      <AnimatePresence>
        {selected && <Drawer agent={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}

function GridView({ onSelect }: { onSelect: (a: Agent) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((a, i) => (
        <motion.button
          key={a.id}
          type="button"
          onClick={() => onSelect(a)}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className="panel panel-hover group relative overflow-hidden rounded-2xl p-5 text-left"
        >
          <div
            className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-10 blur-3xl"
            style={{ background: a.accent }}
          />
          <div className="flex items-start justify-between">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: `${a.accent}1F`, color: a.accent }}
            >
              <a.icon size={20} />
            </div>
            <StatusDot status={a.status} withLabel />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-fog-1">{a.name}</h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">{a.role}</p>
          <div className="mt-4">
            <Sparkline data={a.trend} color={a.accent} width={220} height={40} />
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
            <div>
              <p className="text-fog-1 font-semibold">{a.tasksToday}</p>
              <p className="font-mono uppercase tracking-wider text-fog-3 text-[10px]">today</p>
            </div>
            <div>
              <p className="text-fog-1 font-semibold">{a.responseMs}ms</p>
              <p className="font-mono uppercase tracking-wider text-fog-3 text-[10px]">response</p>
            </div>
            <div>
              <p className="text-fog-1 font-semibold">{a.uptime}</p>
              <p className="font-mono uppercase tracking-wider text-fog-3 text-[10px]">uptime</p>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function TableView({ onSelect }: { onSelect: (a: Agent) => void }) {
  return (
    <div className="panel overflow-hidden rounded-2xl">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] text-left">
            {["Agent", "Role", "Status", "Tasks today", "Avg response", "Uptime", "Trend", ""].map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {agents.map((a) => (
            <tr key={a.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{ background: `${a.accent}1F`, color: a.accent }}
                  >
                    <a.icon size={14} />
                  </div>
                  <span className="font-medium text-fog-1">{a.name}</span>
                </div>
              </td>
              <td className="px-4 py-3.5 text-fog-2">{a.role}</td>
              <td className="px-4 py-3.5">
                <StatusDot status={a.status} withLabel />
              </td>
              <td className="px-4 py-3.5 text-fog-1">{a.tasksToday}</td>
              <td className="px-4 py-3.5 text-fog-1">{a.responseMs}ms</td>
              <td className="px-4 py-3.5 text-fog-1">{a.uptime}</td>
              <td className="px-4 py-3.5">
                <Sparkline data={a.trend} color={a.accent} width={80} height={24} />
              </td>
              <td className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => onSelect(a)}
                  className="text-xs font-medium text-flag-red hover:underline"
                >
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Drawer({ agent, onClose }: { agent: Agent; onClose: () => void }) {
  const [tab, setTab] = useState<"overview" | "activity" | "config" | "logs">("overview");
  const tabs = [
    { id: "overview" as const, label: "Overview", icon: FileText },
    { id: "activity" as const, label: "Activity", icon: Activity },
    { id: "config" as const, label: "Config", icon: Cog },
    { id: "logs" as const, label: "Logs", icon: List },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 280 }}
        className="fixed right-0 top-0 z-50 h-screen w-full max-w-lg overflow-y-auto border-l border-white/[0.08] bg-ink-1"
      >
        <div className="flex items-center justify-between border-b border-white/[0.06] p-5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ background: `${agent.accent}1F`, color: agent.accent }}
            >
              <agent.icon size={20} />
            </div>
            <div>
              <p className="text-base font-semibold text-fog-1">{agent.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                {agent.role}
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-fog-2 hover:bg-white/[0.06]">
            <X size={18} />
          </button>
        </div>

        <div className="border-b border-white/[0.06] px-5">
          <div className="flex gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-3 text-xs font-medium transition-colors",
                  tab === t.id ? "text-fog-1" : "text-fog-3 hover:text-fog-1",
                )}
              >
                <t.icon size={13} /> {t.label}
                {tab === t.id && (
                  <motion.span
                    layoutId="drawer-tab"
                    className="absolute -bottom-px left-0 right-0 h-0.5 bg-flag-red"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5">
          {tab === "overview" && (
            <div className="space-y-5">
              <p className="text-sm text-fog-2 leading-relaxed">{agent.description}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Tasks today", value: agent.tasksToday },
                  { label: "Response", value: `${agent.responseMs}ms` },
                  { label: "Uptime", value: agent.uptime },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-white/[0.06] bg-ink-0/40 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-fog-3">{s.label}</p>
                    <p className="mt-1 text-lg font-semibold text-fog-1">{s.value}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="eyebrow">12-hour task volume</p>
                <div className="mt-3">
                  <Sparkline data={agent.trend} color={agent.accent} width={460} height={64} />
                </div>
              </div>
            </div>
          )}
          {tab === "activity" && (
            <ul className="space-y-3">
              {agent.recent.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: agent.accent }} />
                  <div>
                    <p className="text-fog-1">{r}</p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-fog-3">{i + 2}m ago</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {tab === "config" && (
            <div className="space-y-3 text-sm text-fog-2">
              <ConfigRow label="Model" value="claude-opus-4-7" />
              <ConfigRow label="Temperature" value="0.4" />
              <ConfigRow label="Max tokens" value="4096" />
              <ConfigRow label="Tools enabled" value="Gmail · Calendar · Drive · Sheets" />
              <ConfigRow label="Guardrails" value="No external sends without approval" />
              <ConfigRow label="Escalation" value="On legal, refunds &gt; €500, FIS contacts" />
            </div>
          )}
          {tab === "logs" && (
            <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-ink-0/60 p-4 font-mono text-[11px] leading-relaxed text-fog-2">
{`[14:02:11] handle_inbound start id=msg_8421
[14:02:12] classify intent="support"
[14:02:13] retrieve docs=brake-install.pdf
[14:02:14] draft reply tokens=412
[14:02:15] approval auto=true
[14:02:15] send to=lars@xc-skiklubb.no
[14:02:16] handle_inbound complete dur=4.8s ✓`}
            </pre>
          )}
        </div>

        <div className="sticky bottom-0 flex gap-2 border-t border-white/[0.06] bg-ink-1 p-5">
          {agent.status === "online" ? (
            <button className="btn-secondary flex-1 justify-center">
              <Pause size={14} /> Pause
            </button>
          ) : (
            <button className="btn-secondary flex-1 justify-center">
              <Play size={14} /> Resume
            </button>
          )}
          <button className="btn-secondary justify-center !text-flag-red !border-flag-red/30 hover:!bg-flag-red/10">
            <Trash2 size={14} /> Retire
          </button>
        </div>
      </motion.aside>
    </>
  );
}

function ConfigRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] py-2">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fog-3">{label}</span>
      <span className="text-fog-1">{value}</span>
    </div>
  );
}
