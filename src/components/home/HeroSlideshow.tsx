"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Auto-crossfading hero background. Each frame fades in over the previous while
 * a slow Ken-Burns scale runs for the duration it's on screen, so the hero
 * cycles through the weather/time-of-day shots cinematically. Under
 * prefers-reduced-motion it renders a single static frame (no cycling).
 *
 * Object-position is right-of-centre so the figure (right side of each shot)
 * survives the portrait crop on mobile while the dark left stays under the copy.
 */
export function HeroSlideshow({
  images,
  interval = 5500,
  fade = 1.2,
  className,
}: {
  images: string[];
  /** ms each frame stays before crossfading */
  interval?: number;
  /** crossfade duration (s) */
  fade?: number;
  className?: string;
}) {
  const reduce = useReducedMotionSafe();
  const [index, setIndex] = useState(0);

  // warm the browser cache so the fast cuts never flash an unloaded frame
  useEffect(() => {
    images.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [images]);

  useEffect(() => {
    if (reduce || images.length < 2) return;
    const id = setInterval(
      () => setIndex((p) => (p + 1) % images.length),
      interval,
    );
    return () => clearInterval(id);
  }, [reduce, images.length, interval]);

  if (reduce) {
    return (
      <div className={cn("relative", className)} aria-hidden>
        <Image
          src={images[0]}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[88%_center] md:object-[68%_center]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative", className)} aria-hidden>
      <AnimatePresence>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: fade, ease: "easeOut" } }}
        >
          {/* punchy zoom-in on each cut, then hold — snappy, not a slow drift */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={images[index]}
              alt=""
              fill
              priority={index === 0}
              quality={90}
              sizes="100vw"
              className="object-cover object-[88%_center] md:object-[68%_center]"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
