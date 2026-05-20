import { getStore, type StoreArticle } from "./store";
import { markdownToHtml } from "./markdown";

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

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const store = await getStore();
  const item = store.articles.find((a) => a.slug === slug);
  if (!item) return null;

  const contentHtml = await markdownToHtml(item.content);
  return { ...toMeta(item), contentHtml };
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
