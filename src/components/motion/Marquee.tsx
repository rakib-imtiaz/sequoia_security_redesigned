"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Seamless auto-scroll marquee band (02 §5.2 / kinetic-mono study). Two copies
 * of the content scroll under a clip; a CSS keyframe handles the loop so it
 * stays on the compositor. Pauses when offscreen (IntersectionObserver) and is
 * fully static under prefers-reduced-motion (02 §3).
 */
export function Marquee({
  items,
  speed = 38,
  direction = "left",
  className,
  sep = "·",
  sepClassName = "text-signal/70",
}: {
  items: string[];
  /** seconds per full cycle, higher = slower */
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  sep?: string;
  sepClassName?: string;
}) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const track = (
    <span className="flex shrink-0 items-center" aria-hidden>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6">{it}</span>
          <span className={sepClassName}>{sep}</span>
        </span>
      ))}
    </span>
  );

  if (reduce) {
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        <div className="flex w-full items-center justify-center opacity-80">
          {track}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("group overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max",
          direction === "left" ? "animate-marquee" : "animate-marquee-rev",
        )}
        style={{
          animationDuration: `${speed}s`,
          animationPlayState: visible ? "running" : "paused",
        }}
      >
        {track}
        {track}
      </div>
      {/* readable text for assistive tech / SEO */}
      <span className="sr-only">{items.join(` ${sep} `)}</span>
    </div>
  );
}
