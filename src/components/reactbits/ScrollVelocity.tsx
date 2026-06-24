"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * ScrollVelocity (React Bits, https://reactbits.dev) — a scrolling text band
 * whose speed and direction react to the page's scroll velocity. Adapted to the
 * Sequoia brand (square, mono/display, single red signal) and made
 * reduced-motion safe (renders a static row). Copy-in component per React Bits'
 * distribution model.
 */
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  const mod = (((v - min) % range) + range) % range;
  return mod + min;
}

interface VelocityRowProps {
  children: React.ReactNode;
  baseVelocity: number;
  steady?: boolean;
  className?: string;
}

function VelocityRow({ children, baseVelocity, steady = false, className }: VelocityRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // four copies are rendered; wrap across one copy's width (25%)
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const directionFactor = useRef(1);
  useAnimationFrame((_t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    // steady = constant smooth loop; otherwise speed/flip with scroll velocity
    if (!steady) {
      if (velocityFactor.get() < 0) directionFactor.current = -1;
      else if (velocityFactor.get() > 0) directionFactor.current = 1;
      moveBy += directionFactor.current * moveBy * velocityFactor.get();
    }
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="relative flex flex-nowrap overflow-hidden whitespace-nowrap">
      <motion.div className={cn("flex flex-nowrap whitespace-nowrap", className)} style={{ x }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="flex items-center">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function ScrollVelocity({
  text,
  baseVelocity = 4,
  steady = false,
  className,
  itemClassName,
  sep = "◆",
}: {
  text: string[];
  baseVelocity?: number;
  /** constant smooth loop (no scroll-velocity reaction) */
  steady?: boolean;
  className?: string;
  itemClassName?: string;
  sep?: string;
}) {
  const reduce = useReducedMotionSafe();

  const content = (
    <span className="flex items-center">
      {text.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={cn("px-6", itemClassName)}>{t}</span>
          <span className="px-1 text-paper/70">{sep}</span>
        </span>
      ))}
    </span>
  );

  if (reduce) {
    return (
      <div className={cn("flex justify-center overflow-hidden whitespace-nowrap", className)}>
        {content}
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <VelocityRow baseVelocity={baseVelocity} steady={steady}>{content}</VelocityRow>
      <span className="sr-only">{text.join(` ${sep} `)}</span>
    </div>
  );
}
