"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Slow continuous Ken Burns zoom/pan wrapper. Pauses under reduced motion.
 * Usually wraps a Next/Image with fill + object-cover.
 */
export function KenBurns({
  children,
  className,
  active = true,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
}) {
  const reduce = useReducedMotionSafe();
  return (
    <div
      className={cn(
        "overflow-hidden",
        active && !reduce && "animate-ken-burns",
        className,
      )}
    >
      {children}
    </div>
  );
}
