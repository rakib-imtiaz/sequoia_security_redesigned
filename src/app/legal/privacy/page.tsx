import type { Metadata } from "next";
import { LegalShell } from "@/components/ui/LegalShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sequoia Security collects, uses, and protects personal information, in line with PIPEDA.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated="June 2026"
      headerImage="/images/legal/privacy-policy-paper-texture.webp"
      intro={`${site.name} respects your privacy. This policy explains what personal information we collect through this website, how we use it, and your rights under Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).`}
    >
      <h2>Information we collect</h2>
      <p>
        We collect only the information you choose to give us, for example, when you
        submit a quote request or career application: your name, email, phone number,
        company, and the details of your message. Our website may also collect limited
        technical data (such as anonymised analytics) to understand how the site is used.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and provide a quote or service.</li>
        <li>To consider career applications.</li>
        <li>To improve our website and services.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Storage and protection</h2>
      <p>
        We retain personal information only as long as needed for the purpose it was
        collected and apply reasonable safeguards to protect it from unauthorised access,
        loss, or misuse.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of the personal information
        we hold about you. To do so, contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be directed to {site.name},{" "}
        {site.address.street}, {site.address.city}, {site.address.region}, {" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalShell>
  );
}
