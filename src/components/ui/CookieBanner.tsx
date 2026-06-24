"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "./Button";

const KEY = "sq-cookie-consent";

/**
 * Lightweight cookie-consent banner. Stores the choice in localStorage.
 */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setShow(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 20 }}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-2xl border border-ink bg-paper/97 p-5 shadow-[6px_6px_0_0_var(--color-ink)] backdrop-blur-xl md:left-6 md:right-auto"
          role="dialog"
          aria-label="Cookie consent"
        >
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-signal">
            Cookies
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            We use essential cookies to run this site and optional, privacy-friendly
            analytics to improve it. See our{" "}
            <Link href="/legal/cookies" className="text-ink underline underline-offset-2 hover:text-signal">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <Button onClick={() => choose("accepted")} variant="signal" shimmer={false}>
              Accept
            </Button>
            <Button onClick={() => choose("declined")} variant="dark" shimmer={false}>
              Decline
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
