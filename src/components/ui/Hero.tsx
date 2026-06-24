"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { VarText } from "@/components/motion/VarText";

interface HeroStat {
  value: string;
  label: string;
}

interface HeroProps {
  eyebrow: string;
  eyebrowIndex?: number;
  title: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  stats?: HeroStat[];
  /** @deprecated accent is always signal */
  accent?: "signal" | "ember" | "mint";
  compact?: boolean;
  /** optional framed poster image */
  poster?: string;
  posterAlt?: string;
}

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Full-bleed page hero: the poster fills the section as a darkened background
 * and the eyebrow / headline / sub / actions / stats sit on top in light type,
 * bottom-left. Scrim keeps text legible over any image; scroll parallax on the
 * background. Pads past the fixed nav. Reduced motion -> static.
 */
export function Hero({
  eyebrow,
  eyebrowIndex,
  title,
  sub,
  actions,
  stats,
  compact = false,
  poster,
  posterAlt = "",
}: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  return (
    <section
      ref={ref}
      className="panel-ink relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden text-bone"
    >
      {/* full-bleed background image */}
      {poster && (
        <motion.div className="absolute inset-0 z-0" style={{ y: imageY }} aria-hidden>
          <Image
            src={poster}
            alt={posterAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center] contrast-[1.05] grayscale-[0.25]"
          />
        </motion.div>
      )}

      {/* legibility scrim: dark at top (nav) + heavier at bottom (text) */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.18) 26%, rgba(10,10,10,0.30) 54%, rgba(10,10,10,0.86) 100%)",
        }}
        aria-hidden
      />
      <div
        className="grid-bg--inv pointer-events-none absolute inset-0 z-[1] opacity-25"
        aria-hidden
      />

      <div
        className={cn(
          "container-page relative z-[2] pt-[clamp(7rem,16vh,11rem)]",
          compact ? "pb-[clamp(2.75rem,7vh,5rem)]" : "pb-[clamp(3rem,9vh,6.5rem)]",
        )}
      >
        {/* eyebrow */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          <Eyebrow index={eyebrowIndex} accent="signal">
            {eyebrow}
          </Eyebrow>
        </motion.div>

        {/* headline */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease }}
        >
          <VarText
            as="h1"
            className="mt-5 max-w-[16ch] text-[clamp(1.95rem,7vw,4.4rem)] uppercase leading-[0.88] tracking-[-0.035em] text-bone [overflow-wrap:break-word] [hyphens:none]"
            from={{ wght: 720, wdth: 84 }}
            to={{ wght: 900, wdth: 92 }}
          >
            {title}
          </VarText>
        </motion.div>

        {sub && (
          <motion.p
            className="mt-6 max-w-xl text-[length:var(--text-step-0)] leading-relaxed text-bone-dim"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
          >
            {sub}
          </motion.p>
        )}

        {actions && (
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 [&>*]:w-full sm:[&>*]:w-auto"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
          >
            {actions}
          </motion.div>
        )}

        {stats && stats.length > 0 && (
          <motion.dl
            className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-[var(--line-inv)] pt-7"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-[length:var(--text-step-2)] font-extrabold uppercase leading-none tracking-[-0.02em] text-bone">
                  {s.value}
                </dt>
                <dd className="eyebrow mt-2 text-bone-dim">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  );
}
