import Link from "next/link";
import { JsonLd, breadcrumbSchema } from "@/components/schema/JsonLd";

export interface Crumb {
  name: string;
  path: string;
}

/** Breadcrumb trail + BreadcrumbList JSON-LD for deep pages (01 §6.2/6.4). */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const full: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="container-page pt-28">
      <JsonLd data={breadcrumbSchema(full)} />
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
        {full.map((c, i) => {
          const last = i === full.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span className="text-ink" aria-current="page">
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.path}
                  className="inline-flex items-center py-2 transition-colors hover:text-signal"
                >
                  {c.name}
                </Link>
              )}
              {!last && <span aria-hidden className="text-signal opacity-60">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
