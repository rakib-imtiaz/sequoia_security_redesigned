import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { LeadForm } from "@/components/ui/LeadForm";
import { CoveragePing } from "@/components/ui/CoveragePing";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { LivePulse } from "@/components/motion/LivePulse";
import { site } from "@/content/site";
import { JsonLd } from "@/components/schema/JsonLd";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Talk to a local, BC-licensed security team in Kamloops. Request a quote, ask a question, or call our 24/7 line.",
  alternates: { canonical: "/contact" },
};

function contactSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Sequoia Security",
    url: `${site.url}/contact`,
    mainEntity: { "@id": `${site.url}/#business` },
  };
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema()} />
      <Hero
        eyebrow="Contact"
        eyebrowIndex={0}
        title="Let's talk about your site."
        sub="Tell us what you're protecting. We'll come back with a clear, honest plan, and you'll be talking to a local team, not a call centre."
        compact
        poster="/images/contact/contact-hero-wide.webp"
        posterAlt=""
      />

      <section className="section">
        <div className="container-page grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          {/* form */}
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              01, Request a quote
            </p>
            <h2 className="mb-8 mt-4 font-display text-[clamp(1.33rem,3.9vw,2.38rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Start here.
            </h2>
            <LeadForm kind="quote" submitLabel="Request a Quote" />
          </EnhancedReveal>

          {/* details */}
          <EnhancedReveal delay={0.15} className="flex flex-col gap-8">
            <div className="border border-[var(--line)] bg-paper-2 p-7">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                Direct lines
              </p>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    24/7 line
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={site.phone.href}
                      className="font-display text-[length:var(--text-step-1)] font-bold uppercase tracking-[-0.01em] text-ink transition-colors hover:text-signal"
                    >
                      {site.phone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-ink transition-colors hover:text-signal"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    Office
                  </dt>
                  <dd className="mt-1 text-muted">
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    Hours
                  </dt>
                  <dd className="mt-1 text-muted">
                    {site.hours.office}
                    <br />
                    <span className="mt-1 inline-flex items-center gap-2 text-ink">
                      <LivePulse /> {site.hours.emergency}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
            <CoveragePing />
          </EnhancedReveal>
        </div>
      </section>
    </>
  );
}
