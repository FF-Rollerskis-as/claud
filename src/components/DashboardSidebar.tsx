import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  UserCircle2,
  Bot,
  PlusCircle,
  Plug,
  LineChart,
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "../lib/cn";
import Wordmark from "./Wordmark";

const navItems = [
  { to: "/dashboard", label: "Apex Hub", icon: LayoutGrid, end: true },
  { to: "/dashboard/founder-mirror", label: "Founder Mirror", icon: UserCircle2 },
  { to: "/dashboard/agents", label: "Agent Gallery", icon: Bot },
  { to: "/dashboard/agents/spawn", label: "Spawn Agent", icon: PlusCircle },
  { to: "/dashboard/integrations", label: "Integrations", icon: Plug },
  { to: "/dashboard/analytics", label: "Analytics", icon: LineChart },
  { to: "/dashboard/settings", label: "Settings", icon: SettingsIcon },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export default function DashboardSidebar({ collapsed, onToggle }: Props) {
  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-white/[0.06] bg-ink-1/70 backdrop-blur-xl transition-[width] duration-300",
        collapsed ? "w-[68px]" : "w-[244px]",
      )}
    >
      <div className="flex h-16 items-center border-b border-white/[0.06] px-4">
        <Wordmark compact={collapsed} />
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-flag-red/10 text-flag-red border border-flag-red/30"
                  : "text-fog-2 hover:bg-white/[0.04] hover:text-fog-1 border border-transparent",
                collapsed && "justify-center px-0",
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
                {isActive && !collapsed && (
                  <span className="absolute -left-3 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-flag-red" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-3">
        <button
          type="button"
          onClick={onToggle}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-fog-2 transition-colors hover:bg-white/[0.04] hover:text-fog-1",
            collapsed && "justify-center px-0",
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span>Collapse</span>}
        </button>
        {!collapsed && (
          <div className="mt-3 rounded-xl border border-white/[0.06] bg-ink-0/40 p-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-flag-red to-flag-navy" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-fog-1">Henrik G.L.</p>
                <p className="truncate text-xs text-fog-3">FF Rollerskis · Founder</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
