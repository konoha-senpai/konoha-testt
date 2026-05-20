import type { MetadataRoute } from "next";
import { getAllArticlesMeta } from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";
import { SEO_HUB_PATH } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSiteSettings();
  const articles = await getAllArticlesMeta();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: site.siteUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${site.siteUrl}${SEO_HUB_PATH}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${site.siteUrl}/berita/${article.slug}`,
    lastModified: article.date ? new Date(article.date) : now,
    changeFrequency: "weekly" as const,
    priority: article.featured ? 0.9 : 0.8,
  }));

  return [...staticPages, ...articlePages];
}
