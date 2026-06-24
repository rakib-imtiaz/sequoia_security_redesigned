"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Overflow-hidden wrapper that scales its child image on hover.
 * Add `data-image` to the image element (or use the CSS img selector).
 */
export function ImageHoverZoom({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("img-hover-zoom", className)}>
      {children}
    </div>
  );
}
