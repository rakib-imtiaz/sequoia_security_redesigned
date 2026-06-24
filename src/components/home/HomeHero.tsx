"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import LightRays from "@/components/reactbits/LightRays";
import { HeroSlideshow } from "./HeroSlideshow";
import { site } from "@/content/site";

// twilight first (darkest / strongest LCP + left contrast), then a day-cycle loop
const HERO_IMAGES = [
  "/images/hero/hero-v5-twilight.webp",
  "/images/hero/hero-v1-sunrise.webp",
  "/images/hero/hero-v4-clearday.webp",
  "/images/hero/hero-v2-overcast.webp",
  "/images/hero/hero-v3-rainy.webp",
];

/**
 * Full-bleed cinematic home hero (kinetic-mono study, versions/15): the patrol
 * photo covers the viewport behind a dark scrim + faint scan grid, with the
 * punchline centered, a single line of support copy, and two aligned CTAs.
 * Ken Burns + gentle scroll parallax; all motion reduced-motion safe.
 */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  return (
    <section
      ref={ref}
      id="top"
      className="panel-ink relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* full-bleed crossfading photo slideshow */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }} aria-hidden>
        <HeroSlideshow images={HERO_IMAGES} className="h-full w-full" interval={2600} fade={0.18} />
      </motion.div>

      {/* scrims: red glow + even darkening for centered legibility + scan grid + vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 82% 38%, rgba(225,45,45,0.12) 0%, transparent 46%), linear-gradient(90deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.8) 30%, rgba(10,10,10,0.42) 60%, rgba(10,10,10,0.12) 100%), linear-gradient(0deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.2) 35%, transparent 62%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 z-[1] opacity-[0.5]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(244,244,240,0.04) 0 1px, transparent 1px 84px), repeating-linear-gradient(0deg, rgba(244,244,240,0.04) 0 1px, transparent 1px 84px)",
        }}
        aria-hidden
      />

      {/* React Bits LightRays — warm side-rays glow over the scene */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-70 mix-blend-screen"
        aria-hidden
      >
        <LightRays
          raysOrigin="right"
          raysColor="#ffe6c8"
          raysSpeed={reduce ? 0 : 1}
          lightSpread={0.8}
          rayLength={2.2}
          followMouse={!reduce}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
        />
      </div>

      <motion.div
        style={{ y: contentY }}
        className="container-page relative z-[2] pt-24"
      >
        <div className="max-w-2xl">
          <p
            className="hero-enter mb-6 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-signal sm:text-[0.7rem]"
            style={{ ["--d" as string]: "100ms" }}
          >
            Local. Accountable. Ready.
          </p>

          <h1
            className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.04em] text-bone"
            style={{ fontSize: "clamp(2.6rem, 8.5vw, 6.5rem)" }}
          >
            <span className="block overflow-hidden">
              <span className="hero-line block" style={{ ["--d" as string]: "160ms" }}>
                Standing guard
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block" style={{ ["--d" as string]: "270ms" }}>
                for what
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block" style={{ ["--d" as string]: "380ms" }}>
                matters.
              </span>
            </span>
          </h1>

          <p
            className="hero-enter mt-7 max-w-xl text-[length:var(--text-step-0)] leading-relaxed text-bone-dim"
            style={{ ["--d" as string]: "520ms" }}
          >
            Owner-led security services in Kamloops and across the Interior.
            Patrols, monitoring, and real response, done locally by people you can
            count on.
          </p>

          <div
            className="hero-enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>*]:w-full sm:[&>*]:w-auto"
            style={{ ["--d" as string]: "620ms" }}
          >
            <ButtonLink href="/contact" variant="signal" size="lg" arrow={false}>
              Request a quote
            </ButtonLink>
            <ButtonLink href="/services" variant="light" size="lg" shimmer={false} arrow={false}>
              Our services
            </ButtonLink>
          </div>
        </div>
      </motion.div>

      <span className="sr-only">{`Call us any time at ${site.phone.display}.`}</span>
    </section>
  );
}
