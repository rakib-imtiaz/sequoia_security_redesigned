import type { Metadata } from "next";
import { LegalShell } from "@/components/ui/LegalShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Sequoia Security website uses cookies and similar technologies.",
  alternates: { canonical: "/legal/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalShell
      title="Cookie Policy"
      updated="June 2026"
      headerImage="/images/legal/cookie-policy-grid-texture.webp"
      intro="This policy explains how our website uses cookies and similar technologies, and how you can control them."
    >
      <h2>What cookies are</h2>
      <p>
        Cookies are small text files stored on your device that help a website function and
        understand how it&apos;s used. Some are essential; others are optional.
      </p>

      <h2>How we use them</h2>
      <ul>
        <li>
          <strong>Essential cookies</strong>, required for the site to work (e.g. remembering
          your cookie choice).
        </li>
        <li>
          <strong>Analytics cookies</strong>, optional, privacy-friendly measurement to help us
          understand which pages are useful. Set only with your consent.
        </li>
      </ul>

      <h2>Managing cookies</h2>
      <p>
        You can accept or decline non-essential cookies using the banner shown on your first
        visit, and you can clear or block cookies at any time through your browser settings.
      </p>

      <h2>Contact</h2>
      <p>
        Questions can be directed to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalShell>
  );
}
