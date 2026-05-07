import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  businessKpis,
  performanceSeries,
  taskDistribution,
  responseTrend,
  agents,
} from "../lib/data";
import Sparkline from "../components/Sparkline";

export default function Analytics() {
  return (
    <div className="space-y-6">
      <KpiGrid />
      <div className="grid gap-6 lg:grid-cols-3">
        <PerformanceArea />
        <Distribution />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ResponseLines />
        <BusinessTable />
      </div>
      <SystemHealth />
    </div>
  );
}

function KpiGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {businessKpis.map((k) => {
        const Icon = k.positive ? TrendingUp : TrendingDown;
        return (
          <div key={k.label} className="panel rounded-2xl p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-3">{k.label}</p>
            <p className="mt-3 font-display text-2xl font-bold text-fog-1">{k.value}</p>
            <div className="mt-3 flex items-center justify-between">
              <span
                className={`flex items-center gap-1 text-xs ${
                  k.positive ? "text-accent-mint" : "text-flag-red"
                }`}
              >
                <Icon size={12} /> {k.delta}
              </span>
              <Sparkline data={k.spark} color="#E11D38" width={64} height={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PerformanceArea() {
  return (
    <div className="panel rounded-2xl p-6 lg:col-span-2">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="eyebrow">7-day window</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Tasks per agent</h3>
        </div>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceSeries}>
            <defs>
              {["sarah", "marcus", "nora", "ingrid"].map((id, i) => (
                <linearGradient key={id} id={`g2-${id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={["#E11D38", "#5BC0EB", "#FFB547", "#A78BFA"][i]} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={["#E11D38", "#5BC0EB", "#FFB547", "#A78BFA"][i]} stopOpacity={0} />
                </linearGradient>
              ))}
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
            />
            <Area type="monotone" dataKey="Sarah" stroke="#E11D38" fill="url(#g2-sarah)" strokeWidth={2} />
            <Area type="monotone" dataKey="Marcus" stroke="#5BC0EB" fill="url(#g2-marcus)" strokeWidth={2} />
            <Area type="monotone" dataKey="Nora" stroke="#FFB547" fill="url(#g2-nora)" strokeWidth={2} />
            <Area type="monotone" dataKey="Ingrid" stroke="#A78BFA" fill="url(#g2-ingrid)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Distribution() {
  return (
    <div className="panel rounded-2xl p-6">
      <p className="eyebrow">Task share</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Where the work goes</h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={taskDistribution}
              dataKey="value"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              stroke="none"
            >
              {taskDistribution.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "#13131A",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-4 space-y-2 text-xs">
        {taskDistribution.map((d) => (
          <li key={d.name} className="flex items-center justify-between text-fog-2">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
              {d.name}
            </span>
            <span className="font-mono text-fog-1">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResponseLines() {
  return (
    <div className="panel rounded-2xl p-6">
      <p className="eyebrow">24-hour view</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Response time (ms)</h3>
      <div className="mt-4 h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={responseTrend}>
            <CartesianGrid stroke="#1B1B24" vertical={false} />
            <XAxis dataKey="hour" stroke="#6B6B78" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#6B6B78" fontSize={11} tickLine={false} axisLine={false} width={36} />
            <Tooltip
              contentStyle={{
                background: "#13131A",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Line type="monotone" dataKey="Sarah" stroke="#E11D38" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Nora" stroke="#FFB547" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Ingrid" stroke="#A78BFA" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BusinessTable() {
  return (
    <div className="panel rounded-2xl p-6">
      <p className="eyebrow">Per agent</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">Business impact</h3>
      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {["Agent", "Tasks", "Response", "Trend"].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {agents.map((a) => (
              <tr key={a.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-medium text-fog-1">{a.name}</td>
                <td className="px-4 py-3 text-fog-2">{a.tasksToday}</td>
                <td className="px-4 py-3 text-fog-2">{a.responseMs}ms</td>
                <td className="px-4 py-3">
                  <Sparkline data={a.trend} color={a.accent} width={80} height={24} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SystemHealth() {
  const items = [
    { label: "Inference latency p95", value: "1.2s", ok: true },
    { label: "Sandbox queue depth", value: "0", ok: true },
    { label: "Tool errors (24h)", value: "0", ok: true },
    { label: "Storage usage", value: "47%", ok: true },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => (
        <div key={it.label} className="panel rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-3">{it.label}</p>
          <p className="mt-3 font-display text-xl font-bold text-fog-1">{it.value}</p>
          <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-mint" /> healthy
          </p>
        </div>
      ))}
    </div>
  );
}
