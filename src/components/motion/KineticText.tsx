"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Line-mask headline reveal (02 §4 step 3), ported from the kinetic-mono study
 * (versions/07): each line sits in an `overflow:hidden` box and rises from
 * translateY(108%) → 0 with a staggered delay. Calm, one pass, never bouncy.
 *
 * Pass the headline as an array of lines (each line animates as a unit). Under
 * prefers-reduced-motion it renders plain static text (02 §3).
 *
 *   <KineticText as="h1" lines={["Standing guard", "for what matters."]} />
 */

const lineParent: Variants = {
  hidden: {},
  show: (start = false) => ({
    transition: start
      ? { staggerChildren: 0.09, delayChildren: 0.1 }
      : { staggerChildren: 0.09 },
  }),
};

const lineChild: Variants = {
  hidden: { y: "108%" },
  show: {
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

type Tag = "h1" | "h2" | "h3" | "p" | "div" | "span";

export function KineticText({
  lines,
  as = "h2",
  className,
  lineClassName,
  /** when set, gate the reveal on an external flag (e.g. loader done) instead of in-view */
  start,
}: {
  lines: React.ReactNode[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  start?: boolean;
}) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[as] as React.ElementType;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className}>
        {lines.map((l, i) => (
          <span key={i} className={cn("block", lineClassName)}>
            {l}
          </span>
        ))}
      </Tag>
    );
  }

  const gated = typeof start === "boolean";

  return (
    <MotionTag
      className={className}
      variants={lineParent}
      custom={gated}
      initial="hidden"
      {...(gated
        ? { animate: start ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className={cn("block overflow-hidden pb-[0.12em]", lineClassName)}
        >
          <motion.span variants={lineChild} className="block will-change-transform">
            {l}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/**
 * Scroll-scrubbed horizontal drift, the kinetic-mono `data-kx` signature, used
 * sparingly (one accent word). The element slides left/right by `amp` px as it
 * passes through the viewport. No-op under reduced motion.
 */
export function KineticDrift({
  children,
  amp = 80,
  className,
}: {
  children: React.ReactNode;
  amp?: number;
  className?: string;
}) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [amp, -amp]);

  if (reduce) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      ref={ref}
      style={{ x }}
      className={cn("inline-block will-change-transform", className)}
    >
      {children}
    </motion.span>
  );
}
