import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { posts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPaths = [
    "",
    "/services",
    "/industries",
    "/service-area",
    "/contact",
    "/company/why-sequoia",
    "/company/the-sequoia-standard",
    "/company/team",
    "/company/careers",
    "/resources/blog",
    "/resources/faq",
    "/legal/privacy",
    "/legal/terms",
    "/legal/cookies",
    "/legal/accessibility",
    "/legal/licensing",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.7,
  }));

  for (const s of services)
    entries.push({ url: `${base}/services/${s.slug}`, changeFrequency: "monthly", priority: 0.8 });
  for (const i of industries)
    entries.push({ url: `${base}/industries/${i.slug}`, changeFrequency: "monthly", priority: 0.7 });
  for (const post of posts)
    entries.push({
      url: `${base}/resources/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly",
      priority: 0.6,
    });

  return entries;
}
