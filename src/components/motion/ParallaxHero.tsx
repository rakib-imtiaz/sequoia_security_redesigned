"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

interface ParallaxHeroProps {
  children: ReactNode;
  className?: string;
  poster?: ReactNode;
  posterSpeed?: number;
  contentSpeed?: number;
}

/**
 * Hero wrapper that parallaxes a background poster and the content layer.
 * Reduced motion disables the drift.
 */
export function ParallaxHero({
  children,
  className,
  poster,
  posterSpeed = 12,
  contentSpeed = -60,
}: ParallaxHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const posterY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : `${posterSpeed}%`],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : contentSpeed],
  );

  return (
    <section ref={ref} className={className}>
      {poster && (
        <motion.div
          className="absolute inset-0"
          style={{ y: posterY }}
          aria-hidden
        >
          {poster}
        </motion.div>
      )}
      <motion.div style={{ y: contentY }} className="relative z-10 h-full">
        {children}
      </motion.div>
    </section>
  );
}
