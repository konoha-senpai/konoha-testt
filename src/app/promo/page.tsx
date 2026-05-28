import type { Metadata } from "next";
import { ArticleListPage } from "@/components/ArticleListPage";
import { getPromoArticles } from "@/lib/articles";
import { buildPageTitle } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const meta = site.web.pageMeta.promo;
  return {
    title: buildPageTitle(meta.title),
    description: meta.description,
    keywords: [...site.seo.keywords, ...meta.keywords],
    alternates: { canonical: `${site.siteUrl}/promo` },
  };
}

export default async function PromoPage() {
  const site = await getSiteSettings();
  const articles = await getPromoArticles();

  return (
    <ArticleListPage
      title={site.web.pageMeta.promo.title}
      description={site.web.pageContent.promoIntro}
      articles={articles}
      emptyMessage="Belum ada artikel promo. Stay tuned — biasanya rame tiap weekend."
    />
  );
}
