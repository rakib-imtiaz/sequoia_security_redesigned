"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CountUp } from "./CountUp";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

export interface CycleStatItem {
  value: number;
  label: string;
  suffix?: string;
  durationMs?: number;
}

interface CycleStatProps {
  stats: CycleStatItem[];
  intervalMs?: number;
  className?: string;
}

export function CycleStat({
  stats,
  intervalMs = 5400,
  className,
}: CycleStatProps) {
  const reduce = useReducedMotionSafe();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (stats.length <= 1) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % stats.length), intervalMs);
    return () => clearInterval(id);
  }, [stats.length, intervalMs]);

  const current = stats[idx];
  if (!current) return null;

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="font-display text-[length:var(--text-step-3)] leading-none text-bone">
            <CountUp
              to={current.value}
              suffix={current.suffix}
              durationMs={current.durationMs ?? 1200}
            />
          </div>
          <div className="eyebrow mt-2 text-bone-dim">
            {current.label}
          </div>
        </motion.div>
      </AnimatePresence>

      {stats.length > 1 && (
        <div className="mt-3 flex gap-1.5">
          {stats.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-px transition-all duration-500",
                i === idx ? "w-6 bg-signal" : "w-2 bg-bone/30",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
