"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * First-load intro wipe (kinetic-mono study): a near-black panel holds, the
 * wordmark clip-wipes in, then the panel slides up to reveal the hero. Shows
 * once per browser session (sessionStorage) and is skipped entirely under
 * prefers-reduced-motion. `onDone` flips the hero's reveal gate.
 */
export function IntroWipe({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduce) {
      onDone();
      return;
    }
    const seen =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("seq-intro-seen");
    if (seen) {
      onDone();
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
    window.sessionStorage.setItem("seq-intro-seen", "1");
    const t = window.setTimeout(() => {
      setShow(false);
      onDone();
    }, 1500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="overflow-hidden">
            <motion.span
              className="block font-display text-[length:var(--text-step-3)] font-light tracking-tight text-bone"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
            >
              Sequoia<span className="text-signal"> Security</span>
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
