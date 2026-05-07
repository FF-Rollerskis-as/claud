import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Sparkles, Upload, GripVertical, Trash2, Plus } from "lucide-react";

interface VoiceSliders {
  formality: number;
  warmth: number;
  directness: number;
  technical: number;
}

const initialSliders: VoiceSliders = {
  formality: 30,
  warmth: 70,
  directness: 80,
  technical: 60,
};

const initialPriorities = [
  "Customer outcomes — never compromise",
  "Brand integrity — Norwegian, premium, FIS-trust",
  "Founder time — protect from low-leverage tasks",
  "Speed — ship in days, not quarters",
  "Sustainability — long-term wins over short-term spikes",
];

const samplePhrases = [
  "Yo — got a sec?",
  "Quick one:",
  "Honest answer:",
  "Bottom line —",
  "Long story short:",
];

export default function FounderMirror() {
  const [sliders, setSliders] = useState(initialSliders);
  const [priorities, setPriorities] = useState(initialPriorities);
  const [bio, setBio] = useState(
    "Founder and lead designer at FF Rollerskis. Built the world's safest rollerski (FIS-approved). Norwegian. Direct. Allergic to corporate jargon. Loves first-principles thinking and shipping.",
  );

  const healthScore = Math.round(
    (sliders.formality + sliders.warmth + sliders.directness + sliders.technical) / 4 +
      priorities.length * 4,
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Identity bio={bio} setBio={setBio} />
        <VoiceTone sliders={sliders} setSliders={setSliders} />
        <DecisionFramework priorities={priorities} setPriorities={setPriorities} />
        <Knowledge />
      </div>
      <Preview score={healthScore} sliders={sliders} priorities={priorities} />
    </div>
  );
}

function Identity({ bio, setBio }: { bio: string; setBio: (s: string) => void }) {
  return (
    <Card title="Founder identity" eyebrow="Step 1">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" value="Henrik Georg Lindhagen" />
        <Field label="Email" value="henrik@ffskis.com" />
        <Field label="Role" value="Founder &amp; CEO" />
        <Field label="Company" value="FF Rollerskis AS" />
      </div>
      <label className="mt-4 block text-xs font-mono uppercase tracking-[0.18em] text-fog-3">
        Bio
      </label>
      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        rows={4}
        className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink-0/40 p-4 text-sm text-fog-1 outline-none transition-colors focus:border-flag-red/50"
      />
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-[0.18em] text-fog-3">{label}</label>
      <input
        defaultValue={value}
        className="mt-2 w-full rounded-xl border border-white/[0.08] bg-ink-0/40 px-4 py-2.5 text-sm text-fog-1 outline-none transition-colors focus:border-flag-red/50"
      />
    </div>
  );
}

function VoiceTone({
  sliders,
  setSliders,
}: {
  sliders: VoiceSliders;
  setSliders: (v: VoiceSliders) => void;
}) {
  const labels: Record<keyof VoiceSliders, [string, string]> = {
    formality: ["Casual", "Formal"],
    warmth: ["Cool", "Warm"],
    directness: ["Diplomatic", "Direct"],
    technical: ["Plain", "Technical"],
  };
  return (
    <Card title="Voice &amp; tone" eyebrow="Step 2">
      <div className="space-y-5">
        {(Object.keys(sliders) as Array<keyof VoiceSliders>).map((key) => (
          <div key={key}>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-[0.18em] text-fog-3">{key}</span>
              <span className="font-mono text-fog-2">{sliders[key]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={sliders[key]}
              onChange={(e) => setSliders({ ...sliders, [key]: Number(e.target.value) })}
              className="mt-2 w-full accent-flag-red"
            />
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-fog-3">
              <span>{labels[key][0]}</span>
              <span>{labels[key][1]}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-white/[0.06] pt-5">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-fog-3 mb-3">
          Sample phrases
        </p>
        <div className="flex flex-wrap gap-2">
          {samplePhrases.map((p) => (
            <span key={p} className="rounded-full border border-white/[0.08] bg-ink-0/40 px-3 py-1.5 text-xs text-fog-2">
              {p}
            </span>
          ))}
          <button className="rounded-full border border-dashed border-white/[0.12] px-3 py-1.5 text-xs text-fog-3 hover:text-fog-1">
            + Add phrase
          </button>
        </div>
      </div>
    </Card>
  );
}

function DecisionFramework({
  priorities,
  setPriorities,
}: {
  priorities: string[];
  setPriorities: (p: string[]) => void;
}) {
  return (
    <Card title="Decision framework" eyebrow="Step 3">
      <p className="-mt-2 mb-5 text-sm text-fog-2">
        Drag to reorder. The agent breaks ties by going down this list, top to bottom.
      </p>
      <ul className="space-y-2">
        {priorities.map((p, i) => (
          <li
            key={p}
            className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-ink-0/40 p-3"
          >
            <GripVertical size={16} className="text-fog-3 cursor-grab" />
            <span className="font-mono text-xs text-fog-3 w-6">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 text-sm text-fog-1">{p}</span>
            <button
              onClick={() => setPriorities(priorities.filter((_, j) => j !== i))}
              aria-label="Remove priority"
              className="text-fog-3 opacity-0 transition-opacity hover:text-flag-red group-hover:opacity-100"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={() => setPriorities([...priorities, "New priority"])}
        className="mt-3 inline-flex items-center gap-2 rounded-xl border border-dashed border-white/[0.12] px-3 py-2.5 text-xs text-fog-3 hover:text-fog-1"
      >
        <Plus size={14} /> Add priority
      </button>
    </Card>
  );
}

function Knowledge() {
  return (
    <Card title="Knowledge base" eyebrow="Step 4">
      <p className="-mt-2 mb-5 text-sm text-fog-2">
        Drop docs, brand guides, past correspondence. The twin reads them once, references them
        forever.
      </p>
      <div className="rounded-2xl border-2 border-dashed border-white/[0.10] bg-ink-0/30 p-10 text-center">
        <Upload size={20} className="mx-auto text-fog-3" />
        <p className="mt-3 text-sm text-fog-1">
          Drop files here, or{" "}
          <button className="text-flag-red underline-offset-4 hover:underline">browse</button>
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-fog-3">
          PDF · DOCX · MD · TXT — up to 50MB each
        </p>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {[
          "FF Skis · Brand guidelines v3.pdf",
          "Founder voice samples · 2024.zip",
          "Customer support playbook (NO + EN).md",
        ].map((f) => (
          <li key={f} className="flex items-center justify-between rounded-lg bg-ink-0/40 px-3 py-2 text-fog-2">
            <span className="truncate">{f}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-fog-3 shrink-0">indexed</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Preview({
  score,
  sliders,
  priorities,
}: {
  score: number;
  sliders: VoiceSliders;
  priorities: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      className="lg:sticky lg:top-24 self-start space-y-4"
    >
      <div className="panel rounded-2xl p-6">
        <p className="eyebrow">Twin health</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-5xl font-bold text-fog-1">{Math.min(score, 99)}</span>
          <span className="text-fog-3">/ 100</span>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-ink-0/60">
          <div
            className="h-full bg-gradient-to-r from-flag-red to-accent-amber"
            style={{ width: `${Math.min(score, 99)}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-fog-2">
          Strong baseline. Add 2–3 more knowledge docs to push above 90.
        </p>
      </div>

      <div className="panel rounded-2xl p-6">
        <p className="eyebrow mb-4">Live preview</p>
        <div className="space-y-3 text-xs">
          {(Object.keys(sliders) as Array<keyof VoiceSliders>).map((k) => (
            <div key={k} className="flex items-center justify-between">
              <span className="font-mono uppercase tracking-wider text-fog-3">{k}</span>
              <span className="text-fog-1">{sliders[k]}%</span>
            </div>
          ))}
          <div className="border-t border-white/[0.06] pt-3">
            <span className="font-mono uppercase tracking-wider text-fog-3">Priorities</span>
            <p className="mt-1 text-fog-1">{priorities.length} active</p>
          </div>
        </div>
        <button className="btn-primary mt-6 w-full">
          <Save size={14} /> Save twin
        </button>
        <button className="btn-secondary mt-2 w-full">
          <Sparkles size={14} /> Test in chat
        </button>
      </div>
    </motion.div>
  );
}

function Card({
  title,
  eyebrow,
  children,
}: {
  title: React.ReactNode;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="panel rounded-2xl p-6 sm:p-7">
      <div className="mb-5">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h3 className="mt-2 font-display text-xl font-semibold text-fog-1">{title}</h3>
      </div>
      {children}
    </div>
  );
}
