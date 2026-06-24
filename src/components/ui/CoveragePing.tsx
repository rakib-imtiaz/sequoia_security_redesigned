import { site } from "@/content/site";

/**
 * Coverage "live" motif: a dark square panel with a faint architectural grid,
 * a red center pin emitting expanding ping rings (live-ping keyframe), and the
 * regional communities listed plainly. CSS-only; reduced-motion freezes the
 * rings to a static dot.
 */
export function CoveragePing() {
  const communities = site.serviceArea.communities.slice(0, 8);

  return (
    <div className="panel-ink relative grid aspect-square w-full place-items-center overflow-hidden rounded-[var(--radius-card)] border border-[var(--line-inv)]">
      {/* faint architectural grid */}
      <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-50" aria-hidden />

      {/* concentric range rings */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <circle
            key={i}
            cx="250"
            cy="250"
            r={42 + i * 46}
            stroke="var(--color-signal)"
            strokeWidth="1"
            opacity={0.5 - i * 0.07}
          />
        ))}
      </svg>

      {/* center pin + expanding ping rings */}
      <div className="relative grid place-items-center">
        <span className="absolute h-24 w-24 rounded-full border border-signal/50 motion-safe:animate-[live-ping_2.4s_ease-out_infinite]" />
        <span
          className="absolute h-24 w-24 rounded-full border border-signal/50 motion-safe:animate-[live-ping_2.4s_ease-out_infinite]"
          style={{ animationDelay: "1.2s" }}
        />
        <span className="relative z-10 h-3 w-3 rounded-full bg-signal shadow-[0_0_18px_4px_rgba(225,45,45,0.55)]" />
      </div>

      {/* live label, top-left */}
      <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone-dim">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
        </span>
        Live coverage
      </div>

      {/* primary HQ label, bottom-left */}
      <span className="absolute bottom-5 left-5 font-display text-[clamp(0.77rem,1.872vw,1.12rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-bone">
        {site.serviceArea.primary}
        <span className="ml-2 align-middle font-mono text-[0.55rem] tracking-[0.14em] text-signal">
          HQ
        </span>
      </span>

      {/* community tags, bottom-right */}
      <div className="absolute bottom-5 right-5 hidden max-w-[55%] flex-wrap justify-end gap-x-3 gap-y-1.5 text-right font-mono text-[0.56rem] uppercase tracking-[0.12em] text-bone-dim sm:flex">
        {communities.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </div>
  );
}
