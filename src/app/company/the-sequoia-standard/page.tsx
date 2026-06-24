import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import { pillars } from "@/content/pillars";

export const metadata: Metadata = {
  title: "The Sequoia Standard",
  description:
    "The standard we hold every contract to: local accountability, fast response, and trained, modern security, expanded into how we actually operate.",
  alternates: { canonical: "/company/the-sequoia-standard" },
};

export default function SequoiaStandardPage() {
  return (
    <>
      <Hero
        eyebrow="The Sequoia Standard"
        eyebrowIndex={0}
        title="How we hold ourselves accountable."
        sub="Not a values poster. Three commitments you can measure us against, and the way we put each into practice."
        compact
        poster="/images/canopy/canopy-near-ultrawide.png"
        posterAlt=""
        actions={
          <ButtonLink href="/contact" variant="signal" size="lg">
            Hold us to it
          </ButtonLink>
        }
      />

      {/* COMMITMENTS, large swiss-grid rows on light */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              The standard
            </p>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
              03 commitments
            </span>
          </div>
        </div>

        <EnhancedStagger className="container-page mt-12 border-t border-ink">
          {pillars.map((p) => (
            <EnhancedRevealItem
              key={p.index}
              className="grid gap-8 border-b border-[var(--line)] py-12 md:grid-cols-[auto_0.5fr_1fr] md:items-start md:py-16"
            >
              <span className="block h-14 w-14 text-signal">{p.icon}</span>
              <div>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                  Commitment
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.19rem,3.12vw,2.1rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                  {p.title}
                </h2>
              </div>
              <div>
                <p className="font-display text-[length:var(--text-step-1)] font-extrabold uppercase leading-snug tracking-[-0.02em] text-ink">
                  {p.short}
                </p>
                <p className="mt-4 leading-relaxed text-muted">{p.body}</p>
              </div>
            </EnhancedRevealItem>
          ))}
        </EnhancedStagger>
      </section>

      <CTABand heading="That's the standard. Let's apply it to your site." />
    </>
  );
}
