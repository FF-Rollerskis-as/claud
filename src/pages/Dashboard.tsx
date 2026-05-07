import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Plug, Plus, TrendingUp } from "lucide-react";
import {
  agents,
  platformStats,
  performanceSeries,
  activityFeed,
} from "../lib/data";
import StatusDot from "../components/StatusDot";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <Welcome />
      <KpiRow />
      <AgentGrid />
      <div className="grid gap-6 lg:grid-cols-3">
        <PerformanceCard />
        <ActivityCard />
      </div>
      <QuickActions />
    </div>
  );
}

function Welcome() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-fog-1">
            Hei Henrik. Your AI workforce is running smoothly.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-fog-2 leading-relaxed">
            Six agents online · 1,284 tasks completed in the last 7 days · 0
            critical escalations pending. Everything is green.
          </p>
        </div>
        <div className="hidden sm:flex flex-col items-end gap-2">
          <span className="rounded-full border border-accent-mint/30 bg-accent-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-mint">
            All systems nominal
          </span>
          <p className="font-mono text-[11px] text-fog-3">Last sweep · just now</p>
        </div>
      </div>
    </motion.div>
  );
}

function KpiRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {platformStats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="panel rounded-2xl p-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-3">
            {s.label}
          </p>
          <p className="mt-3 font-display text-3xl font-bold text-fog-1">
            {s.value.toLocaleString()}
            {s.suffix}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-fog-2">
            <TrendingUp size={12} className="text-accent-mint" />
            {s.trend}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function AgentGrid() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="eyebrow">Live agents</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">
            Workforce status
          </h3>
        </div>
        <Link
          to="/dashboard/agents"
          className="text-xs font-medium text-flag-red hover:underline"
        >
          View all →
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="panel panel-hover rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: `${a.accent}1F`, color: a.accent }}
                >
                  <a.icon size={18} />
                </div>
                <div>
                  <p className="font-medium text-fog-1">{a.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                    {a.role}
                  </p>
                </div>
              </div>
              <StatusDot status={a.status} />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-fog-3">
              <span>{a.tasksToday} tasks today</span>
              <span>{a.responseMs}ms avg</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PerformanceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel rounded-2xl p-6 lg:col-span-2"
    >
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="eyebrow">Last 7 days</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">
            Tasks per day
          </h3>
        </div>
      </div>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceSeries}>
            <defs>
              <linearGradient id="g-sarah" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E11D38" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#E11D38" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="g-nora" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFB547" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#FFB547" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="g-ingrid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1B1B24" vertical={false} />
            <XAxis dataKey="day" stroke="#6B6B78" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#6B6B78" fontSize={11} tickLine={false} axisLine={false} width={32} />
            <Tooltip
              contentStyle={{
                background: "#13131A",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: "#E6E6EC" }}
            />
            <Area type="monotone" dataKey="Ingrid" stackId="1" stroke="#A78BFA" fill="url(#g-ingrid)" strokeWidth={2} />
            <Area type="monotone" dataKey="Nora" stackId="1" stroke="#FFB547" fill="url(#g-nora)" strokeWidth={2} />
            <Area type="monotone" dataKey="Sarah" stackId="1" stroke="#E11D38" fill="url(#g-sarah)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

function ActivityCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel rounded-2xl p-6"
    >
      <div className="mb-5">
        <p className="eyebrow">Activity</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Live feed</h3>
      </div>
      <ul className="space-y-3.5">
        {activityFeed.slice(0, 7).map((row, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-flag-red" />
            <div className="min-w-0">
              <p className="text-fog-1">
                <span className="font-medium">{row.who}</span>{" "}
                <span className="text-fog-2">{row.what}</span>
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-fog-3">
                {row.when}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function QuickActions() {
  const items = [
    { to: "/dashboard/agents/spawn", label: "Spawn new agent", icon: Plus, body: "Add a seventh employee in four steps." },
    { to: "/dashboard/integrations", label: "Connect a tool", icon: Plug, body: "Two integrations are still pending." },
    { to: "/dashboard/analytics", label: "Open analytics", icon: TrendingUp, body: "Performance, response times, CSAT trends." },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((it) => (
        <Link
          key={it.to}
          to={it.to}
          className="panel panel-hover group flex items-center justify-between gap-4 rounded-2xl p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
              <it.icon size={18} />
            </div>
            <div>
              <p className="text-sm font-medium text-fog-1">{it.label}</p>
              <p className="text-xs text-fog-3">{it.body}</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-fog-3 transition-transform group-hover:translate-x-1 group-hover:text-flag-red" />
        </Link>
      ))}
    </div>
  );
}
