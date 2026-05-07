import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, RefreshCw, Settings as SettingsIcon, X, Zap } from "lucide-react";
import { integrations, type Integration } from "../lib/data";
import { cn } from "../lib/cn";

export default function Integrations() {
  const [list, setList] = useState(integrations);
  const [active, setActive] = useState<Integration | null>(null);

  const connect = (id: string) =>
    setList((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, connected: true, lastSync: "just now" } : i,
      ),
    );

  const disconnect = (id: string) =>
    setList((prev) =>
      prev.map((i) => (i.id === id ? { ...i, connected: false, lastSync: "—" } : i)),
    );

  const connectedCount = list.filter((i) => i.connected).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Connected" value={`${connectedCount} / ${list.length}`} accent="text-accent-mint" />
        <Stat label="Last sync" value="just now" accent="text-fog-1" />
        <Stat label="Sync errors (24h)" value="0" accent="text-fog-1" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="panel panel-hover rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
                  <tool.icon size={18} />
                </div>
                <div>
                  <p className="text-base font-semibold text-fog-1">{tool.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                    {tool.category}
                  </p>
                </div>
              </div>
              {tool.connected ? (
                <span className="rounded-full border border-accent-mint/30 bg-accent-mint/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-mint">
                  Connected
                </span>
              ) : (
                <span className="rounded-full border border-white/[0.10] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                  Disconnected
                </span>
              )}
            </div>
            <p className="mt-4 text-sm text-fog-2 leading-relaxed">{tool.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
              <div className="text-xs text-fog-3">
                {tool.connected ? (
                  <>
                    <span className="text-fog-2">{tool.permission}</span> · synced {tool.lastSync}
                  </>
                ) : (
                  "Not connected"
                )}
              </div>
              {tool.connected ? (
                <button
                  onClick={() => setActive(tool)}
                  className="text-xs font-medium text-flag-red hover:underline"
                >
                  Manage →
                </button>
              ) : (
                <button
                  onClick={() => connect(tool.id)}
                  className="rounded-full bg-flag-red px-3 py-1.5 text-xs font-semibold text-white hover:bg-flag-red-bright"
                >
                  Connect
                </button>
              )}
            </div>
          </motion.div>
        ))}

        <button className="panel panel-hover flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-dashed border-white/[0.15] text-fog-3">
            <Plus size={18} />
          </div>
          <p className="mt-2 text-sm font-medium text-fog-1">Add custom integration</p>
          <p className="text-xs text-fog-3">Webhook · custom headers · test &amp; ship</p>
        </button>
      </div>

      <SyncFeed />

      <AnimatePresence>
        {active && <Manage tool={active} onClose={() => setActive(null)} onDisconnect={disconnect} />}
      </AnimatePresence>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="panel rounded-2xl p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-3">{label}</p>
      <p className={cn("mt-3 font-display text-2xl font-bold", accent)}>{value}</p>
    </div>
  );
}

function SyncFeed() {
  const events = [
    { time: "12s ago", tool: "Slack", action: "received message in #ops", ok: true },
    { time: "2m ago", tool: "Gmail", action: "drafted reply to dealer inquiry", ok: true },
    { time: "4m ago", tool: "Calendar", action: "blocked focus time for Henrik", ok: true },
    { time: "11m ago", tool: "Drive", action: "indexed 3 new brand assets", ok: true },
    { time: "32m ago", tool: "Sheets", action: "wrote weekly inventory snapshot", ok: true },
    { time: "1h ago", tool: "Sheets", action: "rate limit retry succeeded after 2 attempts", ok: true },
  ];
  return (
    <div className="panel rounded-2xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="eyebrow">Sync activity</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Recent events</h3>
        </div>
        <button className="btn-ghost">
          <RefreshCw size={13} /> Refresh
        </button>
      </div>
      <div className="overflow-hidden rounded-xl border border-white/[0.06]">
        <table className="w-full text-sm">
          <tbody>
            {events.map((e, i) => (
              <tr key={i} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-fog-3 w-28">
                  {e.time}
                </td>
                <td className="px-4 py-3 text-fog-1 w-32">{e.tool}</td>
                <td className="px-4 py-3 text-fog-2">{e.action}</td>
                <td className="px-4 py-3 text-right">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent-mint">
                    <Check size={12} /> ok
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Manage({
  tool,
  onClose,
  onDisconnect,
}: {
  tool: Integration;
  onClose: () => void;
  onDisconnect: (id: string) => void;
}) {
  const [tab, setTab] = useState<"overview" | "permissions" | "activity" | "settings">("overview");
  const tabs = ["overview", "permissions", "activity", "settings"] as const;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="fixed inset-0 z-50 m-auto h-fit max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.08] bg-ink-1 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
              <tool.icon size={18} />
            </div>
            <div>
              <p className="text-base font-semibold text-fog-1">{tool.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                {tool.category} · {tool.permission} access
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-fog-2 hover:bg-white/[0.06]">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex gap-1 border-b border-white/[0.06]">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative px-3 py-2.5 text-xs font-medium capitalize",
                tab === t ? "text-fog-1" : "text-fog-3 hover:text-fog-1",
              )}
            >
              {t}
              {tab === t && (
                <motion.span
                  layoutId="manage-tab"
                  className="absolute -bottom-px left-0 right-0 h-0.5 bg-flag-red"
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {tab === "overview" && (
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat label="Status" value="Healthy" accent="text-accent-mint" />
              <Stat label="Sync interval" value="2 min" accent="text-fog-1" />
              <Stat label="Volume (24h)" value="1,284" accent="text-fog-1" />
            </div>
          )}
          {tab === "permissions" && (
            <ul className="space-y-2">
              {[
                { label: "Read inbox", on: true },
                { label: "Send on behalf of founder", on: true },
                { label: "Modify labels &amp; folders", on: false },
                { label: "Access attachments", on: true },
              ].map((p) => (
                <li
                  key={p.label}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-ink-0/30 p-3"
                >
                  <span className="text-sm text-fog-1" dangerouslySetInnerHTML={{ __html: p.label }} />
                  <span
                    className={cn(
                      "relative inline-flex h-5 w-9 rounded-full",
                      p.on ? "bg-flag-red" : "bg-ink-3",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all",
                        p.on ? "left-[18px]" : "left-0.5",
                      )}
                    />
                  </span>
                </li>
              ))}
            </ul>
          )}
          {tab === "activity" && (
            <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-ink-0/60 p-4 font-mono text-[11px] leading-relaxed text-fog-2">
{`[14:02:11] sync.start tool=${tool.id}
[14:02:13] fetched 47 new items
[14:02:14] indexed dur=812ms
[14:02:14] sync.complete ✓`}
            </pre>
          )}
          {tab === "settings" && (
            <div className="space-y-3 text-sm">
              <p className="text-fog-2">Disconnecting will stop all agents from reading or writing to this tool.</p>
              <button
                onClick={() => {
                  onDisconnect(tool.id);
                  onClose();
                }}
                className="btn-secondary !text-flag-red !border-flag-red/30 hover:!bg-flag-red/10"
              >
                <Zap size={14} /> Disconnect {tool.name}
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-fog-3">
          <span className="font-mono uppercase tracking-wider">Last sync · {tool.lastSync}</span>
          <button className="btn-ghost">
            <SettingsIcon size={13} /> Advanced
          </button>
        </div>
      </motion.div>
    </>
  );
}
