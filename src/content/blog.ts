/**
 * Original, local blog content (01 §1.1, replaces the three plagiarized
 * Paladin posts that must be removed). Topics are regional and specific, which
 * is both honest and far better for local SEO than generic filler.
 *
 * Authored as typed blocks (not MDX) to stay type-safe and avoid build-time
 * config; renders identically. Dates are fixed strings (no Date.now in build).
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date */
  date: string;
  readMinutes: number;
  category: string;
  image: string; // duotone header slot (03 §10)
  body: Block[];
}

export const posts: Post[] = [
  {
    slug: "bc-security-licensing-what-it-means",
    title: "What BC's security-licensing rules mean for your business",
    excerpt:
      "Hiring a security provider in BC? Here's what licensing actually covers, why it matters, and the questions worth asking before you sign.",
    date: "2026-02-18",
    readMinutes: 5,
    category: "Compliance",
    image: "/images/blog/blog-licensing-duotone-wide.webp",
    body: [
      {
        type: "p",
        text: "Security is one of the few services where the people you hire are licensed by the province, and for good reason. In British Columbia, both security businesses and the individual officers they employ operate under the Security Services Act. If you're buying security, understanding the basics protects you from a surprisingly common problem: providers who cut corners on licensing.",
      },
      { type: "h2", text: "What licensing actually covers" },
      {
        type: "p",
        text: "At a high level, BC licensing means two things. First, the company holding the contract is licensed to provide security services. Second, the individual officers on your site hold their own valid security worker licences and have passed the required background checks. Both matter, a licensed company can still place an unlicensed or unvetted person on your property if it's careless.",
      },
      { type: "h2", text: "Why it matters to you" },
      {
        type: "ul",
        items: [
          "Liability: unlicensed security can expose you, not just the provider, if something goes wrong.",
          "Conduct: licensed officers are trained and accountable to a provincial standard.",
          "Trust: clients, tenants, and insurers increasingly expect proof of proper licensing.",
        ],
      },
      { type: "h2", text: "Questions worth asking any provider" },
      {
        type: "ul",
        items: [
          "Is your business currently licensed under the BC Security Services Act?",
          "Are the specific officers assigned to my site individually licensed and background-checked?",
          "Can you show proof of insurance and bonding?",
          "Who is my named point of contact, and are they local?",
        ],
      },
      {
        type: "p",
        text: "A reputable provider will answer all of these without hesitation. If you get vague answers, treat that as the answer. At Sequoia, our officers are licensed and vetted before they ever set foot on a site, and we're happy to show our credentials.",
      },
    ],
  },
  {
    slug: "mobile-patrol-response-times-kamloops",
    title: "How fast should mobile patrol actually respond in Kamloops?",
    excerpt:
      "Response time is the whole point of mobile patrol, so why won't most providers commit to one? Here's how to think about it honestly.",
    date: "2026-03-09",
    readMinutes: 4,
    category: "Mobile Patrol",
    image: "/images/blog/blog-patrol-duotone-wide.webp",
    body: [
      {
        type: "p",
        text: "If you're paying for mobile patrol or alarm response, the single most important number is how long it takes for someone to actually arrive. Yet it's the number many providers are most reluctant to put in writing. There's a reason for that, and understanding it helps you buy smarter.",
      },
      { type: "h2", text: "Why response time is hard to promise" },
      {
        type: "p",
        text: "Honest response targets depend on real factors: how far your site is from where patrols already operate, the time of day, weather, and how many other sites a provider is covering at once. A national vendor running routes out of a distant hub simply can't promise a tight number for a property in the Interior, so they often won't promise anything specific at all.",
      },
      { type: "h2", text: "What a straight answer looks like" },
      {
        type: "ul",
        items: [
          "A target stated in your agreement, not a vague 'as soon as possible'.",
          "A target that reflects your actual location, not a one-size-fits-all figure.",
          "Documentation, time-stamped, photo-verified reports proving each visit happened.",
        ],
      },
      {
        type: "p",
        text: "Being local is the advantage here. Because we operate in and around Kamloops, we can commit to response targets we're confident we can meet, and we state them plainly. If we can't reliably reach your site quickly, we'll tell you that too, which is more useful than a promise no one intends to keep.",
      },
    ],
  },
  {
    slug: "retail-shrink-bc-interior",
    title: "Retail shrink in the Interior: what we see and what works",
    excerpt:
      "Theft is up and staff are stretched. Here's a practical, customer-friendly way to reduce shrink without turning your store into a fortress.",
    date: "2026-04-22",
    readMinutes: 5,
    category: "Loss Prevention",
    image: "/images/blog/blog-retail-duotone-wide.webp",
    body: [
      {
        type: "p",
        text: "Retailers across the BC Interior are dealing with the same squeeze: rising theft, thinner margins, and staff who are understandably wary of confrontation. The instinct is to lock everything down, but heavy-handed security can cost you more in lost customers than it saves in shrink. There's a better balance.",
      },
      { type: "h2", text: "Start with where loss actually happens" },
      {
        type: "p",
        text: "Shrink isn't evenly spread. It clusters around specific products, blind spots, and times of day. Before adding officers or hardware, it's worth understanding your own patterns, what's walking out, when, and from where. Good loss prevention is targeted, not blanket.",
      },
      { type: "h2", text: "What tends to work" },
      {
        type: "ul",
        items: [
          "Visible deterrence at the right moments, presence where and when loss peaks, not a guard standing idle at the door all day.",
          "Discreet coverage for organised theft, paired with staff who know how to respond safely.",
          "Clear documentation, so repeat offenders and patterns can actually be acted on.",
          "Backing staff up: officers de-escalate so your team never has to choose between safety and stock.",
        ],
      },
      { type: "h2", text: "Keep the floor welcoming" },
      {
        type: "p",
        text: "The goal isn't to make shopping feel like crossing a border. Done well, loss prevention is mostly invisible to honest customers and quietly effective against theft. That balance, protecting margin and staff without chilling the experience, is the whole craft.",
      },
      {
        type: "p",
        text: "If shrink is eating into your store's numbers, a short assessment is usually the fastest way to find the few changes that move the needle most.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
