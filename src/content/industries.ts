/**
 * The 8 industries (06 §5). Each is genuinely differentiated, thin duplicate
 * pages hurt SEO (01 §5.4). Copy is original and honest.
 *
 * ⚠️ Prune any industry Sequoia doesn't actually serve (06 §5).
 */

export interface Industry {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  /** "Risks we address", sector-specific */
  risks: string[];
  /** "Our approach for [sector]", short paragraph */
  approach: string;
  /** service slugs most relevant to this sector */
  relatedServices: string[];
  image: string;
  metaTitle: string;
  metaDescription: string;
}

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    shortName: "Healthcare",
    tagline: "Calm, capable security for places where people are vulnerable.",
    summary:
      "Security for clinics, care facilities, and medical buildings, protecting patients, staff, and controlled areas with a measured, de-escalation-first approach.",
    risks: [
      "Aggression toward front-line and care staff",
      "Unauthorised access to wards, pharmacies, and records",
      "Wandering, welfare, and after-hours safety concerns",
      "Protecting both patients and staff during incidents",
    ],
    approach:
      "Healthcare settings need officers who stay calm under pressure and lead with de-escalation. We focus on protecting people first, controlling access to sensitive areas, and supporting your staff so they can do their jobs safely.",
    relatedServices: ["guard-services", "access-control", "operations-centre"],
    image: "/images/industries/industry-healthcare-wide.webp",
    metaTitle: "Healthcare Security | Kamloops & BC Interior | Sequoia Security",
    metaDescription:
      "De-escalation-first security for clinics, care facilities, and medical buildings in the BC Interior, protecting patients, staff, and controlled areas.",
  },
  {
    slug: "office-commercial",
    name: "Office & Commercial",
    shortName: "Office & Commercial",
    tagline: "A professional front line for the buildings people work in.",
    summary:
      "Security for offices, mixed-use, and commercial buildings, concierge presence, access control, and after-hours coverage that fits a professional environment.",
    risks: [
      "Unauthorised access and tailgating",
      "After-hours intrusion and vandalism",
      "Tenant and visitor safety concerns",
      "Inconsistent coverage across entrances and floors",
    ],
    approach:
      "Commercial buildings need security that looks the part and reduces friction for the people who belong there. We combine professional concierge-style presence with access control and after-hours patrols, tuned to your tenants and hours.",
    relatedServices: ["guard-services", "access-control", "parking-management"],
    image: "/images/industries/industry-office-wide.webp",
    metaTitle: "Office & Commercial Building Security | Sequoia Security",
    metaDescription:
      "Concierge presence, access control, and after-hours coverage for offices and commercial buildings across Kamloops and the BC Interior.",
  },
  {
    slug: "retail",
    name: "Retail & Shopping Malls",
    shortName: "Retail",
    tagline: "Protect margin and people without chilling the customer experience.",
    summary:
      "Loss prevention and security for stores and shopping centres, reducing shrink and managing incidents while keeping the floor welcoming.",
    risks: [
      "Theft and organised retail crime",
      "Staff safety during confrontations",
      "Crowds and incidents in common areas",
      "Balancing deterrence with customer experience",
    ],
    approach:
      "Retail security has to protect margin and staff without making shoppers feel policed. We blend visible deterrence, discreet loss prevention, and calm incident handling, with documentation that helps you reduce repeat losses.",
    relatedServices: ["loss-prevention", "video-surveillance", "mobile-patrol"],
    image: "/images/industries/industry-retail-wide.webp",
    metaTitle: "Retail & Shopping Mall Security | BC Interior | Sequoia Security",
    metaDescription:
      "Loss prevention and security for Interior stores and shopping centres, reduce shrink and manage incidents while keeping the floor welcoming.",
  },
  {
    slug: "campus",
    name: "Post-Secondary (Campus)",
    shortName: "Campus",
    tagline: "A safe campus depends on presence, response, and good judgment.",
    summary:
      "Security for colleges and campuses, patrols, event coverage, and a steady presence that supports students and staff across large, open sites.",
    risks: [
      "Large, open sites that are hard to cover",
      "Late-night safety and escort needs",
      "Event and gathering management",
      "Coordinating response across many buildings",
    ],
    approach:
      "Campuses are open by design, which makes presence and response everything. We focus on visible patrols, dependable after-hours coverage, and calm event management, supporting a community rather than policing it.",
    relatedServices: ["mobile-patrol", "guard-services", "event-security"],
    image: "/images/industries/industry-campus-wide.webp",
    metaTitle: "Campus & Post-Secondary Security | Sequoia Security",
    metaDescription:
      "Patrols, event coverage, and dependable presence for colleges and campuses in the BC Interior, supporting students and staff across open sites.",
  },
  {
    slug: "aviation",
    name: "Aviation",
    shortName: "Aviation",
    tagline: "Disciplined access and monitoring for sensitive, regulated sites.",
    summary:
      "Security support for regional airfields and aviation facilities, access control, perimeter awareness, and disciplined procedures for regulated environments.",
    risks: [
      "Restricted-area and airside access control",
      "Perimeter and after-hours monitoring",
      "Strict procedural and compliance requirements",
      "Coordinating with facility and regulatory needs",
    ],
    approach:
      "Aviation environments run on procedure. We bring disciplined access control, perimeter awareness, and clear documentation, working within your facility's regulatory requirements rather than around them.",
    relatedServices: ["access-control", "operations-centre", "video-surveillance"],
    image: "/images/industries/industry-aviation-wide.webp",
    metaTitle: "Aviation & Airfield Security | BC Interior | Sequoia Security",
    metaDescription:
      "Access control, perimeter monitoring, and disciplined procedures for regional airfields and aviation facilities in the BC Interior.",
  },
  {
    slug: "industrial",
    name: "Industrial Security",
    shortName: "Industrial",
    tagline: "Secure large, remote sites with presence and real response.",
    summary:
      "Security for industrial sites, yards, and facilities, patrols, access control, and monitoring built for large perimeters and valuable assets.",
    risks: [
      "Large perimeters and remote locations",
      "Theft of equipment, materials, and metal",
      "After-hours intrusion and trespass",
      "Site safety and access management",
    ],
    approach:
      "Industrial sites combine big perimeters, valuable assets, and limited eyes on the ground. We pair patrols and access control with monitoring so a remote site still gets a real, timely response when something happens.",
    relatedServices: ["mobile-patrol", "operations-centre", "access-control"],
    image: "/images/industries/industry-industrial-wide.webp",
    metaTitle: "Industrial Site Security | Kamloops & BC Interior | Sequoia Security",
    metaDescription:
      "Patrols, access control, and monitoring for industrial sites and yards across the BC Interior, built for large perimeters and valuable assets.",
  },
  {
    slug: "government",
    name: "Government & Infrastructure",
    shortName: "Government & Infrastructure",
    tagline: "Dependable, accountable security for public-facing facilities.",
    summary:
      "Security for government buildings, public facilities, and infrastructure, professional presence, access control, and the accountability the public sector expects.",
    risks: [
      "Public access combined with sensitive areas",
      "Protection of critical infrastructure",
      "Accountability and documentation requirements",
      "Safety of staff and the public",
    ],
    approach:
      "Public-sector and infrastructure sites need security that is professional, well-documented, and accountable. We provide steady presence, controlled access, and clear reporting, and we're a local operator you can hold to the contract.",
    relatedServices: ["guard-services", "access-control", "operations-centre"],
    image: "/images/industries/industry-critical-infrastructure-wide.webp",
    metaTitle: "Government & Infrastructure Security | Sequoia Security",
    metaDescription:
      "Professional presence, access control, and accountable reporting for government buildings, public facilities, and infrastructure in the BC Interior.",
  },
  {
    slug: "warehouse",
    name: "Warehouse & Distribution",
    shortName: "Warehouse & Distribution",
    tagline: "Protect inventory and keep goods moving, day and night.",
    summary:
      "Security for warehouses and distribution centres, access control, patrols, and monitoring that protect inventory without slowing operations.",
    risks: [
      "Inventory shrink and internal theft",
      "Loading-dock and gate access control",
      "After-hours intrusion across large floors",
      "Keeping security from slowing throughput",
    ],
    approach:
      "Distribution runs on movement, so security can't become a bottleneck. We focus on controlling dock and gate access, monitoring large floors, and documenting incidents, protecting inventory while goods keep moving.",
    relatedServices: ["access-control", "video-surveillance", "mobile-patrol"],
    image: "/images/industries/industry-warehouse-wide.webp",
    metaTitle: "Warehouse & Distribution Security | Sequoia Security",
    metaDescription:
      "Access control, patrols, and monitoring for warehouses and distribution centres in the BC Interior, protect inventory without slowing operations.",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
