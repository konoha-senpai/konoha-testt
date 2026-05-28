import type { MetadataRoute } from "next";
import { getAllArticlesMeta } from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "/",
  "/berita",
  "/promo",
  "/panduan",
  "/komunitas",
  "/about",
  "/disclaimer",
  "/dmca",
  "/contact",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSiteSettings();
  const articles = await getAllArticlesMeta();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${site.siteUrl}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.85,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${site.siteUrl}/berita/${article.slug}`,
    lastModified: article.date ? new Date(article.date) : now,
    changeFrequency: "weekly" as const,
    priority: article.featured ? 0.9 : 0.8,
  }));

  return [...staticPages, ...articlePages];
}
