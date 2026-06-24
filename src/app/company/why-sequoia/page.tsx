import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import { pillars } from "@/content/pillars";

export const metadata: Metadata = {
  title: "Why Sequoia",
  description:
    "Why a BC-owned, Kamloops-based security company beats a national vendor for the Interior: local accountability, real response, and sensible technology.",
  alternates: { canonical: "/company/why-sequoia" },
};

export default function WhySequoiaPage() {
  return (
    <>
      <Hero
        eyebrow="Why Sequoia"
        eyebrowIndex={0}
        title="The security partner the Interior actually needs."
        sub="Named after the tree that stands watch for generations, Sequoia exists to be the opposite of a faceless national vendor, local, rooted, and accountable."
        compact
        poster="/images/about/about-story-wide.webp"
        posterAlt=""
        actions={
          <ButtonLink href="/contact" variant="signal" size="lg">
            Work with us
          </ButtonLink>
        }
      />

      {/* THE STORY, light, swiss two-column */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[0.55fr_1.45fr]">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              01, Our story
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.38rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Built to be<br />the other thing.
            </h2>
          </EnhancedReveal>
          <EnhancedReveal
            delay={0.15}
            className="max-w-2xl space-y-6 text-[length:var(--text-step-0)] leading-relaxed text-muted"
          >
            <p>
              The national security giants are built for scale. That scale comes
              with a cost the brochures don&apos;t mention: slow response, rigid
              contracts, and the quiet certainty that no single person is truly
              accountable for your site.
            </p>
            <p>
              We built Sequoia to be the other thing. We&apos;re BC-owned and
              BC-licensed, based in Kamloops, and answerable to the people we
              protect, directly. When something needs attention, you reach a
              person who knows your property, not a ticket queue three provinces
              away.
            </p>
            <p>
              The sequoia is one of the oldest, most resilient living things on
              earth, a canopy that has stood watch over the forest for
              generations. That&apos;s the standard we hold ourselves to: rooted,
              steady, and protective of what matters to you.
            </p>
          </EnhancedReveal>
        </div>
      </section>

      {/* PILLARS, dark punch panel, swiss-grid cells */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page section relative">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              02, What we stand on
            </p>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-bone">
              Three commitments, on every contract.
            </h2>
          </EnhancedReveal>
          <EnhancedStagger className="mt-14 grid border-l border-t border-[var(--line-inv)] md:grid-cols-3">
            {pillars.map((p) => (
              <EnhancedRevealItem
                key={p.index}
                className="group border-b border-r border-[var(--line-inv)] p-8 transition-colors hover:bg-ink-2"
              >
                <div className="flex items-center justify-between">
                  <span className="block h-12 w-12 text-signal">{p.icon}</span>
                  </div>
                <h3 className="mt-6 font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-bone">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{p.body}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      <CTABand />
    </>
  );
}
