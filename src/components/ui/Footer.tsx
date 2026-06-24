"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { companyLinks, resourceLinks, legalLinks } from "@/content/nav";
import { protectiveServices, technologyServices } from "@/content/services";
import { Logo } from "./Logo";
import { JsonLd, localBusinessSchema, organizationSchema } from "@/components/schema/JsonLd";

const protectiveLinks = protectiveServices.map((s) => ({
  label: s.shortName,
  href: `/services/${s.slug}`,
}));
const technologyLinks = technologyServices.map((s) => ({
  label: s.shortName,
  href: `/services/${s.slug}`,
}));
const companyAll = [
  ...companyLinks,
  { label: "Service Area", href: "/service-area" },
  ...resourceLinks,
];

export function Footer() {
  const reduce = useReducedMotion();
  const socials = Object.entries(site.social).filter(([, v]) => v);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <footer className="panel-ink relative overflow-hidden border-t border-ink">
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={organizationSchema()} />
      <div className="grid-bg--inv pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      {/* main columns */}
      <motion.div
        className="container-page relative grid gap-x-8 gap-y-12 py-16 md:grid-cols-12"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={reduce ? undefined : container}
      >
        {/* brand + NAP */}
        <motion.div className="md:col-span-4" variants={reduce ? undefined : item}>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone-dim">
            {site.tagline}
          </p>
          <address className="mt-6 space-y-1.5 font-mono text-[0.74rem] not-italic leading-relaxed text-bone-dim">
            <p className="text-bone">{site.address.street}</p>
            <p>
              {site.address.city}, {site.address.region}
              {site.address.postalCode ? ` ${site.address.postalCode}` : ""}
            </p>
            <p className="pt-1.5">
              <a href={site.phone.href} className="text-bone hover:text-signal">
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-signal">
                {site.email}
              </a>
            </p>
          </address>
          <p className="mt-5 inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-bone">
            <span className="h-2 w-2 rounded-full bg-signal" />
            24/7 monitoring &amp; response
          </p>
        </motion.div>

        {/* link columns */}
        <motion.div className="md:col-span-3" variants={reduce ? undefined : item}>
          <FooterCol title="Protective" links={protectiveLinks} />
        </motion.div>
        <motion.div className="md:col-span-3" variants={reduce ? undefined : item}>
          <FooterCol title="Technology" links={technologyLinks} />
        </motion.div>
        <motion.div className="md:col-span-2" variants={reduce ? undefined : item}>
          <FooterCol title="Company" links={companyAll} />
        </motion.div>
      </motion.div>

      {/* bottom bar */}
      <div className="relative border-t border-[var(--line-inv)]">
        <div className="container-page flex flex-col gap-4 py-7 font-mono text-[0.64rem] uppercase tracking-[0.06em] text-bone-faint md:flex-row md:items-center md:justify-between">
          <p>© {site.name} {currentYear()}. BC-owned and operated.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-bone">
                {l.label}
              </Link>
            ))}
          </div>
          {socials.length > 0 && (
            <div className="flex gap-4">
              {socials.map(([k, v]) => (
                <a key={k} href={v as string} className="capitalize hover:text-bone">
                  {k}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-signal">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-bone-dim transition-colors hover:text-bone"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function currentYear() {
  return new Date().getFullYear();
}
