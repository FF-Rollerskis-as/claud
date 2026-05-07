import { cn } from "../lib/cn";

interface Props {
  className?: string;
  compact?: boolean;
}

export default function Wordmark({ className, compact }: Props) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-flag-red text-white font-mono text-[11px] font-bold tracking-tight">
        FF
        <span className="absolute -inset-1 rounded-lg bg-flag-red/30 blur-md -z-10" />
      </span>
      {!compact && (
        <span className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-fog-1">
          FF AI <span className="text-fog-2">Command</span>
        </span>
      )}
    </div>
  );
}
