"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** Bottom-of-hero animated scroll cue. Fades on scroll. */
export function ScrollIndicator() {
  const reduce = useReducedMotionSafe();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 280], [1, reduce ? 1 : 0]);

  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      className="absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-bone/60 pointer-events-none bottom-8"
    >
      <div className="eyebrow text-[10px]">Scroll</div>
      <div className="relative h-12 w-px overflow-hidden bg-bone/30">
        <motion.span
          className="absolute inset-x-0 top-0 h-4 origin-top bg-signal"
          animate={reduce ? undefined : { y: ["-100%", "300%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
