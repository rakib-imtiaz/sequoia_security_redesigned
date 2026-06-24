"use client";

import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Variable-brutalist headline. The Archivo display face has weight + width
 * axes; as the element scrolls through the viewport GSAP scrubs
 * font-variation-settings from light/narrow to heavy/wide, so the type
 * physically thickens as you read past it (versions/19 signature).
 *
 * SSR-safe: renders plain markup at the target weight; the scrub only attaches
 * after mount and is skipped entirely under prefers-reduced-motion.
 */
export function VarText({
  children,
  as: Tag = "span",
  className,
  from = { wght: 120, wdth: 70 },
  to = { wght: 880, wdth: 95 },
  scrub = true,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  from?: { wght: number; wdth: number };
  to?: { wght: number; wdth: number };
  /** true = scrub across the element's pass; false = snap once on enter */
  scrub?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const setVar = (wght: number, wdth: number) => {
        el.style.fontVariationSettings = `'wght' ${Math.round(wght)}, 'wdth' ${Math.round(wdth)}`;
      };
      setVar(from.wght, from.wdth);

      const obj = { wght: from.wght, wdth: from.wdth };
      const anim = gsap.to(obj, {
        wght: to.wght,
        wdth: to.wdth,
        ease: "none",
        onUpdate: () => setVar(obj.wght, obj.wdth),
        scrollTrigger: scrub
          ? { trigger: el, start: "top 90%", end: "bottom 30%", scrub: 0.5 }
          : { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
        duration: scrub ? undefined : 0.8,
      });

      ctx = {
        revert: () => {
          anim.scrollTrigger?.kill();
          anim.kill();
        },
      };
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [from.wght, from.wdth, to.wght, to.wdth, scrub]);

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={cn("font-display", className)}
      style={{ fontVariationSettings: `'wght' ${to.wght}, 'wdth' ${to.wdth}` }}
    >
      {children}
    </Tag>
  );
}
