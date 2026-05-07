import type { LucideIcon } from "lucide-react";
import {
  Bot,
  BarChart3,
  Code2,
  Megaphone,
  Sparkles,
  HeadphonesIcon,
  Mail,
  Calendar,
  MessageSquare,
  Database,
  HardDrive,
  Phone,
  Sheet,
} from "lucide-react";

export type AgentStatus = "online" | "busy" | "offline";

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  status: AgentStatus;
  tasksToday: number;
  uptime: string;
  responseMs: number;
  trend: number[];
  recent: string[];
}

export const agents: Agent[] = [
  {
    id: "exec",
    name: "Sarah",
    role: "AI Executive Assistant",
    description:
      "Triages your inbox, manages calendar, drafts replies in your voice. The right hand you never had.",
    icon: Bot,
    accent: "#E11D38",
    status: "online",
    tasksToday: 84,
    uptime: "99.98%",
    responseMs: 740,
    trend: [12, 18, 15, 22, 28, 24, 31, 35, 29, 38, 42, 47],
    recent: [
      "Drafted reply to FIS partnership inquiry",
      "Scheduled call with Birken organizers",
      "Filed 12 vendor quotes into Drive",
    ],
  },
  {
    id: "data",
    name: "Marcus",
    role: "Data Analyst",
    description:
      "Live dashboards, inventory KPIs, seasonal trend forecasts. Knows every spreadsheet you have.",
    icon: BarChart3,
    accent: "#5BC0EB",
    status: "online",
    tasksToday: 31,
    uptime: "99.94%",
    responseMs: 1100,
    trend: [8, 9, 11, 14, 13, 16, 18, 21, 19, 24, 26, 28],
    recent: [
      "Built Q4 sales forecast for skate models",
      "Flagged junior brake stockout risk in week 47",
      "Refreshed dealer-channel attribution report",
    ],
  },
  {
    id: "engineer",
    name: "Alex",
    role: "Software Engineer",
    description:
      "Internal tools, website tweaks, API integrations. Ships small fixes while you sleep.",
    icon: Code2,
    accent: "#3DDC97",
    status: "busy",
    tasksToday: 12,
    uptime: "99.91%",
    responseMs: 2200,
    trend: [3, 4, 6, 5, 7, 6, 9, 10, 8, 11, 12, 14],
    recent: [
      "Pushed checkout copy A/B test to staging",
      "Wired new SKUs into ffskis.no product feed",
      "Fixed Klaviyo webhook retry logic",
    ],
  },
  {
    id: "sdr",
    name: "Nora",
    role: "SDR Team Lead",
    description:
      "Lead gen across ski clubs, dealers, federations and athletes. Books demos, follows up forever.",
    icon: Megaphone,
    accent: "#FFB547",
    status: "online",
    tasksToday: 142,
    uptime: "99.97%",
    responseMs: 620,
    trend: [22, 28, 31, 34, 38, 41, 44, 49, 53, 58, 62, 68],
    recent: [
      "Booked 4 demos with Norwegian club coaches",
      "Sequenced 87 retailers in DACH region",
      "Re-engaged 23 dormant accounts from 2024",
    ],
  },
  {
    id: "content",
    name: "Ella",
    role: "Content Engine",
    description:
      "Social posts, email campaigns, landing pages. Bilingual NO + EN, on-brand every time.",
    icon: Sparkles,
    accent: "#C8102E",
    status: "online",
    tasksToday: 23,
    uptime: "99.99%",
    responseMs: 950,
    trend: [4, 5, 8, 7, 10, 12, 11, 14, 16, 18, 21, 24],
    recent: [
      "Drafted 7-post Instagram launch series",
      "Built abandoned-cart email flow in NO + EN",
      "Wrote dealer onboarding one-pager",
    ],
  },
  {
    id: "support",
    name: "Ingrid",
    role: "Customer Support",
    description:
      "Customer questions in 50+ languages, instant. Escalates only when it matters.",
    icon: HeadphonesIcon,
    accent: "#A78BFA",
    status: "online",
    tasksToday: 218,
    uptime: "99.99%",
    responseMs: 410,
    trend: [44, 51, 58, 62, 67, 71, 78, 82, 89, 94, 102, 108],
    recent: [
      "Resolved 41 wheel-replacement tickets",
      "Walked customer through brake install (live)",
      "Translated FAQ into Swedish + Finnish",
    ],
  },
];

export interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  connected: boolean;
  permission: "Read" | "Write" | "Admin";
  lastSync: string;
}

export const integrations: Integration[] = [
  {
    id: "gmail",
    name: "Gmail",
    category: "Email",
    description: "Inbox triage, drafts, threading.",
    icon: Mail,
    connected: true,
    permission: "Write",
    lastSync: "2m ago",
  },
  {
    id: "calendar",
    name: "Google Calendar",
    category: "Scheduling",
    description: "Meetings, availability, reminders.",
    icon: Calendar,
    connected: true,
    permission: "Write",
    lastSync: "4m ago",
  },
  {
    id: "slack",
    name: "Slack",
    category: "Comms",
    description: "Channel summaries, threaded replies.",
    icon: MessageSquare,
    connected: true,
    permission: "Write",
    lastSync: "just now",
  },
  {
    id: "crm",
    name: "HubSpot CRM",
    category: "Sales",
    description: "Contacts, deals, pipeline updates.",
    icon: Database,
    connected: false,
    permission: "Read",
    lastSync: "—",
  },
  {
    id: "drive",
    name: "Google Drive",
    category: "Storage",
    description: "Files, contracts, brand assets.",
    icon: HardDrive,
    connected: true,
    permission: "Read",
    lastSync: "11m ago",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Comms",
    description: "Customer chat, broadcasts.",
    icon: Phone,
    connected: false,
    permission: "Read",
    lastSync: "—",
  },
  {
    id: "sheets",
    name: "Google Sheets",
    category: "Data",
    description: "Inventory, forecasts, reports.",
    icon: Sheet,
    connected: true,
    permission: "Write",
    lastSync: "1h ago",
  },
];

export const platformStats = [
  { label: "Active Agents", value: 6, suffix: "", trend: "+2 this week" },
  { label: "Tasks Completed", value: 1284, suffix: "", trend: "+18% vs last week" },
  { label: "Hours Saved", value: 312, suffix: "h", trend: "this month" },
  { label: "Response Rate", value: 99.4, suffix: "%", trend: "across all channels" },
];

export const performanceSeries = [
  { day: "Mon", Sarah: 62, Marcus: 28, Nora: 121, Ingrid: 198 },
  { day: "Tue", Sarah: 71, Marcus: 31, Nora: 134, Ingrid: 211 },
  { day: "Wed", Sarah: 68, Marcus: 27, Nora: 128, Ingrid: 224 },
  { day: "Thu", Sarah: 79, Marcus: 35, Nora: 141, Ingrid: 218 },
  { day: "Fri", Sarah: 84, Marcus: 33, Nora: 148, Ingrid: 232 },
  { day: "Sat", Sarah: 41, Marcus: 14, Nora: 78, Ingrid: 102 },
  { day: "Sun", Sarah: 38, Marcus: 11, Nora: 64, Ingrid: 88 },
];

export const taskDistribution = [
  { name: "Customer Support", value: 38, color: "#A78BFA" },
  { name: "Lead Gen / SDR", value: 24, color: "#FFB547" },
  { name: "Exec Assistant", value: 18, color: "#E11D38" },
  { name: "Content", value: 11, color: "#C8102E" },
  { name: "Engineering", value: 5, color: "#3DDC97" },
  { name: "Analytics", value: 4, color: "#5BC0EB" },
];

export const businessKpis = [
  { label: "Conversations", value: "1,284", delta: "+18%", positive: true, spark: [22, 28, 31, 34, 38, 41, 44, 49] },
  { label: "Avg Response", value: "740ms", delta: "−12%", positive: true, spark: [11, 10, 9, 9, 8, 8, 7, 7] },
  { label: "Tasks Completed", value: "8,401", delta: "+22%", positive: true, spark: [12, 18, 22, 28, 34, 41, 47, 53] },
  { label: "Leads Generated", value: "412", delta: "+9%", positive: true, spark: [8, 9, 11, 12, 14, 13, 15, 17] },
  { label: "Issues Resolved", value: "738", delta: "+14%", positive: true, spark: [22, 24, 27, 31, 35, 38, 42, 47] },
  { label: "CSAT", value: "97.8%", delta: "+0.4pp", positive: true, spark: [94, 95, 96, 96, 97, 97, 98, 98] },
];

export const responseTrend = [
  { hour: "00", Sarah: 800, Nora: 720, Ingrid: 480 },
  { hour: "04", Sarah: 740, Nora: 680, Ingrid: 420 },
  { hour: "08", Sarah: 780, Nora: 700, Ingrid: 460 },
  { hour: "12", Sarah: 820, Nora: 740, Ingrid: 510 },
  { hour: "16", Sarah: 760, Nora: 690, Ingrid: 440 },
  { hour: "20", Sarah: 720, Nora: 660, Ingrid: 400 },
];

export const activityFeed = [
  { who: "Ingrid", what: "resolved a brake-install ticket", when: "12s ago", tag: "support" },
  { who: "Nora", what: "booked a demo with NTG Lillehammer coaches", when: "2m ago", tag: "sales" },
  { who: "Sarah", what: "drafted reply to FIS partnership lead", when: "4m ago", tag: "exec" },
  { who: "Ella", what: "published 3 Instagram posts in NO + EN", when: "11m ago", tag: "content" },
  { who: "Marcus", what: "flagged junior brake stockout risk for week 47", when: "18m ago", tag: "data" },
  { who: "Alex", what: "merged checkout copy A/B test", when: "32m ago", tag: "eng" },
  { who: "Ingrid", what: "translated FAQ into Swedish + Finnish", when: "1h ago", tag: "support" },
];
