import { cn } from "@/lib/utils";

/**
 * CSS-composed atmospheric background art, a light/brutalist stand-in used
 * wherever no real photo exists yet. Subtle paper gradients, a faint
 * architectural grid, a single red signal accent, and a low evergreen
 * ridgeline. Matte and quiet so foreground type stays legible.
 *
 * accent kept for API compatibility, all variants now resolve to the single
 * red signal of the design system.
 */
export function Atmosphere({
  accent = "signal",
  className,
  intense = false,
}: {
  accent?: "ember" | "mint" | "signal";
  className?: string;
  intense?: boolean;
}) {
  void accent;
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {/* paper base */}
      <div className="absolute inset-0 bg-paper-2" />

      {/* soft paper wash from the top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 70% at 50% -10%, rgba(255,255,255,0.9) 0%, transparent 55%)",
        }}
      />

      {/* single red signal accent, off-center glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(46% 40% at 78% 22%, rgba(225,45,45,${
            intense ? 0.16 : 0.08
          }) 0%, transparent 62%)`,
        }}
      />

      {/* faint architectural grid */}
      <div
        className="grid-bg absolute inset-0 opacity-50"
      />

      {/* low ridgeline silhouette in ink hairline tone */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <path
          d="M0 180 L160 150 L300 172 L460 132 L640 168 L820 128 L1000 166 L1180 132 L1320 168 L1440 150 L1440 240 L0 240 Z"
          fill="rgba(10,10,10,0.05)"
        />
        <path
          d="M0 210 L120 184 L240 206 L380 176 L520 206 L680 178 L840 208 L1000 180 L1160 208 L1320 184 L1440 206 L1440 240 L0 240 Z"
          fill="rgba(10,10,10,0.08)"
        />
      </svg>

      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage: "url('/images/textures/grain-overlay.svg')",
          backgroundSize: "220px 220px",
        }}
      />
    </div>
  );
}
