import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Shared layout for legal / utility documents. Readable measure, clear
 * hierarchy. Content is reviewable boilerplate, the client should have these
 * reviewed by counsel before launch (noted on each page).
 */
export function LegalShell({
  title,
  updated,
  intro,
  headerImage,
  children,
}: {
  title: string;
  updated: string;
  intro?: string;
  /** optional textured banner shown above the title */
  headerImage?: string;
  children: ReactNode;
}) {
  return (
    <>
      {headerImage && (
        <div className="relative h-32 w-full overflow-hidden border-b border-[var(--line)] sm:h-44">
          <Image
            src={headerImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper via-paper/45 to-transparent"
            aria-hidden
          />
        </div>
      )}
      <Breadcrumbs crumbs={[{ name: title, path: "#" }]} />
      <article className="section pt-10">
        <div className="container-page max-w-[70ch]">
          <p className="eyebrow text-signal">Legal</p>
          <h1 className="mt-5 font-display text-[length:var(--text-step-3)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
            Last updated: {updated}
          </p>
          {intro && <p className="mt-8 leading-relaxed text-muted">{intro}</p>}
          <div className="legal-prose mt-8 space-y-6 leading-relaxed text-muted [&_a]:text-signal [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[length:var(--text-step-1)] [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-ink">
            {children}
          </div>
          <p className="mt-14 border border-[var(--line)] bg-paper-2 p-5 text-sm text-muted-soft">
            This document is provided as a reviewable draft and should be confirmed
            by the business owner (and, where appropriate, legal counsel) before
            launch.
          </p>
        </div>
      </article>
    </>
  );
}
