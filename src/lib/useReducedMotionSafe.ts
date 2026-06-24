"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Hydration-safe reduced-motion flag. `useReducedMotion()` can read the user's
 * preference synchronously on the client, which diverges from the server (where
 * it is null), so components that branch their DOM structure on it produce a
 * hydration mismatch. This returns `false` for the server render and first
 * client paint, then the real value after mount, keeping markup identical at
 * hydration time. Motion's animations still settle correctly afterward.
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  return mounted ? !!reduce : false;
}
