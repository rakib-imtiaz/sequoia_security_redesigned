"use client";

import { useEffect, useState } from "react";

/**
 * Intro overlay (kinetic-mono study, versions/15): a red track wipes across
 * while the SEQUOIA wordmark rises and clears. Plays on every full page load
 * (matching v15), and is skipped entirely under prefers-reduced-motion. Mounted
 * in the root layout, so it fires on load/refresh, not on client-side nav.
 */
export function SiteIntro() {
  const [show, setShow] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShow(false);
      return;
    }
    const t1 = setTimeout(() => setDone(true), 1150);
    const t2 = setTimeout(() => setShow(false), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[300] grid place-items-center bg-ink transition-opacity duration-400 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="site-intro__track absolute inset-0 origin-left bg-signal" />
      <span className="site-intro__word relative font-display text-[clamp(2.1rem,11.7vw,8.4rem)] font-extrabold uppercase tracking-[-0.04em] text-bone">
        Sequoia
      </span>
    </div>
  );
}
