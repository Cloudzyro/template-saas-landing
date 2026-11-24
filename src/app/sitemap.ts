import type { MetadataRoute } from "next";
import { posts } from "@/content/site";
import { siteUrl } from "@/lib";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/blog/`, changeFrequency: "weekly", priority: 0.6 },
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
