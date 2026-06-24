"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { reveal, staggerParent, inViewOnce } from "./variants";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface RevealProps {
  children: ReactNode;
  /** stagger index for sequenced reveals */
  index?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
}

/**
 * Scroll-reveal wrapper. Under prefers-reduced-motion it short-circuits to a
 * plain element with no transform (02 §3), content is fully visible, static.
 */
export function Reveal({ children, index = 0, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[as] as React.ElementType;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      custom={index}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      {children}
    </MotionTag>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
}

/**
 * Parent that staggers <Reveal> children. Pair child items with
 * `variants={reveal}` via <RevealItem> for staggered entrance.
 */
export function RevealGroup({ children, className, as = "div" }: RevealGroupProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[as] as React.ElementType;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      {children}
    </MotionTag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}

/** Child of <RevealGroup>; inherits the parent's stagger timing. */
export function RevealItem({ children, className, as = "div" }: RevealItemProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[as] as React.ElementType;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag className={className} variants={reveal}>
      {children}
    </MotionTag>
  );
}
