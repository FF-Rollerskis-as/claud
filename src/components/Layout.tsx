import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Bell, Search, Sparkles } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";

const titleMap: Record<string, { title: string; sub: string }> = {
  "/dashboard": { title: "Apex Hub", sub: "Your AI workforce, at a glance." },
  "/dashboard/founder-mirror": {
    title: "Founder Mirror",
    sub: "Configure your digital twin — voice, decisions, knowledge.",
  },
  "/dashboard/agents": {
    title: "Agent Gallery",
    sub: "Every agent. Every metric. Every log.",
  },
  "/dashboard/agents/spawn": {
    title: "Spawn Agent",
    sub: "Identity → Instructions → Tools → Run.",
  },
  "/dashboard/integrations": {
    title: "Integrations",
    sub: "Connect the tools your business already runs on.",
  },
  "/dashboard/analytics": {
    title: "Analytics",
    sub: "Live performance across every agent and channel.",
  },
  "/dashboard/settings": {
    title: "Settings",
    sub: "Profile, team, billing, security and more.",
  },
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  const meta = titleMap[pathname] ?? { title: "Apex Hub", sub: "" };

  return (
    <div className="flex min-h-screen bg-ink-0 text-fog-1">
      <DashboardSidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/[0.06] bg-ink-0/70 px-6 backdrop-blur-xl">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-3">
              FF AI Command
            </p>
            <h1 className="truncate text-base font-semibold text-fog-1">{meta.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-white/[0.08] bg-ink-1/60 px-3 py-1.5 text-sm text-fog-2 w-72">
              <Search size={14} />
              <input
                type="text"
                placeholder="Search agents, tasks, logs…"
                className="w-full bg-transparent outline-none placeholder:text-fog-3"
              />
              <kbd className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-fog-3">
                ⌘K
              </kbd>
            </div>
            <button className="rounded-full p-2 text-fog-2 hover:bg-white/[0.06] hover:text-fog-1" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <Link
              to="/dashboard/agents/spawn"
              className="hidden sm:inline-flex btn-primary py-2 text-xs"
            >
              <Sparkles size={14} />
              Spawn agent
            </Link>
          </div>
        </header>

        <main className="px-6 py-8">
          {meta.sub && (
            <p className="mb-8 max-w-2xl text-sm text-fog-2">{meta.sub}</p>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
