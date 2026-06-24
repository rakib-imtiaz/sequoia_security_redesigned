import { cn } from "@/lib/utils";

/**
 * Brutalist brand mark, a hard square outline with a red signal block,
 * echoing the three studies (13/15/19). Uses currentColor so it inverts
 * cleanly between the light nav and dark panels.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid h-8 w-8 shrink-0 place-items-center border-2 border-current",
        className,
      )}
      aria-hidden="true"
    >
      <span className="h-[0.55rem] w-[0.55rem] bg-signal" />
    </span>
  );
}

export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {withWordmark && (
        <span className="flex flex-col leading-[0.95]">
          <span className="font-display text-[1.05rem] font-extrabold uppercase tracking-[0.02em]">
            Sequoia
          </span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            Kamloops, BC
          </span>
        </span>
      )}
    </span>
  );
}
