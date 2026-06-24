"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Wraps a button/link to add a subtle gleam sweep.
 * The child must accept className and be positioned relative.
 */
export function CTAShimmer({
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
    <span className={cn("relative inline-flex", className)}>
      {children}
      {active && !reduce && (
        <span
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          aria-hidden
        >
          <span className="cta-shimmer absolute inset-0" />
        </span>
      )}
    </span>
  );
}
