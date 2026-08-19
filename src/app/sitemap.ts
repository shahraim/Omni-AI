import type { MetadataRoute } from "next";
import { siteConfig, toolSeo } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const toolPages = Object.values(toolSeo)
    .filter((t) => t.path !== "/home" && t.path !== "/subscription" && t.path !== "/profile")
    .map((tool) => ({
      url: `${base}${tool.path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${base}/register`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/login`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...toolPages,
  ];
}
