import type { Metadata } from "next";
import { LegalShell } from "@/components/ui/LegalShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Our commitment to an accessible website, aligned with WCAG 2.2 AA.",
  alternates: { canonical: "/legal/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalShell
      title="Accessibility Statement"
      updated="June 2026"
      headerImage="/images/legal/accessibility-statement-focus-motif.webp"
      intro={`${site.name} is committed to making this website usable for everyone, including people who rely on assistive technology.`}
    >
      <h2>Our approach</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. In
        practice that means:
      </p>
      <ul>
        <li>Full keyboard operability with visible focus indicators.</li>
        <li>Sufficient colour contrast for text and interactive elements.</li>
        <li>Semantic structure, labelled forms, and descriptive alternative text for images.</li>
        <li>Respect for the &ldquo;reduce motion&rdquo; setting, animations are minimised when you ask your device to reduce motion.</li>
      </ul>

      <h2>Ongoing work</h2>
      <p>
        Accessibility is an ongoing effort. If you encounter a barrier on this site, we want
        to hear about it and fix it.
      </p>

      <h2>Contact</h2>
      <p>
        Please report accessibility issues to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phone.href}>{site.phone.display}</a>, and we&apos;ll respond promptly.
      </p>
    </LegalShell>
  );
}
