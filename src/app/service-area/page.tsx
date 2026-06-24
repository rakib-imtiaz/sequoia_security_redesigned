import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { CoveragePing } from "@/components/ui/CoveragePing";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Service Area, Kamloops & the BC Interior",
  description:
    "Where Sequoia Security operates: Kamloops and the surrounding BC-Interior communities. Honest coverage, realistic response targets.",
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaPage() {
  return (
    <>
      <Hero
        eyebrow="Service Area"
        eyebrowIndex={0}
        title="Rooted in Kamloops. Covering the Interior."
        sub="We serve the communities we can genuinely reach, and we say so honestly. No fake national footprint, no city pages for places we don't operate."
        compact
        poster="/images/contact/contact-map-backdrop-wide.webp"
        posterAlt=""
        actions={
          <ButtonLink href="/contact" variant="signal" size="lg">
            Check your location
          </ButtonLink>
        }
      />

      {/* COVERAGE, light, communities + ping */}
      <section className="section">
        <div className="container-page grid items-start gap-14 lg:grid-cols-2">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              01, Communities we serve
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.33rem,3.9vw,2.38rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Kamloops and the<br />surrounding region.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Our home base is {site.address.city}, and we work across the
              surrounding BC-Interior communities. If your site sits just outside
              this list, ask us, we&apos;ll tell you honestly whether we can cover
              it well.
            </p>
            <ul className="mt-8 grid grid-cols-2 border-l border-t border-[var(--line)] sm:grid-cols-3">
              {site.serviceArea.communities.map((c) => (
                <li
                  key={c}
                  className="group flex items-center justify-between border-b border-r border-[var(--line)] px-4 py-4 transition-colors hover:bg-paper-2"
                >
                  <span className="font-display text-[length:var(--text-step-0)] font-bold uppercase tracking-[-0.01em] text-ink">
                    {c}
                  </span>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-signal">
                    {c === site.serviceArea.primary ? "HQ" : "PATROL"}
                  </span>
                </li>
              ))}
            </ul>
          </EnhancedReveal>

          <EnhancedReveal delay={0.15}>
            <CoveragePing />
            <div className="mt-6 border border-[var(--line)] bg-paper-2 p-6">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                Response promise
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Because we&apos;re local, we commit to response targets we can
                actually meet, stated plainly in your agreement. Speed is the
                whole reason to choose a regional operator over a national vendor.
              </p>
            </div>
          </EnhancedReveal>
        </div>
      </section>

      <CTABand
        heading="Not sure if we cover your site?"
        sub="Tell us where you are. We'll give you a straight answer."
      />
    </>
  );
}
