import type { MetadataRoute } from "next"
import { siteUrl } from "@/data/profile"
import { publishedCaseStudies } from "@/data/case-studies"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/assistant`, changeFrequency: "monthly", priority: 0.6 },
    ...publishedCaseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ]
}
