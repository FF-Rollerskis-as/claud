import { cn } from "../lib/cn";
import type { AgentStatus } from "../lib/data";

const colorMap: Record<AgentStatus, string> = {
  online: "bg-accent-mint",
  busy: "bg-accent-amber",
  offline: "bg-fog-3",
};

const labelMap: Record<AgentStatus, string> = {
  online: "Online",
  busy: "Busy",
  offline: "Offline",
};

interface Props {
  status: AgentStatus;
  withLabel?: boolean;
  className?: string;
}

export default function StatusDot({ status, withLabel, className }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className={cn("pulse-dot", colorMap[status])}>
        <span className={cn("absolute inset-0 rounded-full", colorMap[status])} />
      </span>
      {withLabel && (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-2">
          {labelMap[status]}
        </span>
      )}
    </span>
  );
}
