import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import { industries, getIndustry } from "@/content/industries";
import { getService } from "@/content/services";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return {
    title: ind.metaTitle.replace(" | Sequoia Security", ""),
    description: ind.metaDescription,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: PageProps<"/industries/[slug]">) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();

  return (
    <>
      <Hero
        eyebrow="Industry"
        title={ind.name}
        sub={ind.tagline}
        compact
        poster={ind.image}
        posterAlt=""
        actions={
          <ButtonLink href="/industries" variant="light" size="lg" shimmer={false}>
            All Industries
          </ButtonLink>
        }
      />

      {/* SUMMARY */}
      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              Overview
            </p>
          </EnhancedReveal>
          <EnhancedReveal delay={0.1} className="max-w-3xl">
            <p className="font-display text-[clamp(1.05rem,2.73vw,1.82rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-ink">
              {ind.summary}
            </p>
          </EnhancedReveal>
        </div>
      </section>

      {/* RISKS WE ADDRESS, dark punch panel */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative section grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <EnhancedReveal>
            <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              <span>Risks we address</span>
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.26rem,3.12vw,2.1rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-bone">
              What tends to go wrong in {ind.shortName.toLowerCase()}.
            </h2>
          </EnhancedReveal>
          <EnhancedStagger className="grid border-l border-t border-[var(--line-inv)] sm:grid-cols-2">
            {ind.risks.map((risk, i) => (
              <EnhancedRevealItem
                key={risk}
                className="group border-b border-r border-[var(--line-inv)] p-6 transition-colors hover:bg-ink-2"
              >
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{risk}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="section border-t border-ink">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <EnhancedReveal>
            <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              <span>Our approach</span>
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              How we secure {ind.shortName.toLowerCase()}.
            </h2>
          </EnhancedReveal>
          <EnhancedReveal delay={0.12} className="max-w-2xl">
            <p className="border-l-2 border-signal pl-6 text-[length:var(--text-step-1)] leading-relaxed text-muted">
              {ind.approach}
            </p>
          </EnhancedReveal>
        </div>
      </section>

      {/* RELATED SERVICES */}
      {ind.relatedServices.length > 0 && (
        <section className="section border-t border-ink bg-paper-2">
          <div className="container-page">
            <EnhancedReveal className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                <span>Services that fit</span>
              </p>
              <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                What we typically deploy here
              </h2>
            </EnhancedReveal>
            <EnhancedStagger className="mt-12 grid border-l border-t border-[var(--line)] sm:grid-cols-3">
              {ind.relatedServices.map((slug) => {
                const svc = getService(slug);
                if (!svc) return null;
                return (
                  <EnhancedRevealItem key={slug}>
                    <Link
                      href={`/services/${slug}`}
                      className="group flex h-full flex-col justify-between border-b border-r border-[var(--line)] p-7 transition-colors hover:bg-ink"
                    >
                      <div>
                        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-signal">
                          {svc.family === "technology" ? "Technology" : "Protective"}
                        </span>
                        <h3 className="mt-4 font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-ink transition-colors group-hover:text-bone">
                          {svc.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted transition-colors group-hover:text-bone-dim">
                          {svc.tagline}
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-bone-dim">
                        Explore
                      </span>
                    </Link>
                  </EnhancedRevealItem>
                );
              })}
            </EnhancedStagger>
          </div>
        </section>
      )}

      <CTABand heading={`Security for ${ind.shortName.toLowerCase()}, done locally.`} />
    </>
  );
}
