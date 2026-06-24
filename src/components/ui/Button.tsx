import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Variable-brutalist button. Square edges, mono label, a block that
 * fills in on hover. `signal` is the red primary (with a sweeping sheen);
 * `dark` is for placing on light surfaces; `light` is for dark panels.
 */
type Variant = "signal" | "dark" | "light" | "ghost" | "ember" | "mint" | "outline";
type Size = "md" | "lg";

const aliased = (v: Variant): "signal" | "dark" | "light" | "ghost" => {
  if (v === "ember" || v === "mint") return "signal";
  if (v === "outline") return "ghost";
  return v;
};

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden border font-mono text-[0.7rem] uppercase tracking-[0.12em] transition-colors duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

const sizes: Record<Size, string> = {
  md: "px-5 py-3",
  lg: "px-7 py-4 text-[0.74rem]",
};

/* Each variant: resting colors + a ::before fill block (via fill-* classes)
   that translates in on hover, and the hover text color. */
const variants: Record<"signal" | "dark" | "light" | "ghost", string> = {
  signal:
    "border-signal bg-signal text-white [--fill:#fff] hover:text-signal",
  dark:
    "border-ink bg-transparent text-ink [--fill:#0a0a0a] hover:text-paper",
  light:
    "border-bone bg-transparent text-bone [--fill:#f4f4f0] hover:text-ink",
  ghost:
    "border-ink/30 bg-transparent text-ink [--fill:#0a0a0a] hover:text-paper hover:border-ink",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  shimmer?: boolean;
}

function Fill() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 translate-y-full bg-[var(--fill)] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
    />
  );
}

function Sheen() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <span className="cta-shimmer absolute inset-0" />
    </span>
  );
}

export function Button({
  variant = "signal",
  size = "md",
  className,
  children,
  shimmer = true,
  ...rest
}: CommonProps & ComponentProps<"button">) {
  const v = aliased(variant);
  return (
    <button className={cn(base, sizes[size], variants[v], className)} {...rest}>
      {v === "signal" && shimmer && <Sheen />}
      <Fill />
      <span className="relative z-10">{children}</span>
    </button>
  );
}

export function ButtonLink({
  variant = "signal",
  size = "md",
  className,
  children,
  href,
  shimmer = true,
  arrow = false,
  ...rest
}: CommonProps & { arrow?: boolean } & ComponentProps<typeof Link>) {
  const v = aliased(variant);
  return (
    <Link
      href={href}
      className={cn(base, sizes[size], variants[v], className)}
      {...rest}
    >
      {v === "signal" && shimmer && <Sheen />}
      <Fill />
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative z-10 transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </Link>
  );
}
