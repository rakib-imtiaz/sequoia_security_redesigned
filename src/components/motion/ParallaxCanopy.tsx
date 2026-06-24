"use client";

import { useEffect, useRef } from "react";

/**
 * Layered evergreen-canopy parallax (02 §5.1). The three transparent canopy
 * PNGs translate Y at different rates as the hero scrolls past, back drifts
 * least, near drifts most, for depth. GSAP ScrollTrigger via gsap.matchMedia
 * so it ONLY initialises for (min-width: lg) AND (no reduced-motion). This is
 * the spec's "one scrub sequence max", keep it to the home hero.
 *
 * GSAP is dynamically imported so it never ships to routes that don't pin.
 */
export function ParallaxCanopy() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const layers = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll("[data-depth]"),
          );
          layers.forEach((layer) => {
            const depth = parseFloat(layer.dataset.depth || "0");
            gsap.to(layer, {
              yPercent: depth,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        },
      );
      cleanup = () => mm.revert();
    })();

    return () => cleanup?.();
  }, []);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Decorative foreground framing only, anchored to the lower band so the
          hero poster's own watch-light and ridgelines stay visible. The poster
          already supplies mid/background silhouettes + fog. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-depth="8"
        src="/images/canopy/canopy-back-ultrawide.png"
        alt=""
        className="absolute inset-x-0 bottom-0 h-[40%] w-full object-cover object-bottom opacity-25"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-depth="16"
        src="/images/canopy/canopy-near-ultrawide.png"
        alt=""
        className="absolute inset-x-0 bottom-0 h-[55%] w-full object-cover object-bottom opacity-45"
      />
    </div>
  );
}
