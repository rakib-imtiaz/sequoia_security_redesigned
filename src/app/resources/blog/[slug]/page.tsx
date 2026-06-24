import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTABand } from "@/components/ui/CTABand";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { JsonLd, articleSchema } from "@/components/schema/JsonLd";
import { posts, getPost, type Block } from "@/content/blog";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/resources/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/resources/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt },
  };
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "h2")
    return (
      <h2 className="mt-14 font-display text-[length:var(--text-step-2)] font-extrabold uppercase tracking-[-0.02em] text-ink">
        {block.text}
      </h2>
    );
  if (block.type === "ul")
    return (
      <ul className="mt-6 space-y-3.5">
        {block.items.map((it) => (
          <li key={it} className="flex gap-3 text-[length:var(--text-step-0)] leading-[1.7] text-ink/80">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <p className="mt-6 text-[length:var(--text-step-0)] leading-[1.8] text-ink/80">
      {block.text}
    </p>
  );
}

export default async function BlogPostPage({
  params,
}: PageProps<"/resources/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();

  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: p.title,
          description: p.excerpt,
          slug: p.slug,
          datePublished: p.date,
          author: site.name,
        })}
      />

      <Breadcrumbs
        crumbs={[
          { name: "Blog", path: "/resources/blog" },
          { name: p.title, path: `/resources/blog/${p.slug}` },
        ]}
      />

      <article className="section pt-12">
        <div className="container-page max-w-[68ch]">
          <EnhancedReveal>
            <p className="eyebrow text-signal">{p.category}</p>
            <h1 className="mt-5 font-display text-[length:var(--text-step-3)] font-extrabold uppercase tracking-[-0.03em] text-ink">
              {p.title}
            </h1>
            <p className="mt-6 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
              By {site.name} · {formatDate(p.date)} · {p.readMinutes} min read
            </p>
          </EnhancedReveal>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-[var(--line)]">
            <Image
              src={p.image}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 68ch, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-10">
            {p.body.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <div className="container-page mt-20 max-w-[68ch] border-t border-[var(--line)] pt-10">
            <p className="eyebrow text-signal">Keep reading</p>
            <ul className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/resources/blog/${r.slug}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-signal"
                  >
                    <span className="font-display text-[length:var(--text-step-1)] font-bold uppercase leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-signal">
                      {r.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <CTABand />
    </>
  );
}
