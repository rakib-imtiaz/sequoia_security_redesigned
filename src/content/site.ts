/**
 * Single source of truth for NAP (Name / Address / Phone) and global business
 * data. Used by the footer, contact page, and LocalBusiness JSON-LD so the
 * details are byte-identical everywhere (critical for local SEO, 01 §6.3).
 *
 * ⚠️ Fields marked TODO:client are NOT yet confirmed by the client
 * (see Sequoia-Website-What-We-Need-From-You.txt). They use honest, plausible
 * placeholders and MUST be verified before launch. Never invent licence
 * numbers, insurance figures, or testimonials.
 */

export const site = {
  name: "Sequoia Security",
  legalName: "Sequoia Security", // TODO:client, confirm exact legal entity name
  tagline: "Rooted in the Interior. Standing guard for what matters.",
  description:
    "A BC-owned, BC-licensed security company in Kamloops. Guarding, mobile patrol, and modern security technology for the BC Interior, local, fast, and accountable.",

  // canonical host, lock before launch (01 §1.4)
  url: "https://www.sequoiasecurity.ca", // TODO:client, confirm domain

  address: {
    street: "293 Arrowstone Dr", // confirmed (real location)
    city: "Kamloops",
    region: "BC",
    regionName: "British Columbia",
    postalCode: "", // TODO:client
    country: "CA",
  },

  // geo for Kamloops, BC (approx, refine to exact office once confirmed)
  geo: { lat: 50.6745, lng: -120.3273 },

  phone: {
    display: "1-877-000-0000", // TODO:client, confirm 24/7 line
    href: "tel:+18770000000",
  },
  email: "info@sequoiasecurity.ca", // TODO:client, confirm domain email

  hours: {
    office: "Mon, Fri, 8:00 AM, 5:00 PM",
    emergency: "24/7 monitoring & emergency response", // TODO:client, confirm
  },

  /**
   * Honest service area. Kamloops confirmed; the surrounding BC-Interior
   * communities are the realistic regional footprint. The old site's
   * Toronto / Vancouver / Victoria claims are removed (clone artifacts, 06 §2).
   */
  serviceArea: {
    primary: "Kamloops",
    communities: [
      "Kamloops",
      "Sun Peaks",
      "Chase",
      "Logan Lake",
      "Barriere",
      "Merritt",
      "Salmon Arm",
      "Clearwater",
    ], // TODO:client, confirm the true list
    promise: "Mobile patrol response targets stated per contract.", // TODO:client, confirm real SLA
  },

  // Compliance, display builds trust and is effectively required (06 §4).
  compliance: {
    bcLicence: "", // TODO:client, BC Security Services Act business licence #
    insurance: "", // TODO:client, insurance / bonding details
  },

  social: {
    // TODO:client, add real profiles; empty entries are not rendered
    facebook: "",
    linkedin: "",
    instagram: "",
  },
} as const;

export type Site = typeof site;
