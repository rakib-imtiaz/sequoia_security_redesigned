import { cn } from "@/lib/utils";

/**
 * Mono uppercase eyebrow label. (`index` is accepted for API compatibility but
 * no longer rendered — decorative numbering was removed site-wide.)
 */
export function Eyebrow({
  children,
  index: _index,
  accent = "signal",
  className,
}: {
  children: React.ReactNode;
  index?: number;
  accent?: "signal" | "bone" | "faint" | "ember" | "mint" | "moss";
  className?: string;
}) {
  const color =
    accent === "signal" || accent === "ember" || accent === "mint"
      ? "text-signal"
      : accent === "bone"
        ? "text-bone"
        : accent === "faint"
          ? "text-bone-faint"
          : "text-muted";
  return (
    <p className={cn("eyebrow flex items-center gap-2", color, className)}>
      <span>{children}</span>
    </p>
  );
}
