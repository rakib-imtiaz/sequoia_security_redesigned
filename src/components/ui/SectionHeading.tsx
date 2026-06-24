import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";

/** Standard section header: mono signal eyebrow + big uppercase Archivo title + optional intro. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  accent = "signal",
  align = "left",
  className,
}: {
  eyebrow: string;
  index?: number;
  title: ReactNode;
  intro?: ReactNode;
  accent?: "signal" | "bone" | "faint" | "ember" | "mint" | "moss";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <EnhancedReveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Eyebrow
        index={index}
        accent={accent}
        className={cn(align === "center" && "justify-center")}
      >
        {eyebrow}
      </Eyebrow>
      <h2 className="mt-4 font-display text-[length:var(--text-step-3)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-[length:var(--text-step-0)] leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </EnhancedReveal>
  );
}
