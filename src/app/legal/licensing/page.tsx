import type { Metadata } from "next";
import { LegalShell } from "@/components/ui/LegalShell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Licensing & Compliance",
  description:
    "Sequoia Security's licensing under the BC Security Services Act, insurance, and compliance information.",
  alternates: { canonical: "/legal/licensing" },
};

export default function LicensingPage() {
  return (
    <LegalShell
      title="Licensing & Compliance"
      updated="June 2026"
      headerImage="/images/legal/licensing-compliance-duotone-wide.webp"
      intro={`${site.name} operates as a licensed security provider in British Columbia. We believe clients should be able to verify exactly who they're hiring.`}
    >
      <h2>Business licensing</h2>
      <p>
        {site.compliance.bcLicence ? (
          <>
            We hold BC Security Services Act business licence{" "}
            <strong>#{site.compliance.bcLicence}</strong>.
          </>
        ) : (
          <>
            We are licensed under the BC Security Services Act. Our business licence number
            will be published here.{" "}
            <em>(Pending confirmation from the business owner.)</em>
          </>
        )}
      </p>

      <h2>Individual officer licensing</h2>
      <p>
        Every officer we place holds a valid BC security worker licence and is
        background-checked before assignment to a site. We&apos;re happy to confirm
        credentials on request.
      </p>

      <h2>Insurance & bonding</h2>
      <p>
        {site.compliance.insurance ? (
          <>{site.compliance.insurance}</>
        ) : (
          <>
            We carry appropriate liability insurance and bonding for the work we perform.
            Details are available on request.{" "}
            <em>(Specific figures pending confirmation from the business owner.)</em>
          </>
        )}
      </p>

      <h2>Verify with us</h2>
      <p>
        To confirm any of the above, contact{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phone.href}>{site.phone.display}</a>.
      </p>
    </LegalShell>
  );
}
