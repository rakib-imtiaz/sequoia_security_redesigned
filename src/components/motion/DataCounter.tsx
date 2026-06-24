"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Data-wall counter. On enter the number counts up while the variable display
 * weight snaps from hairline to black. A red "signal" fill then RISES from the
 * bottom of the number to the top, staggered by `index` so the wall lights up in
 * sequence. Static (instant, filled) under reduced motion.
 */
export function DataCounter({
  value,
  suffix = "",
  className,
  index = 0,
  duration = 1500,
}: {
  value: number;
  suffix?: string;
  className?: string;
  /** position in the row — drives the sequential rise delay */
  index?: number;
  duration?: number;
}) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!armed) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [armed, reduce, value, duration]);

  const settings = armed ? "'wght' 880, 'wdth' 78" : "'wght' 110, 'wdth' 62";
  // the red fill starts after the count-up is underway, then cascades by index
  const fillDelay = reduce ? 0 : duration * 0.4 + index * 140;

  const numeral = (
    <>
      {display}
      {suffix}
    </>
  );

  return (
    <div
      ref={ref}
      className={cn(
        "relative block font-display tabular-nums leading-[0.82] transition-[font-variation-settings] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        className,
      )}
      style={{ fontVariationSettings: settings }}
    >
      {/* base numeral (ink) */}
      <span className="block text-ink">{numeral}</span>
      {/* red signal fill that rises bottom -> top, staggered by index */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 block text-signal"
        style={{
          clipPath: armed ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
          transition: reduce
            ? "none"
            : `clip-path 560ms cubic-bezier(0.16,1,0.3,1) ${fillDelay}ms`,
        }}
      >
        {numeral}
      </span>
    </div>
  );
}
