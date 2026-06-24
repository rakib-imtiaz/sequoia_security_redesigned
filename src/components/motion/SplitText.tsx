"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SplitTextProps {
  children: string;
  className?: string;
  lineClassName?: string;
  wordClassName?: string;
  /** "lines" treats the whole string as one mask-revealed block;
   *  "words" splits on whitespace and reveals word-by-word. */
  mode?: "lines" | "words";
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Gate animation on an external flag (hero entrance). Otherwise uses whileInView. */
  start?: boolean;
}

export function SplitText({
  children,
  className,
  lineClassName,
  wordClassName,
  mode = "lines",
  as: Tag = "span",
  delay = 0,
  stagger = 0.05,
  duration = 0.85,
  start,
}: SplitTextProps) {
  const reduce = useReducedMotionSafe();
  const MotionTag = motion[Tag] as React.ElementType;

  const words = useMemo(() => {
    if (mode === "lines") return null;
    return children.split(/(\s+)/);
  }, [children, mode]);

  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  const gated = typeof start === "boolean";

  const parent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: { y: "110%" },
    show: {
      y: "0%",
      transition: { duration, ease },
    },
  };

  if (mode === "lines") {
    return (
      <MotionTag
        className={className}
        variants={parent}
        initial="hidden"
        {...(gated
          ? { animate: start ? "show" : "hidden" }
          : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
      >
        <span className={cn("block overflow-hidden pb-[0.12em]", lineClassName)}>
          <motion.span variants={child} className="block will-change-transform">
            {children}
          </motion.span>
        </span>
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={parent}
      initial="hidden"
      {...(gated
        ? { animate: start ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
    >
      {words?.map((w, i) => {
        if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
        return (
          <span
            key={i}
            className={cn("inline-block overflow-hidden align-baseline", wordClassName)}
            style={{ paddingBottom: "0.06em", marginBottom: "-0.06em" }}
          >
            <motion.span
              variants={child}
              className="inline-block will-change-transform"
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
