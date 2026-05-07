import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Server,
  Sparkles,
  Check,
  Zap,
  Users,
  Slack,
  HeadphonesIcon,
  GraduationCap,
  Rocket,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StatusDot from "../components/StatusDot";
import { agents, integrations } from "../lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Landing() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <div id="top" className="relative bg-ink-0 text-fog-1">
      <Navbar />

      <Hero heroRef={heroRef} heroY={heroY} heroOpacity={heroOpacity} />
      <Architecture />
      <WhatIsIt />
      <HowItWorks />
      <AgentRoles />
      <WhatsIncluded />
      <Security />
      <Pricing />
      <FinalCTA />

      <Footer />
    </div>
  );
}

function Hero({
  heroRef,
  heroY,
  heroOpacity,
}: {
  heroRef: React.RefObject<HTMLElement | null>;
  heroY: MotionValue<number>;
  heroOpacity: MotionValue<number>;
}) {
  return (
    <section ref={heroRef} className="relative overflow-hidden pt-32 pb-section sm:pt-40">
      {/* atmospheric glow */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[700px] w-[1200px] -translate-x-1/2 rounded-full bg-flag-red/[0.18] blur-[120px]" />
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-flag-navy/40 blur-[100px]" />
      </motion.div>
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="container-narrow text-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-ink-1/60 px-4 py-1.5 text-xs"
        >
          <span className="pulse-dot bg-accent-mint">
            <span className="absolute inset-0 rounded-full bg-accent-mint" />
          </span>
          <span className="font-mono uppercase tracking-[0.2em] text-fog-2">
            Founding partner program · 2026
          </span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.05 }}
          className="mt-8 font-display text-display-xl"
        >
          <span className="block text-fog-1">Your rollerski business.</span>
          <span className="block gradient-text">Running on AI. 24/7.</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-fog-2 leading-relaxed"
        >
          FF AI Command is a managed AI platform built around <em className="not-italic text-fog-1">you</em> —
          a digital twin of the founder, plus six AI employees that handle ops, sales, content,
          analytics and customer support while you train.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="#pricing" className="btn-primary">
            Become a founding partner
            <ArrowRight size={16} />
          </a>
          <Link to="/dashboard" className="btn-secondary">
            See it inside
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.25 }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <LiveStrip />
        </motion.div>
      </div>
    </section>
  );
}

function LiveStrip() {
  return (
    <div className="panel rounded-2xl p-1.5">
      <div className="flex flex-col divide-y divide-white/[0.06] sm:flex-row sm:divide-y-0 sm:divide-x">
        {agents.slice(0, 4).map((a) => (
          <div
            key={a.id}
            className="flex flex-1 items-center gap-3 px-5 py-4 text-left"
          >
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ background: `${a.accent}22`, color: a.accent }}
            >
              <a.icon size={16} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-medium text-fog-1">{a.name}</p>
                <StatusDot status={a.status} />
              </div>
              <p className="truncate font-mono text-[11px] uppercase tracking-wider text-fog-3">
                {a.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-y">
      <div className="container-wide">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="max-w-3xl"
        >
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="mt-3 font-display text-display-md text-fog-1">{title}</h2>
          {intro && <p className="mt-5 text-lg text-fog-2 leading-relaxed">{intro}</p>}
        </motion.div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <Section
      eyebrow="The control surface"
      title={<>One brain. <span className="gradient-text-red">Every tool.</span></>}
      intro="FF AI Command sits on top of the systems you already use — Gmail, Calendar, Slack, your CRM, Drive, WhatsApp, Sheets. Your agents read, write, and decide across all of them, with your voice and your guardrails."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {integrations.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            className="panel panel-hover rounded-2xl p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-flag-red/10 text-flag-red">
                <tool.icon size={14} />
              </div>
              <p className="text-sm font-medium text-fog-1">{tool.name}</p>
            </div>
            <p className="mt-3 text-xs text-fog-3">{tool.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function WhatIsIt() {
  return (
    <Section
      id="what"
      eyebrow="What it is"
      title={<>A digital twin of the <span className="gradient-text-red">founder.</span></>}
      intro="Most AI tools give you a chatbot. FF AI Command gives you a COO, an executive assistant, an SDR team, a content engine and a support desk — all trained on your voice, your decisions, your business. They work in the background while you build."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Mirrors you",
            body: "Voice, tone, judgment, escalation rules — captured from real examples and tuned over time. The longer it runs, the more it sounds like you.",
            icon: Sparkles,
          },
          {
            title: "Acts on your behalf",
            body: "Reads inbox, drafts replies, books meetings, runs sequences, updates the CRM, ships small fixes — all inside guardrails you set.",
            icon: Zap,
          },
          {
            title: "Stays under your control",
            body: "Every action is logged, reversible, and either auto-approved or queued for a one-tap sign-off. You're never out of the loop unless you want to be.",
            icon: ShieldCheck,
          },
        ].map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="panel rounded-2xl p-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
              <p.icon size={18} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-fog-1">{p.title}</h3>
            <p className="mt-2 text-sm text-fog-2 leading-relaxed">{p.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Identity",
      body: "Pick a role. Name your agent. Choose its personality from four founder-tested profiles.",
    },
    {
      num: "02",
      title: "Instructions",
      body: "Give it a playbook. Set tone, workflows, escalation triggers and hard guardrails.",
    },
    {
      num: "03",
      title: "Tools",
      body: "Toggle access to Gmail, Calendar, Slack, CRM, Drive, WhatsApp, Sheets — read or write.",
    },
    {
      num: "04",
      title: "Run",
      body: "Deploy. The agent goes live, runs 24/7 and learns from every action you approve.",
    },
  ];

  return (
    <Section
      id="how"
      eyebrow="How it works"
      title={<>Spawn an AI employee in <span className="gradient-text-red">four steps.</span></>}
      intro="No code. No prompt engineering. Four screens, ten minutes, and a new member of your team is online."
    >
      <div className="grid gap-4 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="panel relative overflow-hidden rounded-2xl p-6"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-flag-red">
              Step {s.num}
            </div>
            <h3 className="mt-3 text-2xl font-semibold text-fog-1">{s.title}</h3>
            <p className="mt-3 text-sm text-fog-2 leading-relaxed">{s.body}</p>
            <div className="absolute -right-4 -top-4 font-display text-7xl font-bold text-white/[0.04]">
              {s.num}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function AgentRoles() {
  return (
    <Section
      id="agents"
      eyebrow="Six AI employees"
      title={<>Your team, on day one.</>}
      intro="Every plan ships with these six agents pre-configured for a rollerski company — inbox, data, code, sales, content, and support. Add more whenever you want."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="panel panel-hover group relative overflow-hidden rounded-2xl p-6"
          >
            <div
              className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-10 blur-3xl transition-opacity group-hover:opacity-25"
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
            <div className="mt-5 flex items-baseline gap-2.5">
              <h3 className="text-xl font-semibold text-fog-1">{a.name}</h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-3">
                {a.role}
              </p>
            </div>
            <p className="mt-3 text-sm text-fog-2 leading-relaxed">{a.description}</p>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-5 font-mono text-[11px] uppercase tracking-wider text-fog-3">
              <div>
                <p className="text-fog-1 font-semibold normal-case font-sans text-sm">{a.tasksToday}</p>
                <p>Tasks today</p>
              </div>
              <div>
                <p className="text-fog-1 font-semibold normal-case font-sans text-sm">{a.uptime}</p>
                <p>Uptime</p>
              </div>
              <div>
                <p className="text-fog-1 font-semibold normal-case font-sans text-sm">{a.responseMs}ms</p>
                <p>Response</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function WhatsIncluded() {
  const items = [
    {
      icon: GraduationCap,
      title: "Custom onboarding",
      body: "We sit down with you for two weeks to capture your voice, your decisions, and the patterns of your business.",
    },
    {
      icon: Rocket,
      title: "Done-with-you build out",
      body: "Our team configures every agent, every integration, every guardrail with you in the loop.",
    },
    {
      icon: Slack,
      title: "Private Slack channel",
      body: "Direct line to the build team. Same-day responses. We answer like a co-founder, not a vendor.",
    },
    {
      icon: HeadphonesIcon,
      title: "Full-year support",
      body: "Tuning, retraining, new agents, new integrations — included for the duration of your partnership.",
    },
    {
      icon: Users,
      title: "Founders Community",
      body: "Quarterly retreats and a closed network of founders running their businesses on AI.",
    },
    {
      icon: Sparkles,
      title: "First access",
      body: "New agent types, new model upgrades, new integrations land in your platform first.",
    },
  ];

  return (
    <Section
      eyebrow="What's included"
      title={<>Everything you need to get to <span className="gradient-text-red">autonomous.</span></>}
      intro="This isn't software you buy. It's a partnership — with the build team, the platform, and the other founders running on it."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className="panel rounded-2xl p-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-flag-red/10 text-flag-red">
              <it.icon size={18} />
            </div>
            <h3 className="mt-4 text-base font-semibold text-fog-1">{it.title}</h3>
            <p className="mt-2 text-sm text-fog-2 leading-relaxed">{it.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Security() {
  return (
    <Section
      id="security"
      eyebrow="Security &amp; infrastructure"
      title={<>Private by design. <span className="gradient-text-red">Encrypted by default.</span></>}
      intro="Your platform runs on dedicated, isolated infrastructure — not a multi-tenant SaaS. Your data, your models, your boundary."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { icon: Server, title: "Private encrypted server", body: "A dedicated environment per partner. No shared compute, no shared storage, no shared models." },
          { icon: Lock, title: "AES-256 at rest, TLS 1.3 in transit", body: "Every prompt, every action, every log is encrypted from the moment it lands until it leaves." },
          { icon: ShieldCheck, title: "Per-client isolation", body: "Strict tenant boundary. Your agents never share knowledge with another founder's instance — ever." },
        ].map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="panel rounded-2xl p-7"
          >
            <s.icon size={22} className="text-flag-red" />
            <h3 className="mt-5 text-lg font-semibold text-fog-1">{s.title}</h3>
            <p className="mt-2 text-sm text-fog-2 leading-relaxed">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section-y relative">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[420px] -translate-y-1/2 bg-gradient-to-b from-flag-red/5 via-transparent to-transparent" />
      <div className="container-narrow">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center"
        >
          <p className="eyebrow">Investment</p>
          <h2 className="mt-3 font-display text-display-md text-fog-1">
            Founding partner pricing.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-fog-2 leading-relaxed">
            Limited to ten founders for the inaugural cohort. Locks the price for life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="panel mx-auto mt-12 max-w-2xl rounded-3xl p-1"
        >
          <div className="rounded-[22px] bg-ink-1/80 p-10">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-flag-red">
                Founding partner · 2026
              </p>
              <span className="rounded-full border border-accent-mint/30 bg-accent-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-mint">
                4 of 10 spots left
              </span>
            </div>
            <div className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-7xl font-bold text-fog-1">$25K</span>
              <span className="text-fog-3">/ year, all-inclusive</span>
            </div>
            <ul className="mt-8 space-y-3.5">
              {[
                "Six pre-built AI agents tuned for FF Skis from day one",
                "Founder digital twin built from your voice, decisions, and history",
                "Two-week white-glove onboarding with the build team",
                "Private encrypted infrastructure — yours alone, never shared",
                "Direct Slack channel with the build team for the full year",
                "Quarterly founder retreats and access to the closed community",
                "First access to every new agent, model and integration",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-fog-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-flag-red" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="mailto:henrik@ffskis.com?subject=FF%20AI%20Command%20–%20Founding%20Partner%20Application" className="btn-primary flex-1 justify-center">
                Apply for a spot
                <ArrowRight size={16} />
              </a>
              <a href="#what" className="btn-secondary flex-1 justify-center">
                Read the deep dive
              </a>
            </div>
            <p className="mt-6 font-mono text-center text-[11px] uppercase tracking-[0.18em] text-fog-3">
              Net 30 · Refundable until kickoff · NO + EN ready
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section-y">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-flag-red/30 bg-gradient-to-br from-flag-red/[0.18] via-flag-red/[0.06] to-transparent p-10 text-center sm:p-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-display-md text-fog-1">
              Build the rollerski company that runs without you in the room.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-fog-2 leading-relaxed">
              Your AI workforce, your voice, your business — quietly winning while you focus on
              what only you can do.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#pricing" className="btn-primary">
                Become a founding partner
                <ArrowRight size={16} />
              </a>
              <Link to="/dashboard" className="btn-secondary">
                Tour the platform
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
