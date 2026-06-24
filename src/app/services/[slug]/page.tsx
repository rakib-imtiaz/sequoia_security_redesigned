import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/ui/Hero";
import { Accordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import {
  JsonLd,
  serviceSchema,
  faqSchema,
} from "@/components/schema/JsonLd";
import { services, getService, hasServicePhoto } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle.replace(" | Sequoia Security", ""),
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const isTech = s.family === "technology";

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, slug: s.slug })} />
      <JsonLd data={faqSchema(s.faqs)} />

      <Hero
        eyebrow={isTech ? "Security Technology" : "Protective Services"}
        title={s.name}
        sub={s.tagline}
        compact
        poster={hasServicePhoto(s.slug) ? s.image : undefined}
        posterAlt=""
        actions={
          <ButtonLink href="/services" variant="light" size="lg" shimmer={false}>
            All Services
          </ButtonLink>
        }
      />

      {/* SUMMARY */}
      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              {isTech ? "Technology" : "Protective"}
            </p>
          </EnhancedReveal>
          <EnhancedReveal delay={0.1} className="max-w-3xl">
            <p className="font-display text-[clamp(1.05rem,2.73vw,1.82rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-ink">
              {s.summary}
            </p>
          </EnhancedReveal>
        </div>
      </section>

      {/* WHAT'S INCLUDED, dark punch panel */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative section grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <EnhancedReveal>
            <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              <span>What&apos;s included</span>
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.26rem,3.12vw,2.1rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-bone">
              Built around your site, not a template.
            </h2>
          </EnhancedReveal>
          <EnhancedStagger className="grid border-l border-t border-[var(--line-inv)] sm:grid-cols-2">
            {s.included.map((item) => (
              <EnhancedRevealItem
                key={item}
                className="group border-b border-r border-[var(--line-inv)] p-6 transition-colors duration-300 hover:bg-paper"
              >
                <p className="mt-3 text-sm leading-relaxed text-bone-dim transition-colors duration-300 group-hover:text-ink">
                  {item}
                </p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section border-t border-ink">
        <div className="container-page">
          <EnhancedReveal className="max-w-2xl">
            <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              <span>How it works</span>
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              A clear path from first call to ongoing reporting.
            </h2>
          </EnhancedReveal>
          <EnhancedStagger
            className={cn(
              "mt-14 grid border-l border-t border-[var(--line)]",
              s.howItWorks.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
            )}
          >
            {s.howItWorks.map((step, i) => (
              <EnhancedRevealItem
                key={step.title}
                className="group border-b border-r border-[var(--line)] p-8 transition-colors hover:bg-paper-2"
              >
                <h3 className="mt-5 font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* WHERE IT FITS */}
      {s.fitsIndustries.length > 0 && (
        <section className="section border-t border-ink bg-paper-2">
          <div className="container-page">
            <EnhancedReveal>
              <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                <span>Where it fits</span>
              </p>
              <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Sectors we deliver this for
              </h2>
            </EnhancedReveal>
            <EnhancedReveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
              {s.fitsIndustries.map((slug) => {
                const ind = getIndustry(slug);
                if (!ind) return null;
                return (
                  <Link
                    key={slug}
                    href={`/industries/${slug}`}
                    className="group inline-flex items-center gap-2 border border-[var(--line)] px-4 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-bone"
                  >
                    {ind.shortName}
                  </Link>
                );
              })}
            </EnhancedReveal>
          </div>
        </section>
      )}

      {/* FAQ */}
      {s.faqs.length > 0 && (
        <section className="section border-t border-ink">
          <div className="container-page max-w-3xl">
            <EnhancedReveal>
              <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                <span>Common questions</span>
              </p>
              <h2 className="mt-5 mb-10 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                {s.name}, answered
              </h2>
            </EnhancedReveal>
            <Accordion items={s.faqs} />
          </div>
        </section>
      )}

      <CTABand heading={`Ready to talk ${s.shortName.toLowerCase()}?`} />
    </>
  );
}
