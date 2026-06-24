import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { LeadForm } from "@/components/ui/LeadForm";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";

export const metadata: Metadata = {
  title: "Careers, Build a Career Standing Watch",
  description:
    "Join a BC-owned security company in Kamloops. Trained, supported, and treated like part of a local team, not a number on a national roster.",
  alternates: { canonical: "/company/careers" },
};

const reasons = [
  {
    title: "Trained and supported",
    body: "Proper onboarding, site-specific guidance, and a supervisor who actually answers, not a binder and a shrug.",
  },
  {
    title: "Local, not a number",
    body: "You'll work close to home with a team that knows your name, on sites across the Interior you can be proud to stand on.",
  },
  {
    title: "Room to grow",
    body: "As we grow, our people grow with us, into supervision, specialised work, and the technology side of the business.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Hero
        eyebrow="Careers"
        eyebrowIndex={0}
        title="Build a career standing watch."
        sub="We're a growing, BC-owned security company, and we're always interested in dependable, level-headed people who take the work seriously."
        compact
        poster="/images/careers/careers-hero-wide.webp"
        posterAlt=""
      />

      {/* WHY WORK HERE, light, swiss-grid cells */}
      <section className="section">
        <div className="container-page">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              01, Why work here
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.33rem,3.9vw,2.38rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              A local team worth being part of.
            </h2>
          </EnhancedReveal>
          <EnhancedStagger className="mt-14 grid border-l border-t border-[var(--line)] md:grid-cols-3">
            {reasons.map((r, i) => (
              <EnhancedRevealItem
                key={r.title}
                className="group border-b border-r border-[var(--line)] p-8 transition-colors hover:bg-paper-2"
              >
                <h3 className="mt-5 font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-ink">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{r.body}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* APPLICATION, light, raised paper surface */}
      <section className="section border-t border-ink bg-paper-2">
        <div className="container-page max-w-2xl">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              02, Always hiring good people
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.33rem,3.9vw,2.52rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Introduce yourself.
            </h2>
            <p className="mb-8 mt-5 max-w-xl leading-relaxed text-muted">
              We may not have a posting up for your exact role today, but we keep
              good applications on file and reach out when something fits. Tell us
              about yourself.
            </p>
          </EnhancedReveal>
          <EnhancedReveal delay={0.15}>
            <LeadForm kind="application" submitLabel="Send application" />
          </EnhancedReveal>
        </div>
      </section>
    </>
  );
}
