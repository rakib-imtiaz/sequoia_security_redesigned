"use client";

import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface LivePulseProps {
  className?: string;
  label?: string;
}

/** Red signal dot with expanding rings for 24/7 / live indicators. */
export function LivePulse({ className, label }: LivePulseProps) {
  const reduce = useReducedMotionSafe();
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "relative flex h-2.5 w-2.5",
          !reduce && "live-pulse",
        )}
        aria-hidden
      >
        <span className="absolute inset-0 rounded-full bg-signal" />
      </span>
      {label && (
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-bone-faint">
          {label}
        </span>
      )}
    </span>
  );
}
