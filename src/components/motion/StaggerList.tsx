"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface StaggerListProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  as?: "ul" | "ol" | "div";
}

/** List container that reveals children one by one. */
export function StaggerList({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.1,
  as: Tag = "ul",
}: StaggerListProps) {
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

interface StaggerListItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  as?: "li" | "div";
}

export function StaggerListItem({
  children,
  className,
  distance = 24,
  as: Tag = "li",
}: StaggerListItemProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[Tag] as React.ElementType;
  const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

  if (reduce) {
    const StaticTag = Tag;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
    >
      {children}
    </MotionTag>
  );
}
