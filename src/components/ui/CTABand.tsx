"use client";

import { ButtonLink } from "./Button";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { site } from "@/content/site";

interface CTABandProps {
  heading?: React.ReactNode;
  sub?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

/**
 * Full-width closing CTA, a dark "punch" panel with a brutalist headline.
 * Headline wraps freely (no line-mask clipping) and is sized to never overflow.
 */
export function CTABand({
  heading = "Ready when you are.",
  sub = "Tell us what you're protecting. We'll come back with a clear, honest plan and a real person you can call.",
  primaryLabel = "Request a quote",
  primaryHref = "/contact",
}: CTABandProps) {
  return (
    <section className="panel-ink relative overflow-hidden">
      <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage: "url('/images/textures/grain-overlay.svg')",
          backgroundSize: "220px 220px",
        }}
        aria-hidden
      />
      <div className="container-page relative z-10 py-24 md:py-32">
        <EnhancedReveal>
          <h2 className="max-w-[14ch] font-display text-[clamp(1.68rem,6.24vw,4.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.035em] text-bone [overflow-wrap:break-word]">
            {heading}
          </h2>
        </EnhancedReveal>
        <EnhancedReveal delay={0.1}>
          <p className="mt-7 max-w-xl leading-relaxed text-bone-dim">{sub}</p>
        </EnhancedReveal>
        <EnhancedReveal delay={0.18}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5 sm:justify-start">
            <ButtonLink href={primaryHref} variant="signal" size="lg">
              {primaryLabel}
            </ButtonLink>
            <a
              href={site.phone.href}
              className="group inline-flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-bone"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              <span className="text-bone-dim">24/7</span>
              <span className="border-b border-signal/40 pb-0.5 transition-colors group-hover:border-signal">
                {site.phone.display}
              </span>
            </a>
          </div>
        </EnhancedReveal>
      </div>
    </section>
  );
}
