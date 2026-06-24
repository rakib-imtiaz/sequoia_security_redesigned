import Link from "next/link";
import Image from "next/image";
import { HomeHero } from "@/components/home/HomeHero";
import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { KineticText } from "@/components/motion/KineticText";
import { DataCounter } from "@/components/motion/DataCounter";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import { pillars } from "@/content/pillars";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { site } from "@/content/site";

const marqueeItems = [
  "Guard Services",
  "Mobile Patrol",
  "Loss Prevention",
  "Event Security",
  "24/7 Monitoring",
  "Access Control",
  "Rooted in the Interior",
];

const dataPoints = [
  { value: 11, suffix: "", label: "Integrated service capabilities" },
  { value: 8, suffix: "", label: "Industry specializations served" },
  { value: 24, suffix: "/7", label: "Monitoring & dispatch readiness" },
  { value: 50, suffix: "km", label: "Typical rapid-response radius from Kamloops" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* RED TICKER BAND — React Bits ScrollVelocity (reacts to scroll speed) */}
      <div className="border-y border-ink bg-signal py-3 font-display text-[clamp(0.91rem,2.34vw,1.47rem)] font-extrabold uppercase tracking-[0.02em] text-paper">
        <ScrollVelocity text={marqueeItems} baseVelocity={1.5} steady />
      </div>

      {/* MANIFESTO, dark punch panel with line-mask reveal */}
      <section className="panel-ink relative overflow-hidden">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative section grid gap-y-9 lg:grid-cols-[auto_1fr] lg:gap-x-16">
          {/* label rail */}
          <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
            <span aria-hidden className="h-[3px] w-10 shrink-0 bg-signal lg:mt-2" />
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              [ The Sequoia Standard ]
            </p>
          </div>

          <div>
            <KineticText
              as="h2"
              className="font-display text-[clamp(1.5rem,6vw,3.92rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-bone"
              lines={[
                "Old-growth calm.",
                "Operations-grade precision.",
                <>We don&apos;t promise national scale.</>,
                <>We deliver <span className="text-signal">local accountability</span>, </>,
                "when seconds matter.",
              ]}
            />
            <div className="mt-10 flex flex-col gap-4 border-t border-[var(--line-inv)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-bone-dim">
                No call centres, no regional managers three provinces away, just
                local people answerable to you.
              </p>
              <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                Owner-led &middot; Kamloops, BC
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* THE DIFFERENCE, pillars */}
      <section className="section">
        <div className="container-page">
          <SectionHead
            label="The Sequoia difference"
            title={<>The opposite of<br />big and impersonal.</>}
            intro="The national giants win on scale. They lose on response time, rigid contracts, and the feeling that no one is actually accountable. We built Sequoia to be the other thing: rooted in the Interior, fast, and answerable to you."
          />
          <EnhancedStagger className="mt-14 grid border-l border-t border-[var(--line)] md:grid-cols-3">
            {pillars.map((p) => (
              <EnhancedRevealItem
                key={p.index}
                className="group border-b border-r border-[var(--line)] p-8 transition-colors hover:bg-paper-2"
              >
                <h3 className="font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* SERVICES, expandable rows */}
      <section className="border-t border-ink">
        <div className="container-page flex flex-wrap items-end justify-between gap-6 pt-[clamp(2.1rem,4.68vw,3.5rem)] pb-8">
          <SectionHead
            label="Services"
            title="Protective & technology"
            compact
          />
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
            11 capabilities
          </span>
        </div>
        <div className="border-t border-ink">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-[var(--line)] px-[clamp(18px,4vw,56px)] py-5 transition-colors hover:bg-ink"
            >
              <span className="min-w-0">
                <span className="block font-display text-[clamp(0.945rem,2.652vw,1.82rem)] font-bold uppercase leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-bone">
                  {s.name}
                </span>
                <span className="mt-2 hidden max-h-0 overflow-hidden text-sm text-muted opacity-0 transition-[max-height,opacity,color] duration-500 group-hover:max-h-24 group-hover:opacity-100 group-hover:text-bone-dim md:block">
                  {s.tagline}
                </span>
              </span>
              <span className="flex items-center gap-4">
                <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-bone-dim sm:inline">
                  {s.family === "protective" ? "Protective" : "Technology"}
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="container-page flex justify-center pt-10 pb-10">
          <ButtonLink href="/services" variant="dark">View all services</ButtonLink>
        </div>
      </section>

      {/* INDUSTRIES — React Bits ScrollStack (scroll to stack the cards) */}
      <section className="section border-t border-ink">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead label="Industries" title="Built for the sites you protect" compact />
            <ButtonLink href="/industries" variant="dark" shimmer={false}>
              All industries
            </ButtonLink>
          </div>
          <p className="mt-3 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
            <span aria-hidden className="text-signal">◆</span> Scroll to stack
          </p>
        </div>

        <div className="container-page mt-10">
          <div className="h-[600px] overflow-hidden border border-[var(--line)]">
            <ScrollStack>
              {industries.map((ind) => (
                <ScrollStackItem key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="group relative block h-full w-full panel-ink"
                  >
                    <Image
                      src={ind.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 70vw, 100vw"
                      className="object-cover grayscale-[0.3] brightness-[0.78] transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10"
                      aria-hidden
                    />
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                      <h3 className="font-display text-[clamp(1.4rem,4vw,2.6rem)] font-extrabold uppercase leading-none tracking-[-0.02em] text-bone">
                        {ind.shortName}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-bone-dim">
                        {ind.tagline}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone">
                        View
                      </span>
                    </div>
                  </Link>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </div>
      </section>

      {/* DATA WALL */}
      <section className="section border-t border-ink">
        <div className="container-page">
          <SectionHead label="By the numbers" title="Right-sized. Fully capable." compact />
          <div className="mt-14 grid border-l border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {dataPoints.map((d, i) => (
              <div
                key={d.label}
                className="flex flex-col border-b border-r border-[var(--line)] p-7 lg:p-8"
              >
                <DataCounter
                  value={d.value}
                  suffix={d.suffix}
                  index={i}
                  className="block text-[clamp(2.4rem,5vw,3.6rem)]"
                />
                <span aria-hidden className="mt-4 block h-[3px] w-12 bg-signal" />
                <p className="mt-4 font-mono text-[0.64rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                  {d.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE, dark punch panel */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page section relative grid items-center gap-12 lg:grid-cols-[0.85fr_1fr]">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              Coverage & contact
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.4rem,3.9vw,2.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-bone">
              Kamloops &<br />the Interior
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-bone-dim">
              Based in Kamloops, we serve the Thompson-Nicola region and surrounding
              Interior communities. Local dispatch means faster arrivals and real
              accountability, response targets stated plainly in your agreement.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/service-area" variant="light" shimmer={false}>
                Service area
              </ButtonLink>
            </div>
          </EnhancedReveal>

          <EnhancedReveal delay={0.12}>
            <ul className="divide-y divide-[var(--line-inv)] border-y border-[var(--line-inv)]">
              {[site.serviceArea.primary, ...site.serviceArea.communities].map((c, i) => (
                <li
                  key={c}
                  className="group flex items-center justify-between py-3.5 font-display text-[clamp(0.91rem,2.496vw,1.68rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone transition-colors hover:text-signal"
                >
                  {c}
                  <span className="font-mono text-[0.55rem] tracking-[0.1em] text-signal">
                    {i === 0 ? "HQ" : "PATROL"}
                  </span>
                </li>
              ))}
            </ul>
          </EnhancedReveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}

/* Shared light-section heading used across the home page. */
function SectionHead({
  label,
  title,
  intro,
  compact = false,
}: {
  label: string;
  title: React.ReactNode;
  intro?: string;
  compact?: boolean;
}) {
  return (
    <EnhancedReveal className={compact ? "" : "max-w-3xl"}>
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
