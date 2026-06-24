import type { Variants } from "motion/react";

/** Shared Motion variants (02 §2). Reveal distance kept to 16, 28px. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/** Faster stagger for dense rows (trust bar logos). */
export const staggerTight: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
};

/** Standard whileInView viewport config, reveal once, at ~30% in view. */
export const inViewOnce = { once: true, amount: 0.3 } as const;
