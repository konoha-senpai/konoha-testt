import { HomePageContent } from "@/components/HomePageContent";
import { getAllArticlesMeta } from "@/lib/articles";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const site = await getSiteSettings();
  const articles = await getAllArticlesMeta();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured?.slug);

  return (
    <HomePageContent
      site={site}
      articles={articles}
      featured={featured}
      rest={rest}
    />
  );
}
