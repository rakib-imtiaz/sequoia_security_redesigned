import type { Metadata } from "next";
import { LegalShell } from "@/components/ui/LegalShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing use of the Sequoia Security website.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms of Use"
      updated="June 2026"
      headerImage="/images/legal/terms-of-use-paper-texture.webp"
      intro={`These terms govern your use of the ${site.name} website. By using this site, you agree to them.`}
    >
      <h2>Use of this website</h2>
      <p>
        This website is provided for general information about our services. You agree to
        use it lawfully and not to attempt to disrupt, misuse, or gain unauthorised access
        to it.
      </p>

      <h2>No guarantee of accuracy</h2>
      <p>
        We work to keep information on this site accurate and current, but it is provided
        &ldquo;as is&rdquo; without warranties. Service details, availability, and pricing
        are confirmed in a written agreement, not on this website.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The content, design, and branding on this site are the property of {site.name} and
        may not be copied or reused without permission.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.name} is not liable for any loss arising from
        your use of, or reliance on, this website.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalShell>
  );
}
