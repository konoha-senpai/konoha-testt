import type { MetadataRoute } from "next";
import { getArticleSlugs } from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSiteSettings();
  const slugs = await getArticleSlugs();

  return [
    {
      url: site.siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...slugs.map((slug) => ({
      url: `${site.siteUrl}/berita/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
