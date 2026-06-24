import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/ui/Hero";
import { CTABand } from "@/components/ui/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  EnhancedReveal,
  EnhancedStagger,
  EnhancedRevealItem,
} from "@/components/motion/EnhancedReveal";
import { site } from "@/content/site";

const team = [
  {
    photo: "/images/about/about-team-01-portrait.webp",
    role: "Owner / Principal",
    bio: "Owner-led and locally accountable, the person ultimately responsible for every contract.",
  },
  {
    photo: "/images/about/about-team-02-portrait.png",
    role: "Operations Lead",
    bio: "Runs scheduling, post orders, and day-to-day site coordination across the service area.",
  },
  {
    photo: "/images/about/about-team-03-portrait.png",
    role: "Field Supervisor",
    bio: "The named point of contact for officers and clients, the person you actually call.",
  },
];

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "The local, named people behind Sequoia Security in Kamloops. Real faces and real accountability, the opposite of a faceless national vendor.",
  alternates: { canonical: "/company/team" },
};

export default function TeamPage() {
  return (
    <>
      <Hero
        eyebrow="Our Team"
        eyebrowIndex={0}
        title="Real people. Named, local, accountable."
        sub="The giants are faceless by design. We're the opposite, you'll know who runs your contract and who to call."
        compact
        poster="/images/about/about-fleet-wide.webp"
        posterAlt=""
        actions={
          <ButtonLink href="/contact" variant="signal" size="lg">
            Talk to us
          </ButtonLink>
        }
      />

      {/* TEAM, light, swiss-grid hairline cells */}
      <section className="section">
        <div className="container-page">
          <EnhancedReveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
                01, The people
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.33rem,3.9vw,2.38rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Who runs your<br />contract.
              </h2>
            </div>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
              Local team
            </span>
          </EnhancedReveal>

          <EnhancedStagger className="mt-14 grid border-l border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <EnhancedRevealItem
                key={i}
                className="group border-b border-r border-[var(--line)] p-7"
              >
                {/* placeholder faces for now, swap for real staff headshots later */}
                <div className="relative aspect-[4/5] overflow-hidden border border-[var(--line)] bg-paper-2">
                  <Image
                    src={m.photo}
                    alt={m.role}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2 font-display text-[length:var(--text-step-1)] font-extrabold uppercase tracking-[-0.02em] text-ink">
                  {m.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.bio}</p>
              </EnhancedRevealItem>
            ))}
          </EnhancedStagger>
        </div>
      </section>

      {/* LICENSING, dark punch panel */}
      <section className="panel-ink relative overflow-hidden border-t border-ink">
        <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page section relative grid items-start gap-10 lg:grid-cols-[0.5fr_1.5fr]">
          <EnhancedReveal>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">
              02, Licensing &amp; vetting
            </p>
          </EnhancedReveal>
          <EnhancedReveal delay={0.12}>
            <p className="max-w-2xl font-display text-[clamp(0.98rem,2.34vw,1.54rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-bone">
              Every officer holds the required BC security worker licensing and is
              background-checked before being placed on a site.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone-dim">
              {site.compliance.bcLicence
                ? `Our business licence (#${site.compliance.bcLicence}) is current.`
                : "Our full licensing and insurance details are listed on the Licensing & Compliance page."}
            </p>
          </EnhancedReveal>
        </div>
      </section>

      <CTABand heading="Get to know the team that'll watch your site." />
    </>
  );
}
