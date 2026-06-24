import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { LivePulse } from "@/components/motion/LivePulse";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your request has been received.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="panel-ink relative flex min-h-[80svh] items-center overflow-hidden">
      <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage: "url('/images/textures/grain-overlay.svg')",
          backgroundSize: "220px 220px",
        }}
        aria-hidden
      />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'quote_submitted'});",
        }}
      />
      <div className="container-page relative z-10 max-w-3xl py-32">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
          Request received
        </p>
        <h1 className="mt-6 font-display text-[clamp(1.82rem,7.02vw,4.9rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-bone">
          Thanks, we&apos;ve<br />got it.
        </h1>
        <p className="mt-7 max-w-xl text-[length:var(--text-step-0)] leading-relaxed text-bone-dim">
          A member of our team will be in touch shortly. If it&apos;s urgent, call our
          24/7 line and you&apos;ll reach a real person.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <ButtonLink href="/" variant="light" size="lg" shimmer={false}>
            Back to home
          </ButtonLink>
          <a
            href={site.phone.href}
            className="group inline-flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-bone"
          >
            <LivePulse />
            <span className="text-bone-dim">24/7, </span>
            <span className="border-b border-signal/40 pb-0.5 transition-colors group-hover:border-signal">
              {site.phone.display}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
