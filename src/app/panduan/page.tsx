import type { Metadata } from "next";
import { ArticleListPage } from "@/components/ArticleListPage";
import { getPanduanArticles } from "@/lib/articles";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.panduan;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/panduan` },
  };
}

export default async function PanduanPage() {
  const site = await getSiteSettings();
  const articles = await getPanduanArticles();

  return (
    <ArticleListPage
      title={site.web.pageMeta.panduan.title}
      description={site.web.pageContent.panduanIntro}
      articles={articles}
      emptyMessage="Panduan baru lagi disusun redaksi. Sementara itu, cek Berita untuk update patch."
    />
  );
}
