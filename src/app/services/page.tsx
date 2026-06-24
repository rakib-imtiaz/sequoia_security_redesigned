import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import {
  EnhancedReveal,
} from "@/components/motion/EnhancedReveal";
import {
  protectiveServices,
  technologyServices,
  familyMeta,
  services,
  type Service,
} from "@/content/services";

export const metadata: Metadata = {
  title: "Security Services, Guarding & Technology",
  description:
    "Eleven security services across two families, protective guarding and integrated security technology, for Kamloops and the BC Interior.",
  alternates: { canonical: "/services" },
};

const marqueeItems = [
  "Guard Services",
  "Mobile Patrol",
  "Loss Prevention",
  "Event Security",
  "24/7 Monitoring",
  "Access Control",
  "Video Surveillance",
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow="Security Services"
        eyebrowIndex={0}
        title={
          <>
            People on the ground.
            <br />
            Technology that backs them up.
          </>
        }
        sub="We cover both halves of security, trained, licensed officers and the integrated systems that support them, so you don't have to stitch together vendors."
        poster="/images/services/services-overview-wide.webp"
        posterAlt=""
        actions={
          <ButtonLink href="/industries" variant="light" size="lg" shimmer={false}>
            By Industry
          </ButtonLink>
        }
      />

      {/* RED TICKER BAND */}
      <div className="overflow-hidden border-y border-ink bg-signal py-3 font-display text-[clamp(0.91rem,2.34vw,1.47rem)] font-extrabold uppercase tracking-[0.02em] text-paper">
        <ScrollVelocity text={marqueeItems} baseVelocity={1.5} steady />
      </div>

      {/* FAMILY A, PROTECTIVE */}
      <section className="section">
        <div className="container-page flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            label={familyMeta.protective.eyebrow}
            title={familyMeta.protective.label}
            intro={familyMeta.protective.blurb}
          />
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
            {protectiveServices.length} capabilities
          </span>
        </div>
        <ServiceRows items={protectiveServices} />
      </section>

      {/* FAMILY B, TECHNOLOGY */}
      <section className="section border-t border-ink bg-paper-2">
        <div className="container-page flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            label={familyMeta.technology.eyebrow}
            title={familyMeta.technology.label}
            intro={familyMeta.technology.blurb}
          />
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
            {technologyServices.length} capabilities
          </span>
        </div>
        <ServiceRows items={technologyServices} />
      </section>

      {/* TOTAL STRIP, dark punch panel for rhythm */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative section">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              One local partner
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.4rem,3.9vw,2.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-bone">
              {services.length} services.
              <br />
              Two families. No&nbsp;vendor maze.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-bone-dim">
              Protective guarding and security technology under one roof, specified
              honestly around what your site actually needs, watched by real people.
            </p>
          </EnhancedReveal>
        </div>
      </section>

      <CTABand
        heading={
          <>
            Not sure which
            <br />
            you need?
          </>
        }
        sub="Tell us what you're protecting and we'll recommend the right mix, no upsell, no jargon."
      />
    </>
  );
}

/* Expandable hairline service rows, the home-page service list pattern. */
function ServiceRows({ items }: { items: Service[] }) {
  return (
    <div className="container-page mt-12 border-t border-ink">
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="group relative grid grid-cols-[1fr_auto] items-center gap-4 overflow-hidden border-b border-[var(--line)] py-5 transition-colors hover:bg-ink"
        >
          <span className="relative z-10">
            <span className="block font-display text-[clamp(0.98rem,2.652vw,1.82rem)] font-bold uppercase leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-bone">
              {s.name}
            </span>
            <span className="mt-2 hidden max-h-0 overflow-hidden text-sm text-muted opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-hover:text-bone-dim md:block">
              {s.tagline}
            </span>
          </span>
          <span className="relative z-10 flex items-center gap-4">
            <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-bone-dim sm:inline">
              {s.family === "protective" ? "Protective" : "Technology"}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* Light-section heading, matching the home page. */
function SectionHead({
  label,
  title,
  intro,
}: {
  label: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <EnhancedReveal className="max-w-2xl">
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
        {label}
      </p>
      <h2 className="mt-4 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl leading-relaxed text-muted">{intro}</p>}
    </EnhancedReveal>
  );
}
