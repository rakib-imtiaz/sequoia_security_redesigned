/**
 * The 11 services, in two families (06 §5).
 *   Family A, Protective (people): warm/human treatment, EMBER accent.
 *   Family B, Technology: operations-grade treatment, MINT "live" accent.
 *
 * Copy is original and right-sized to a single-office regional operator.
 * No Paladin taxonomy, no national/"largest" claims.
 *
 * ⚠️ Family B (technology) services may be partly aspirational, confirm with
 * the client which are genuinely offered (06 §5) and remove any that are not.
 * Removing one is a single array edit; routes/nav/sitemap update automatically.
 */

export type ServiceFamily = "protective" | "technology";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  family: ServiceFamily;
  /** one-line value proposition (hero sub + card) */
  tagline: string;
  /** overview-card / meta summary */
  summary: string;
  /** "What's included" checklist */
  included: string[];
  /** "How it works", 3, 4 deliberate steps */
  howItWorks: { title: string; detail: string }[];
  /** industry slugs this service most often fits */
  fitsIndustries: string[];
  /** mini-FAQ → FAQPage schema */
  faqs: { q: string; a: string }[];
  /** image slot per 03-Image-Generation-Spec.md (dropped in later) */
  image: string;
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  // ───────────────────────── FAMILY A, PROTECTIVE ─────────────────────────
  {
    slug: "guard-services",
    name: "Guard Services",
    shortName: "Guard Services",
    family: "protective",
    tagline: "Trained, vetted officers who know your site and your people.",
    summary:
      "On-site security officers for buildings, sites, and front desks across the Kamloops area, consistent faces, clear reporting, and an owner you can actually reach.",
    included: [
      "Static and concierge officers for lobbies, sites, and after-hours",
      "Licensed, background-checked, and trained to BC standards",
      "Site-specific post orders written for your property",
      "Digital shift reports and incident logs you can review",
      "Consistent officer rotation, not a different stranger every shift",
      "Direct line to a local supervisor, not a national call centre",
    ],
    howItWorks: [
      {
        title: "Assess",
        detail:
          "We walk your site, understand the risks, and write post orders specific to your property, entrances, patrol routes, escalation steps.",
      },
      {
        title: "Deploy",
        detail:
          "We place vetted, trained officers who learn your site and your people, with a named local supervisor accountable for the contract.",
      },
      {
        title: "Report",
        detail:
          "Every shift is logged. You get clear digital reports and a direct line for anything that needs attention, same day, not next week.",
      },
    ],
    fitsIndustries: ["office-commercial", "healthcare", "industrial", "campus"],
    faqs: [
      {
        q: "Are your guards licensed in BC?",
        a: "Yes. Our officers hold the required BC security worker licensing and are background-checked before they are placed on any site.",
      },
      {
        q: "Can we keep the same officers on our site?",
        a: "That's our preference too. Consistent officers learn your building and your team, which makes them far more effective than a rotating roster of strangers.",
      },
      {
        q: "How quickly can you start?",
        a: "For most sites in the Kamloops area we can assess and propose a staffing plan within a few business days. Timelines for full deployment depend on coverage hours and any specialised training.",
      },
    ],
    image: "/images/services/service-guards-portrait.webp",
    metaTitle: "Security Guard Services in Kamloops | Sequoia Security",
    metaDescription:
      "Licensed, trained on-site security officers for the Kamloops area. Site-specific post orders, clear reporting, and a local supervisor you can reach.",
  },
  {
    slug: "mobile-patrol",
    name: "Mobile Patrol & Emergency Response",
    shortName: "Mobile Patrol",
    family: "protective",
    tagline: "Marked presence and a real person who shows up when it matters.",
    summary:
      "Scheduled and random patrols, alarm response, and after-hours checks across the BC Interior, visible deterrence without the cost of a full-time post.",
    included: [
      "Scheduled and randomised patrols to deter and detect",
      "Alarm and after-hours response with documented findings",
      "Lock-up, unlock, and opening/closing checks",
      "Exterior and interior property inspections",
      "Photo-verified reports for every visit",
      "Response targets stated plainly in your agreement",
    ],
    howItWorks: [
      {
        title: "Plan",
        detail:
          "We map your property and set patrol frequency and triggers, what we check, when, and what counts as an escalation.",
      },
      {
        title: "Patrol",
        detail:
          "Officers run scheduled and random checks in marked vehicles, responding to alarms and incidents with clear, documented action.",
      },
      {
        title: "Report",
        detail:
          "You receive time-stamped, photo-verified reports for each visit, so you always know your site was actually checked.",
      },
    ],
    fitsIndustries: ["industrial", "warehouse", "retail", "office-commercial"],
    faqs: [
      {
        q: "How fast do you respond to an alarm?",
        a: "Response targets depend on your location within the service area and are stated plainly in your agreement, we don't quote a number we can't meet. Confirm exact targets with us for your site.",
      },
      {
        q: "Do you cover areas outside Kamloops?",
        a: "We serve Kamloops and surrounding BC-Interior communities. Tell us your location and we'll confirm whether it's within our patrol area.",
      },
      {
        q: "Are patrols marked or unmarked?",
        a: "We use marked vehicles for visible deterrence by default, but can tailor the approach to your property's needs.",
      },
    ],
    image: "/images/services/service-mobile-patrol-portrait.webp",
    metaTitle: "Mobile Patrol & Emergency Response | Kamloops | Sequoia Security",
    metaDescription:
      "Marked mobile patrol, alarm response, and after-hours checks across Kamloops and the BC Interior. Photo-verified reports and stated response targets.",
  },
  {
    slug: "loss-prevention",
    name: "Loss Prevention",
    shortName: "Loss Prevention",
    family: "protective",
    tagline: "Protect margin and staff without making customers feel watched.",
    summary:
      "Retail loss-prevention officers and strategy for Interior stores and shopping centres, reducing shrink while keeping the floor calm and welcoming.",
    included: [
      "Uniformed and plain-clothes loss-prevention coverage",
      "Theft deterrence and professional, lawful intervention",
      "Staff guidance on shrink reduction and safe response",
      "Incident documentation that supports follow-up",
      "Coordination with management and local authorities",
      "Calm, customer-respectful floor presence",
    ],
    howItWorks: [
      {
        title: "Assess",
        detail:
          "We review your floor, shrink patterns, and high-risk areas to understand where loss actually happens.",
      },
      {
        title: "Deploy",
        detail:
          "Officers work the floor, uniformed or discreet, deterring theft and intervening professionally and within the law.",
      },
      {
        title: "Report",
        detail:
          "We document incidents clearly and brief your team on patterns, so prevention improves over time rather than repeating.",
      },
    ],
    fitsIndustries: ["retail", "warehouse"],
    faqs: [
      {
        q: "Do you offer plain-clothes officers?",
        a: "Yes, depending on your store and goals, we can deploy uniformed deterrence, discreet plain-clothes coverage, or a mix.",
      },
      {
        q: "How do you handle a theft in progress?",
        a: "Our officers are trained to act professionally and within the law, prioritising the safety of staff and customers, and to document everything for follow-up.",
      },
    ],
    image: "/images/services/service-loss-prevention-portrait.webp",
    metaTitle: "Retail Loss Prevention | Kamloops & BC Interior | Sequoia Security",
    metaDescription:
      "Loss-prevention officers and strategy for Interior retailers. Reduce shrink and keep your floor calm with lawful, professional, well-documented coverage.",
  },
  {
    slug: "event-security",
    name: "Event Security Services",
    shortName: "Event Security",
    family: "protective",
    tagline: "Crowds managed calmly, from the gate to the last guest out.",
    summary:
      "Planning and staffing for events of all sizes, access control, crowd flow, and a calm, professional presence that keeps the focus on the event, not the security.",
    included: [
      "Event security planning and risk assessment",
      "Access control, ticketing support, and bag checks",
      "Crowd-flow and capacity management",
      "Guest assistance and de-escalation-first approach",
      "Coordination with venues, organisers, and first responders",
      "Post-event incident summary",
    ],
    howItWorks: [
      {
        title: "Plan",
        detail:
          "We assess the venue, expected crowd, and risks, then build a staffing and access plan with the organiser.",
      },
      {
        title: "Staff",
        detail:
          "Trained officers manage entries, crowd flow, and any incidents with a calm, de-escalation-first approach.",
      },
      {
        title: "Debrief",
        detail:
          "After the event you get a clear summary of what happened and what to adjust for next time.",
      },
    ],
    fitsIndustries: ["campus", "retail", "government"],
    faqs: [
      {
        q: "What size of event can you staff?",
        a: "From small private functions to larger community events. Tell us the venue and expected attendance and we'll scope an appropriate plan.",
      },
      {
        q: "How far in advance should we book?",
        a: "Earlier is better, it lets us assess the venue and plan properly. Reach out as soon as you have a date and a rough headcount.",
      },
    ],
    image: "/images/services/service-special-events-portrait.webp",
    metaTitle: "Event Security Services | Kamloops | Sequoia Security",
    metaDescription:
      "Event security planning and staffing for the BC Interior, access control, crowd flow, and a calm professional presence from gate to close.",
  },
  {
    slug: "parking-management",
    name: "Parking Management",
    shortName: "Parking Management",
    family: "protective",
    tagline: "Orderly, monitored parking that protects access and revenue.",
    summary:
      "Parking enforcement, monitoring, and access management for lots, buildings, and facilities, keeping spaces available for the people who should have them.",
    included: [
      "Parking enforcement and patrols",
      "Permit and access verification",
      "Monitoring of lots and structures",
      "Signage and policy guidance",
      "Incident and violation documentation",
      "Coordination with property management",
    ],
    howItWorks: [
      {
        title: "Set policy",
        detail:
          "We help define clear parking rules, signage, and permit structures that match how your property is actually used.",
      },
      {
        title: "Enforce",
        detail:
          "Officers patrol and enforce consistently and fairly, keeping spaces available for authorised users.",
      },
      {
        title: "Report",
        detail:
          "Violations and incidents are documented so you have a clear record and can refine the policy over time.",
      },
    ],
    fitsIndustries: ["office-commercial", "healthcare", "campus", "retail"],
    faqs: [
      {
        q: "Do you manage both surface lots and parkades?",
        a: "Yes, we tailor monitoring and enforcement to the layout, whether it's an open lot or a multi-level structure.",
      },
    ],
    image: "/images/services/service-parking-portrait.webp",
    metaTitle: "Parking Management & Enforcement | Kamloops | Sequoia Security",
    metaDescription:
      "Parking enforcement, monitoring, and access management for Interior properties, keeping spaces available for authorised users, with clear documentation.",
  },
  {
    slug: "investigations",
    name: "Investigations & Risk Management",
    shortName: "Investigations & Risk",
    family: "protective",
    tagline: "Discreet, professional answers when something doesn't add up.",
    summary:
      "Workplace and loss investigations, risk assessments, and security consulting, practical findings you can act on, handled with discretion.",
    included: [
      "Workplace and incident investigations",
      "Loss and theft investigations",
      "Security risk assessments and surveys",
      "Practical, prioritised recommendations",
      "Clear, documented findings",
      "Discretion throughout",
    ],
    howItWorks: [
      {
        title: "Scope",
        detail:
          "We agree on the question to be answered and the boundaries of the work before anything begins.",
      },
      {
        title: "Investigate",
        detail:
          "We gather facts methodically and discreetly, keeping the process professional and lawful at every step.",
      },
      {
        title: "Advise",
        detail:
          "You receive clear, documented findings and prioritised recommendations you can actually act on.",
      },
    ],
    fitsIndustries: ["office-commercial", "industrial", "retail", "government"],
    faqs: [
      {
        q: "Is the process confidential?",
        a: "Yes. Discretion is central to this work, we agree on scope and handling up front and keep the process professional throughout.",
      },
    ],
    image: "/images/services/service-investigations-portrait.webp",
    metaTitle: "Investigations & Risk Management | Kamloops | Sequoia Security",
    metaDescription:
      "Discreet workplace and loss investigations, risk assessments, and security consulting for BC-Interior organisations, practical findings you can act on.",
  },

  // ───────────────────────── FAMILY B, TECHNOLOGY ─────────────────────────
  {
    slug: "operations-centre",
    name: "Operations Centre, 24/7 Monitoring",
    shortName: "Operations Centre",
    family: "technology",
    tagline: "Eyes on your site around the clock, with a human ready to act.",
    summary:
      "Continuous monitoring of alarms, video, and access events, paired with trained dispatch, so an alert becomes action, not just a notification on someone's phone.",
    included: [
      "24/7 alarm and event monitoring",
      "Live and recorded video monitoring",
      "Verified-response dispatch to reduce false alarms",
      "Escalation procedures defined with you",
      "Coordination with on-site and patrol officers",
      "Activity logging and reporting",
    ],
    howItWorks: [
      {
        title: "Connect",
        detail:
          "We integrate your alarms, cameras, and access events into a monitored stream with escalation rules set with you.",
      },
      {
        title: "Monitor",
        detail:
          "Trained operators watch for genuine events around the clock and verify before escalating, cutting false dispatches.",
      },
      {
        title: "Respond",
        detail:
          "A real alert triggers a real response, dispatching patrol, notifying you, and coordinating with authorities as agreed.",
      },
    ],
    fitsIndustries: ["industrial", "warehouse", "government", "healthcare"],
    faqs: [
      {
        q: "Do you monitor cameras and alarms from other vendors?",
        a: "In many cases, yes, we'll review your existing systems and confirm what can be integrated into monitoring. Tell us what you have installed.",
      },
      {
        q: "How do you reduce false alarms?",
        a: "Operators verify events, often via video, before dispatching, so you're not paying for, or desensitised by, false trips.",
      },
    ],
    image: "/images/services/service-operations-centre-portrait.webp",
    metaTitle: "24/7 Security Monitoring & Operations Centre | Sequoia Security",
    metaDescription:
      "Round-the-clock monitoring of alarms, video, and access events with trained dispatch for the BC Interior, verified response that turns alerts into action.",
  },
  {
    slug: "integrated-systems",
    name: "Integrated Security Systems",
    shortName: "Integrated Systems",
    family: "technology",
    tagline: "One coherent system instead of four that don't talk to each other.",
    summary:
      "Design and integration of cameras, access, alarms, and monitoring into a single, manageable system, specified honestly around what your site actually needs.",
    included: [
      "Security system design and consulting",
      "Integration of video, access, and alarm systems",
      "Vendor-neutral, needs-first specification",
      "Scalable design that grows with you",
      "Documentation and handover",
      "Optional ongoing monitoring and support",
    ],
    howItWorks: [
      {
        title: "Assess",
        detail:
          "We start with your risks and goals, not a product catalogue, and document what your site actually requires.",
      },
      {
        title: "Design",
        detail:
          "We specify a coherent system where the pieces work together, sized to your budget and built to scale.",
      },
      {
        title: "Integrate",
        detail:
          "We coordinate installation and integration, then hand over documented, working systems, with monitoring available if you want it.",
      },
    ],
    fitsIndustries: ["industrial", "office-commercial", "government", "warehouse"],
    faqs: [
      {
        q: "Do I have to replace my existing equipment?",
        a: "Not necessarily. We assess what you have and integrate where it makes sense, recommending replacements only where they genuinely add value.",
      },
    ],
    image: "/images/services/service-integrated-systems-portrait.webp",
    metaTitle: "Integrated Security Systems Design | Sequoia Security",
    metaDescription:
      "Vendor-neutral design and integration of video, access, and alarm systems for BC-Interior sites, one coherent system specified around your real needs.",
  },
  {
    slug: "alarm-systems",
    name: "Alarm Systems",
    shortName: "Alarm Systems",
    family: "technology",
    tagline: "Intrusion detection that's actually watched, not just installed.",
    summary:
      "Intrusion and alarm systems specified, installed, and, crucially, backed by real monitoring and response, so an alarm leads to action.",
    included: [
      "Intrusion alarm design and installation",
      "Door, motion, and entry-point detection",
      "Integration with monitoring and dispatch",
      "Verified-response procedures",
      "Testing and maintenance guidance",
      "Clear user training",
    ],
    howItWorks: [
      {
        title: "Specify",
        detail:
          "We identify the entry points and risks that matter and design detection coverage around them.",
      },
      {
        title: "Install",
        detail:
          "Equipment is installed cleanly and tested, with your team trained on day-to-day use.",
      },
      {
        title: "Monitor",
        detail:
          "Alarms feed into monitoring with verified-response procedures, so a trip becomes a response rather than a missed notification.",
      },
    ],
    fitsIndustries: ["retail", "office-commercial", "warehouse", "industrial"],
    faqs: [
      {
        q: "Can you monitor an alarm system I already have?",
        a: "Often, yes. We'll review your current system and confirm whether it can be connected to monitoring and verified response.",
      },
    ],
    image: "/images/services/service-alarm-systems-portrait.webp",
    metaTitle: "Alarm Systems & Monitoring | Kamloops | Sequoia Security",
    metaDescription:
      "Intrusion alarm systems for the BC Interior, specified, installed, and backed by real monitoring and verified response so an alarm leads to action.",
  },
  {
    slug: "access-control",
    name: "Access Control",
    shortName: "Access Control",
    family: "technology",
    tagline: "Know who can go where, and have a record of who did.",
    summary:
      "Access-control systems for doors, gates, and restricted areas, managing who gets in, when, and keeping a clear record for when you need it.",
    included: [
      "Card, fob, and credential-based access",
      "Door, gate, and restricted-area control",
      "Scheduling and permission management",
      "Audit trails and access reporting",
      "Integration with alarms and video",
      "Scalable from one door to many sites",
    ],
    howItWorks: [
      {
        title: "Map access",
        detail:
          "We map who needs to go where and when, and which areas need to be restricted.",
      },
      {
        title: "Implement",
        detail:
          "We install and configure credentials, schedules, and permissions to match, integrated with your other systems where useful.",
      },
      {
        title: "Manage",
        detail:
          "Permissions are easy to update, and every entry is logged, so you always have an accurate record.",
      },
    ],
    fitsIndustries: ["office-commercial", "healthcare", "government", "industrial"],
    faqs: [
      {
        q: "Can access control integrate with our cameras and alarms?",
        a: "Yes, that's often the point. Tying access events to video and alarms gives you a far clearer picture than any one system alone.",
      },
    ],
    image: "/images/services/service-access-control-portrait.webp",
    metaTitle: "Access Control Systems | Kamloops | Sequoia Security",
    metaDescription:
      "Access-control systems for BC-Interior sites, manage who gets in, when, and keep a clear audit trail. Integrates with alarms and video.",
  },
  {
    slug: "video-surveillance",
    name: "Video Surveillance",
    shortName: "Video Surveillance",
    family: "technology",
    tagline: "Cameras placed where they matter, and footage you can actually use.",
    summary:
      "CCTV and video-surveillance design and installation, with optional live monitoring, coverage planned for evidence quality, not just camera count.",
    included: [
      "Camera system design and placement planning",
      "Indoor and outdoor coverage",
      "Recording, storage, and retention setup",
      "Optional live monitoring from the operations centre",
      "Remote viewing configuration",
      "Footage-retrieval guidance",
    ],
    howItWorks: [
      {
        title: "Plan coverage",
        detail:
          "We plan placement for the angles and image quality that actually produce usable footage, not just more cameras.",
      },
      {
        title: "Install",
        detail:
          "Cameras, recording, and storage are installed and configured, with remote viewing set up for you.",
      },
      {
        title: "Watch (optional)",
        detail:
          "Add live monitoring from our operations centre so important events are seen as they happen, not just recorded.",
      },
    ],
    fitsIndustries: ["retail", "warehouse", "industrial", "government"],
    faqs: [
      {
        q: "Will I be able to view my cameras remotely?",
        a: "Yes, we configure secure remote viewing so you can check your site from your phone or computer.",
      },
      {
        q: "How long is footage kept?",
        a: "Retention depends on your storage and needs; we'll recommend a sensible retention period and set it up with you.",
      },
    ],
    image: "/images/services/service-video-surveillance-portrait.webp",
    metaTitle: "Video Surveillance & CCTV | Kamloops | Sequoia Security",
    metaDescription:
      "CCTV and video-surveillance design and installation for the BC Interior, with optional live monitoring, coverage planned for usable evidence.",
  },
];

// ───────────────────────── helpers ─────────────────────────
export const protectiveServices = services.filter((s) => s.family === "protective");
export const technologyServices = services.filter((s) => s.family === "technology");

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Only these four services have real portrait photography on disk; the rest
 * fall back to CSS art (ServiceCard) or an image-less hero. Keep in sync with
 * the files in /public/images/services.
 */
export const servicePhotoSlugs = new Set<string>([
  "guard-services",
  "mobile-patrol",
  "loss-prevention",
  "event-security",
  "parking-management",
  "investigations",
  "operations-centre",
  "integrated-systems",
  "alarm-systems",
  "access-control",
  "video-surveillance",
]);
export const hasServicePhoto = (slug: string) => servicePhotoSlugs.has(slug);

export const serviceAccent = (family: ServiceFamily) =>
  family === "technology" ? "mint" : "ember";

export const familyMeta: Record<
  ServiceFamily,
  { label: string; eyebrow: string; blurb: string }
> = {
  protective: {
    label: "Protective Services",
    eyebrow: "People on the ground",
    blurb: "Trained, licensed officers, local faces you can call by name.",
  },
  technology: {
    label: "Security Technology",
    eyebrow: "Systems & monitoring",
    blurb: "Sensible, integrated technology, watched by real people.",
  },
};
