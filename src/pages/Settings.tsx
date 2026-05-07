import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Users,
  CreditCard,
  Shield,
  Bell,
  SlidersHorizontal,
  Copy,
  RefreshCw,
} from "lucide-react";
import { cn } from "../lib/cn";

type Tab = "profile" | "team" | "billing" | "security" | "notifications" | "platform";

const tabs: Array<{ id: Tab; label: string; icon: typeof User }> = [
  { id: "profile", label: "Profile", icon: User },
  { id: "team", label: "Team", icon: Users },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "platform", label: "Platform", icon: SlidersHorizontal },
];

export default function Settings() {
  const [tab, setTab] = useState<Tab>("profile");
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <nav className="panel rounded-2xl p-2 self-start">
        <ul className="space-y-1">
          {tabs.map((t) => (
            <li key={t.id}>
              <button
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  tab === t.id
                    ? "bg-flag-red/10 text-flag-red"
                    : "text-fog-2 hover:bg-white/[0.04] hover:text-fog-1",
                )}
              >
                <t.icon size={15} />
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {tab === "profile" && <Profile />}
        {tab === "team" && <Team />}
        {tab === "billing" && <Billing />}
        {tab === "security" && <Security />}
        {tab === "notifications" && <Notifications />}
        {tab === "platform" && <Platform />}
      </motion.div>
    </div>
  );
}

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="panel rounded-2xl p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold text-fog-1">{title}</h3>
      {sub && <p className="mt-1 text-sm text-fog-2">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-[0.18em] text-fog-3">{label}</label>
      <input
        defaultValue={value}
        className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink-0/40 px-4 py-2.5 text-sm text-fog-1 outline-none focus:border-flag-red/50"
      />
    </div>
  );
}

function Profile() {
  return (
    <Card title="Profile" sub="The face you put forward inside the platform.">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-flag-red to-flag-navy" />
        <div>
          <p className="text-sm text-fog-1">Henrik Georg Lindhagen</p>
          <p className="text-xs text-fog-3">henrik@ffskis.com</p>
          <button className="btn-ghost mt-2 px-0">Replace photo</button>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Name" value="Henrik Georg Lindhagen" />
        <Field label="Email" value="henrik@ffskis.com" />
        <Field label="Company" value="FF Rollerskis AS" />
        <Field label="Time zone" value="Europe/Oslo (UTC+1)" />
      </div>
      <div className="mt-6 flex justify-end">
        <button className="btn-primary">Save changes</button>
      </div>
    </Card>
  );
}

function Team() {
  const members = [
    { name: "Henrik G. Lindhagen", email: "henrik@ffskis.com", role: "Owner" },
    { name: "Sigrid Nilsen", email: "sigrid@ffskis.com", role: "Admin" },
    { name: "Build team — FF AI", email: "build@ffskis.com", role: "Operator" },
  ];
  return (
    <Card title="Team" sub="Who has access to your AI Command instance.">
      <div className="overflow-hidden rounded-xl border border-white/[0.06]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {["Member", "Role", "Last active", ""].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.email} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3">
                  <p className="text-fog-1">{m.name}</p>
                  <p className="text-xs text-fog-3">{m.email}</p>
                </td>
                <td className="px-4 py-3 text-fog-2">{m.role}</td>
                <td className="px-4 py-3 text-fog-2">just now</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs text-fog-3 hover:text-fog-1">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex justify-end">
        <button className="btn-primary">+ Invite member</button>
      </div>
    </Card>
  );
}

function Billing() {
  return (
    <Card title="Billing" sub="Founding partner plan · 2026 cohort.">
      <div className="rounded-2xl border border-flag-red/30 bg-flag-red/5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-flag-red">
              Founding Partner
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-fog-1">$25,000 / year</p>
            <p className="mt-1 text-sm text-fog-2">All-inclusive · price locked for life · renews 2027-02-01</p>
          </div>
          <span className="rounded-full border border-accent-mint/30 bg-accent-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-mint">
            Active
          </span>
        </div>
      </div>

      <h4 className="mt-8 font-display text-base font-semibold text-fog-1">Billing history</h4>
      <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.06]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {["Date", "Description", "Amount", "Status", ""].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { d: "2026-02-01", desc: "Founding partner — annual", amt: "$25,000.00", s: "Paid" },
              { d: "2026-02-01", desc: "Onboarding kit", amt: "$0.00", s: "Included" },
            ].map((r, i) => (
              <tr key={i} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-mono text-xs text-fog-2">{r.d}</td>
                <td className="px-4 py-3 text-fog-1">{r.desc}</td>
                <td className="px-4 py-3 text-fog-1">{r.amt}</td>
                <td className="px-4 py-3 text-accent-mint">{r.s}</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs text-flag-red hover:underline">Receipt</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Security() {
  return (
    <Card title="Security" sub="Authentication, keys, sessions.">
      <div className="space-y-5">
        <Toggle
          label="Two-factor authentication"
          desc="Required for all members. Uses TOTP."
          on={true}
        />
        <Toggle
          label="Single sign-on (SSO)"
          desc="SAML 2.0 — bring your own IdP."
          on={false}
        />

        <div>
          <p className="eyebrow mb-3">API keys</p>
          <div className="space-y-2">
            {[
              { label: "Production key", value: "ff_live_••••••••2qX9" },
              { label: "Sandbox key", value: "ff_test_••••••••dM3v" },
            ].map((k) => (
              <div key={k.label} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-ink-0/30 p-3">
                <div>
                  <p className="text-sm text-fog-1">{k.label}</p>
                  <p className="font-mono text-xs text-fog-3">{k.value}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-ghost text-xs">
                    <Copy size={12} /> Copy
                  </button>
                  <button className="btn-ghost text-xs">
                    <RefreshCw size={12} /> Rotate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">Active sessions</p>
          <ul className="space-y-2 text-sm">
            {[
              { device: "MacBook Pro · Oslo, NO", when: "Active now" },
              { device: "iPhone 16 · Oslo, NO", when: "2h ago" },
            ].map((s) => (
              <li key={s.device} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-ink-0/30 p-3">
                <span className="text-fog-1">{s.device}</span>
                <span className="text-xs text-fog-3">{s.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

function Notifications() {
  return (
    <Card title="Notifications" sub="What you want to hear about, and where.">
      <div className="space-y-4">
        <Toggle label="Email" desc="Daily digest, escalations, billing" on={true} />
        <Toggle label="Slack" desc="Real-time pings to #ff-ai-ops" on={true} />
        <Toggle label="In-app" desc="Live activity feed and badges" on={true} />
        <Toggle label="Mobile push" desc="Critical only — pager-style" on={false} />
      </div>
    </Card>
  );
}

function Platform() {
  return (
    <Card title="Platform" sub="Power-user options. Tweak with care.">
      <div className="space-y-4">
        <Toggle
          label="Allow agents to act without approval"
          desc="Auto-approves low-risk actions defined in your guardrails."
          on={true}
        />
        <Toggle
          label="Long-context memory"
          desc="Twin remembers full conversation history across sessions."
          on={true}
        />
        <Toggle
          label="Strict data boundary"
          desc="Block all outbound calls to non-allowlisted domains."
          on={true}
        />
        <Toggle
          label="Beta features"
          desc="Opt in to new agent types and tool integrations early."
          on={true}
        />
      </div>
    </Card>
  );
}

function Toggle({ label, desc, on }: { label: string; desc: string; on: boolean }) {
  const [active, setActive] = useState(on);
  return (
    <button
      type="button"
      onClick={() => setActive((v) => !v)}
      className="flex w-full items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-ink-0/30 p-4 text-left transition-colors hover:border-white/[0.12]"
    >
      <div>
        <p className="text-sm font-medium text-fog-1">{label}</p>
        <p className="mt-1 text-xs text-fog-3">{desc}</p>
      </div>
      <span
        className={cn(
          "relative mt-1 inline-flex h-6 w-11 shrink-0 rounded-full transition-colors",
          active ? "bg-flag-red" : "bg-ink-3",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all",
            active ? "left-[22px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}
