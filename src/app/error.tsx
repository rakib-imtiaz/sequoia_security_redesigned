"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Atmosphere } from "@/components/ui/Atmosphere";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden">
      <Atmosphere accent="signal" intense />
      <div className="container-page relative z-10 max-w-2xl py-32">
        <p className="eyebrow text-signal">500</p>
        <h1 className="mt-6 text-[length:var(--text-step-4)] font-extrabold uppercase tracking-[-0.03em] text-ink">
          Something went dark.
        </h1>
        <p className="mt-6 text-muted">
          An unexpected error occurred on our end. Try again, or head back home, and
          if it&apos;s urgent, just call us.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button onClick={reset} variant="signal" size="lg">
            Try again
          </Button>
          <ButtonLink href="/" variant="ghost" size="lg" shimmer={false}>
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
