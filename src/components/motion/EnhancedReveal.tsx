"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface EnhancedRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
  as?: "div" | "section" | "article" | "li" | "span";
}

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Scroll reveal with configurable distance and duration. */
export function EnhancedReveal({
  children,
  className,
  delay = 0,
  distance = 32,
  duration = 0.8,
  as: Tag = "div",
}: EnhancedRevealProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[Tag] as React.ElementType;

  if (reduce) {
    const StaticTag = Tag;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </MotionTag>
  );
}

interface EnhancedStaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  as?: "div" | "ul" | "section";
}

/** Parent wrapper that staggers EnhancedRevealItem children. */
export function EnhancedStagger({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.1,
  as: Tag = "div",
}: EnhancedStaggerProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[Tag] as React.ElementType;

  if (reduce) {
    const StaticTag = Tag;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

export function EnhancedRevealItem({
  children,
  className,
  distance = 32,
  duration = 0.8,
  as: Tag = "div",
}: Omit<EnhancedRevealProps, "delay">) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[Tag] as React.ElementType;

  if (reduce) {
    const StaticTag = Tag;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration, ease },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}
