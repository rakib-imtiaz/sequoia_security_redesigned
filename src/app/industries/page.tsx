import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Security tailored to the sectors of the BC Interior, healthcare, retail, campus, industrial, government, warehouse, office, and aviation.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Hero
        eyebrow="Industries"
        eyebrowIndex={0}
        title="Different sectors. Different risks. One local partner."
        sub="Healthcare isn't retail; a warehouse isn't a campus. We tailor the approach to what your sector actually faces, and we know the Interior."
        poster="/images/industries/industry-overview-wide.webp"
        posterAlt=""
      />

      {/* INDUSTRIES, photo reveal grid */}
      <section className="section">
        <div className="container-page flex flex-wrap items-end justify-between gap-6">
          <EnhancedReveal className="max-w-2xl">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              Sectors we serve
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Built for the sites you protect
            </h2>
          </EnhancedReveal>
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
            {industries.length} industries
          </span>
        </div>

        <div className="container-page mt-12 grid grid-cols-2 border-l border-t border-[var(--line)] lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden border-b border-r border-[var(--line)] p-5"
            >
              <Image
                src={ind.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover grayscale-[0.35] brightness-[0.82] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent transition-opacity"
                aria-hidden
              />
              <h3 className="relative z-10 mt-1.5 font-display text-[clamp(0.77rem,1.56vw,1.12rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone transition-transform duration-500 group-hover:-translate-y-1">
                {ind.shortName}
              </h3>
              <p className="relative z-10 mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-bone-dim opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                {ind.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CTABand
        heading={
          <>
            We probably
            <br />
            know your sector.
          </>
        }
      />
    </>
  );
}
