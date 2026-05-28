import { getStore, type StoreArticle } from "./store";
import { markdownToHtml } from "./markdown";
import { sanitizeEmbedHtml } from "./embeds";

export type ArticleMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  cover?: string;
  featured?: boolean;
};

export type Article = ArticleMeta & {
  contentHtml: string;
  embedHtml?: string;
};

function toMeta(a: StoreArticle): ArticleMeta {
  return {
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    date: a.date,
    category: a.category,
    tags: a.tags,
    cover: a.cover,
    featured: a.featured,
  };
}

export async function getArticleSlugs(): Promise<string[]> {
  const store = await getStore();
  return store.articles.map((a) => a.slug);
}

export async function getAllArticlesMeta(): Promise<ArticleMeta[]> {
  const store = await getStore();
  return store.articles
    .map(toMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticlesByCategoryMatch(
  matcher: (category: string) => boolean
): Promise<ArticleMeta[]> {
  const all = await getAllArticlesMeta();
  return all.filter((a) => matcher(a.category.toLowerCase()));
}

export async function getBeritaArticles(): Promise<ArticleMeta[]> {
  return getArticlesByCategoryMatch((cat) => {
    if (cat.includes("promo")) return false;
    if (cat.includes("panduan") || cat.includes("tutorial")) return false;
    return true;
  });
}

export async function getPromoArticles(): Promise<ArticleMeta[]> {
  return getArticlesByCategoryMatch((cat) => cat.includes("promo"));
}

export async function getPanduanArticles(): Promise<ArticleMeta[]> {
  return getArticlesByCategoryMatch(
    (cat) => cat.includes("panduan") || cat.includes("tutorial")
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const store = await getStore();
  const item = store.articles.find((a) => a.slug === slug);
  if (!item) return null;

  const contentHtml = await markdownToHtml(item.content);
  const embedHtml = item.embedHtml
    ? sanitizeEmbedHtml(item.embedHtml)
    : undefined;

  return { ...toMeta(item), contentHtml, embedHtml };
}

export function formatDate(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export function getCategories(articles: ArticleMeta[]): string[] {
  return [...new Set(articles.map((a) => a.category))].filter(Boolean);
}
