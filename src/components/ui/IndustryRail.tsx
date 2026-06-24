import Link from "next/link";
import Image from "next/image";
import { industries } from "@/content/industries";

/**
 * Industries as a horizontal scroll-snap rail on mobile, tidy grid on desktop.
 * Mirrors the home-page industries grid: cinematic sector photo, grayscale →
 * color on hover, a dark scrim, and a label that is ALWAYS visible (never
 * hidden behind hover, important for touch).
 */
export function IndustryRail() {
  return (
    <div className="-mx-[max(16px,4vw)] px-[max(16px,4vw)]">
      <ul className="flex snap-x snap-mandatory gap-px overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-0 md:overflow-visible md:border-l md:border-t md:border-[var(--line)] md:pb-0 [&::-webkit-scrollbar]:hidden">
        {industries.map((ind) => (
          <li
            key={ind.slug}
            className="min-w-[78%] snap-start sm:min-w-[42%] md:min-w-0"
          >
            <Link
              href={`/industries/${ind.slug}`}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] p-5 md:rounded-none md:border-b md:border-r md:border-l-0 md:border-t-0"
            >
              <Image
                src={ind.image}
                alt=""
                fill
                sizes="(max-width:768px) 80vw, 25vw"
                className="object-cover grayscale-[0.35] brightness-[0.82] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95 motion-reduce:group-hover:scale-100"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent"
                aria-hidden
              />
              <h3 className="relative z-10 font-display text-[clamp(0.77rem,1.56vw,1.12rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone transition-transform duration-500 group-hover:-translate-y-1">
                {ind.shortName}
              </h3>
              <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone-dim transition-transform duration-[420ms] group-hover:translate-x-0.5">
                View
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
