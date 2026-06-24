import { protectiveServices, technologyServices } from "./services";
import { industries } from "./industries";

/** Primary navigation model, consumed by NavBar, MobileDrawer, and Footer. */

export const companyLinks = [
  { label: "Why Sequoia", href: "/company/why-sequoia" },
  { label: "The Sequoia Standard", href: "/company/the-sequoia-standard" },
  { label: "Our Team", href: "/company/team" },
  { label: "Careers", href: "/company/careers" },
];

export const resourceLinks = [
  { label: "Blog", href: "/resources/blog" },
  { label: "FAQ", href: "/resources/faq" },
];

export const serviceMenu = {
  protective: protectiveServices.map((s) => ({
    label: s.name,
    href: `/services/${s.slug}`,
  })),
  technology: technologyServices.map((s) => ({
    label: s.name,
    href: `/services/${s.slug}`,
  })),
};

export const industryMenu = industries.map((i) => ({
  label: i.name,
  href: `/industries/${i.slug}`,
}));

export const legalLinks = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Cookie Policy", href: "/legal/cookies" },
  { label: "Accessibility", href: "/legal/accessibility" },
  { label: "Licensing & Compliance", href: "/legal/licensing" },
];
