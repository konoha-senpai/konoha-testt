import type { Metadata } from "next";
import { ArticleListPage } from "@/components/ArticleListPage";
import { getBeritaArticles } from "@/lib/articles";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.berita;
  const title = buildPageTitle(meta.title);
  const description = meta.description;

  return {
    title,
    description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/berita` },
  };
}

export default async function BeritaPage() {
  const site = await getSiteSettings();
  const articles = await getBeritaArticles();

  return (
    <ArticleListPage
      title={site.web.pageMeta.berita.title}
      description={site.web.pageContent.beritaIntro}
      articles={articles}
    />
  );
}
