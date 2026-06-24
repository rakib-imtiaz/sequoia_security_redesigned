import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { type Service } from "@/content/services";
import { Atmosphere } from "./Atmosphere";

/** Service slugs that have a real cinematic portrait shipped in /public. */
const PHOTO_SLUGS = new Set([
  "guard-services",
  "mobile-patrol",
  "loss-prevention",
  "event-security",
]);

/**
 * Brutalist service tile. Hairline square card with a mono number, an uppercase
 * Archivo name, a family tag, and a red underline/arrow that wipes in on hover.
 * Photo slugs get a deliberately-dark photographic card (grayscale → color on
 * hover, dark scrim, label always visible). The rest fall back to light CSS
 * art via <Atmosphere />. `feature` renders a larger variant.
 */
export function ServiceCard({
  service,
  feature = false,
  className,
}: {
  service: Service;
  feature?: boolean;
  className?: string;
}) {
  const hasPhoto = PHOTO_SLUGS.has(service.slug);
  const familyLabel = service.family === "technology" ? "Technology" : "Protective";

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "img-hover-zoom group relative flex flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        hasPhoto
          ? "panel-ink border-[var(--line-inv)] hover:border-bone/40"
          : "bg-paper-2 border-[var(--line)] hover:border-ink",
        feature ? "min-h-[26rem] p-8" : "min-h-[18rem] p-6",
        className,
      )}
    >
      {/* art layer */}
      <div className="absolute inset-0 -z-0" aria-hidden>
        {hasPhoto ? (
          <>
            <Image
              src={service.image}
              alt=""
              fill
              sizes={
                feature
                  ? "(max-width:768px) 100vw, 66vw"
                  : "(max-width:768px) 100vw, 33vw"
              }
              className="object-cover grayscale-[0.4] brightness-[0.7] transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0 group-hover:brightness-90 motion-reduce:group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" />
          </>
        ) : (
          <Atmosphere accent="signal" intense={feature} />
        )}
      </div>

      {/* family tag, pinned top */}
      <div className="relative z-10 mb-auto flex items-center justify-end">
        <span
          className={cn(
            "font-mono text-[0.58rem] uppercase tracking-[0.16em]",
            hasPhoto ? "text-bone-dim" : "text-muted",
          )}
        >
          {familyLabel}
        </span>
      </div>

      <div className="relative z-10">
        <h3
          className={cn(
            "font-display font-extrabold uppercase tracking-[-0.03em]",
            hasPhoto ? "text-bone" : "text-ink",
            feature
              ? "text-[length:var(--text-step-2)]"
              : "text-[length:var(--text-step-1)]",
          )}
        >
          {service.name}
        </h3>
        <p
          className={cn(
            "mt-2 max-w-md text-sm leading-relaxed",
            hasPhoto ? "text-bone-dim" : "text-muted",
          )}
        >
          {service.tagline}
        </p>
        <span
          className={cn(
            "mt-4 inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em]",
            hasPhoto ? "text-bone-dim" : "text-muted",
          )}
        >
          Explore
          <span
            className={cn(
              "relative inline-block h-px w-8 overflow-hidden",
              hasPhoto ? "bg-bone/30" : "bg-[var(--line)]",
            )}
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
          </span>
        </span>
      </div>
    </Link>
  );
}
