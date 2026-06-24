import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { EnhancedStagger, EnhancedRevealItem } from "@/components/motion/EnhancedReveal";
import { posts } from "@/content/blog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog, Local Security Insight",
  description:
    "Original, local articles on security in the BC Interior, licensing, mobile-patrol response, retail loss prevention, and more.",
  alternates: { canonical: "/resources/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <Hero
        eyebrow="Resources / Blog"
        eyebrowIndex={0}
        title="Straight talk on local security."
        sub="Original, regional writing, no scraped filler. Practical reads for anyone responsible for protecting a site in the Interior."
        compact
        poster="/images/motifs/motif-lightshaft-wide.png"
        posterAlt=""
      />

      <section className="section">
        <div className="container-page">
          <EnhancedStagger className="grid border-l border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <EnhancedRevealItem key={p.slug} as="article">
                <Link
                  href={`/resources/blog/${p.slug}`}
                  className="group flex h-full flex-col border-b border-r border-[var(--line)] transition-colors hover:bg-paper-2"
                >
                  <div className="img-hover-zoom relative aspect-[16/9] overflow-hidden border-b border-[var(--line)]">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-0 top-0 bg-signal px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white">
                      {p.category}
                    </span>
                    </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                      {formatDate(p.date)} · {p.readMinutes} min read
                    </p>
                    <h2 className="mt-3 font-display text-[length:var(--text-step-1)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-ink transition-colors group-hover:text-signal">
                      {p.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink">
                      Read
                    </span>
                  </div>
                </Link>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      <CTABand />
    </>
  );
}
