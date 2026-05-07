import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Rocket, Sparkles } from "lucide-react";
import { agents, integrations } from "../lib/data";
import { cn } from "../lib/cn";

type Step = 1 | 2 | 3 | 4;

interface Draft {
  type: string;
  name: string;
  personality: string;
  playbook: string;
  tone: string;
  guardrails: string[];
  tools: Record<string, boolean>;
}

const personalities = [
  { id: "warm-direct", name: "Warm &amp; Direct", desc: "Friendly first, no fluff." },
  { id: "analytical", name: "Analytical", desc: "Data-led, precise, methodical." },
  { id: "creative", name: "Creative", desc: "Generative, on-brand, playful." },
  { id: "formal", name: "Formal", desc: "Buttoned-up, B2B, partner-grade." },
];

const tones = ["Match founder", "Punchy", "Empathetic", "Concise"];

const guardOptions = [
  "No external sends without approval",
  "Auto-escalate on refunds &gt; €500",
  "Never share pricing in cold outbound",
  "Always reply in customer's language",
  "Stay within FF brand voice",
];

export default function AgentSpawner() {
  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState<Draft>({
    type: "exec",
    name: "Astrid",
    personality: "warm-direct",
    playbook:
      "Reply within 4 minutes during business hours. Match the customer's language. Always link the brake-install video for any brake question. Escalate to Henrik on partnership inquiries.",
    tone: "Match founder",
    guardrails: [guardOptions[0], guardOptions[3]],
    tools: { gmail: true, calendar: true, drive: true, slack: false, crm: false, whatsapp: false, sheets: false },
  });

  const next = () => setStep((s) => (s < 4 ? ((s + 1) as Step) : s));
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <Stepper current={step} />
        <AnimatePresence mode="wait">
          {step === 1 && <StepIdentity key="1" draft={draft} setDraft={setDraft} />}
          {step === 2 && <StepInstructions key="2" draft={draft} setDraft={setDraft} />}
          {step === 3 && <StepTools key="3" draft={draft} setDraft={setDraft} />}
          {step === 4 && <StepRun key="4" draft={draft} />}
        </AnimatePresence>

        <div className="flex justify-between">
          <button
            onClick={back}
            disabled={step === 1}
            className="btn-secondary disabled:opacity-40 disabled:pointer-events-none"
          >
            <ArrowLeft size={14} /> Back
          </button>
          {step < 4 ? (
            <button onClick={next} className="btn-primary">
              Next step <ArrowRight size={14} />
            </button>
          ) : (
            <button className="btn-primary">
              <Rocket size={14} /> Deploy {draft.name}
            </button>
          )}
        </div>
      </div>

      <Preview draft={draft} step={step} />
    </div>
  );
}

function Stepper({ current }: { current: Step }) {
  const steps = ["Identity", "Instructions", "Tools", "Run"];
  return (
    <div className="panel rounded-2xl p-4">
      <div className="flex items-center gap-2">
        {steps.map((label, i) => {
          const idx = (i + 1) as Step;
          const done = idx < current;
          const active = idx === current;
          return (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-mono font-semibold",
                  done && "border-flag-red bg-flag-red text-white",
                  active && "border-flag-red bg-flag-red/10 text-flag-red",
                  !done && !active && "border-white/[0.10] text-fog-3",
                )}
              >
                {done ? <Check size={14} /> : idx}
              </div>
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.18em]",
                  active ? "text-fog-1" : "text-fog-3",
                )}
              >
                {label}
              </span>
              {i < steps.length - 1 && (
                <div className="ml-2 mr-1 h-px flex-1 bg-white/[0.06]" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const stepAnim = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.25 },
};

function StepIdentity({ draft, setDraft }: { draft: Draft; setDraft: (d: Draft) => void }) {
  return (
    <motion.div {...stepAnim} className="panel rounded-2xl p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold text-fog-1">Choose a role</h3>
      <p className="mt-1 text-sm text-fog-2">Six pre-tuned agent types. You can spawn duplicates of any of them.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setDraft({ ...draft, type: a.id })}
            className={cn(
              "rounded-2xl border p-4 text-left transition-all",
              draft.type === a.id
                ? "border-flag-red bg-flag-red/5 shadow-glow-soft"
                : "border-white/[0.06] bg-ink-0/40 hover:border-white/[0.12]",
            )}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: `${a.accent}1F`, color: a.accent }}
            >
              <a.icon size={16} />
            </div>
            <p className="mt-3 text-sm font-medium text-fog-1">{a.role}</p>
            <p className="mt-1 text-xs text-fog-3 line-clamp-2">{a.description}</p>
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono uppercase tracking-[0.18em] text-fog-3">Agent name</label>
          <input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink-0/40 px-4 py-2.5 text-sm text-fog-1 outline-none focus:border-flag-red/50"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-[0.18em] text-fog-3">Personality</label>
          <select
            value={draft.personality}
            onChange={(e) => setDraft({ ...draft, personality: e.target.value })}
            className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink-0/40 px-4 py-2.5 text-sm text-fog-1 outline-none focus:border-flag-red/50"
          >
            {personalities.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.desc}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
}

function StepInstructions({ draft, setDraft }: { draft: Draft; setDraft: (d: Draft) => void }) {
  return (
    <motion.div {...stepAnim} className="panel rounded-2xl p-6 sm:p-7 space-y-5">
      <div>
        <h3 className="font-display text-xl font-semibold text-fog-1">Write the playbook</h3>
        <p className="mt-1 text-sm text-fog-2">
          What this agent does, how it does it, and when it stops.
        </p>
      </div>
      <textarea
        value={draft.playbook}
        onChange={(e) => setDraft({ ...draft, playbook: e.target.value })}
        rows={6}
        className="w-full rounded-xl border border-white/[0.08] bg-ink-0/40 p-4 text-sm text-fog-1 outline-none focus:border-flag-red/50"
      />

      <div>
        <p className="eyebrow mb-3">Tone</p>
        <div className="flex flex-wrap gap-2">
          {tones.map((t) => (
            <button
              key={t}
              onClick={() => setDraft({ ...draft, tone: t })}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs",
                draft.tone === t
                  ? "border-flag-red bg-flag-red/10 text-flag-red"
                  : "border-white/[0.08] bg-ink-0/40 text-fog-2 hover:text-fog-1",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Guardrails</p>
        <div className="space-y-2">
          {guardOptions.map((g) => (
            <label key={g} className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.06] bg-ink-0/30 p-3 text-sm hover:border-white/[0.12]">
              <input
                type="checkbox"
                checked={draft.guardrails.includes(g)}
                onChange={() => {
                  const has = draft.guardrails.includes(g);
                  setDraft({
                    ...draft,
                    guardrails: has ? draft.guardrails.filter((x) => x !== g) : [...draft.guardrails, g],
                  });
                }}
                className="mt-1 accent-flag-red"
              />
              <span className="text-fog-2" dangerouslySetInnerHTML={{ __html: g }} />
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function StepTools({ draft, setDraft }: { draft: Draft; setDraft: (d: Draft) => void }) {
  return (
    <motion.div {...stepAnim} className="panel rounded-2xl p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold text-fog-1">Pick the tools</h3>
      <p className="mt-1 text-sm text-fog-2">
        Toggle access to each system. Permission level is set per integration in the Integrations Hub.
      </p>
      <div className="mt-5 space-y-2">
        {integrations.map((tool) => {
          const enabled = draft.tools[tool.id] ?? false;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setDraft({ ...draft, tools: { ...draft.tools, [tool.id]: !enabled } })}
              className={cn(
                "flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors",
                enabled
                  ? "border-flag-red/40 bg-flag-red/[0.04]"
                  : "border-white/[0.06] bg-ink-0/30 hover:border-white/[0.12]",
              )}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
                  <tool.icon size={16} />
                </div>
                <div>
                  <p className="text-sm font-medium text-fog-1">{tool.name}</p>
                  <p className="text-xs text-fog-3">{tool.description}</p>
                </div>
              </div>
              <span
                className={cn(
                  "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors",
                  enabled ? "bg-flag-red" : "bg-ink-3",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all",
                    enabled ? "left-[22px]" : "left-0.5",
                  )}
                />
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

function StepRun({ draft }: { draft: Draft }) {
  const role = agents.find((a) => a.id === draft.type);
  const enabledTools = integrations.filter((t) => draft.tools[t.id]);
  return (
    <motion.div {...stepAnim} className="panel rounded-2xl p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-semibold text-fog-1">Ready to deploy</h3>
        <span className="rounded-full border border-accent-mint/30 bg-accent-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-mint">
          All checks passed
        </span>
      </div>
      <p className="mt-1 text-sm text-fog-2">
        Review the configuration and ship it. You can tune anything from the Agent Gallery later.
      </p>

      <div className="mt-6 space-y-3 text-sm">
        <Row label="Agent" value={`${draft.name} — ${role?.role ?? "Custom"}`} />
        <Row label="Personality" value={personalities.find((p) => p.id === draft.personality)?.name ?? "—"} />
        <Row label="Tone" value={draft.tone} />
        <Row label="Guardrails" value={`${draft.guardrails.length} set`} />
        <Row label="Tools" value={enabledTools.length === 0 ? "None" : enabledTools.map((t) => t.name).join(" · ")} />
      </div>

      <div className="mt-7 rounded-2xl border border-flag-red/20 bg-flag-red/5 p-5">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-0.5 text-flag-red" />
          <div>
            <p className="text-sm font-semibold text-fog-1">First run estimate</p>
            <p className="mt-1 text-sm text-fog-2 leading-relaxed">
              Will go live in ~12 seconds. First batch of test inputs runs in the sandbox before
              touching any real data. Approve once and it goes autonomous.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-ink-0/30 px-4 py-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fog-3">{label}</span>
      <span className="text-fog-1">{value}</span>
    </div>
  );
}

function Preview({ draft, step }: { draft: Draft; step: Step }) {
  const role = agents.find((a) => a.id === draft.type);
  const enabled = integrations.filter((t) => draft.tools[t.id]);
  return (
    <div className="lg:sticky lg:top-24 self-start">
      <div className="panel rounded-2xl p-6">
        <p className="eyebrow">Live preview · step {step}/4</p>
        <div className="mt-4 flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: `${role?.accent ?? "#C8102E"}1F`, color: role?.accent ?? "#C8102E" }}
          >
            {role && <role.icon size={20} />}
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold text-fog-1">{draft.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
              {role?.role ?? "Custom"}
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-xs">
          <PreviewRow label="Personality" value={personalities.find((p) => p.id === draft.personality)?.name ?? "—"} />
          <PreviewRow label="Tone" value={draft.tone} />
          <PreviewRow label="Guardrails" value={`${draft.guardrails.length} active`} />
          <PreviewRow label="Tools" value={enabled.length ? enabled.map((t) => t.name).join(", ") : "—"} />
        </dl>
      </div>
    </div>
  );
}

function PreviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] pb-2 last:border-0">
      <span className="font-mono uppercase tracking-wider text-fog-3 shrink-0">{label}</span>
      <span className="text-right text-fog-1">{value}</span>
    </div>
  );
}
