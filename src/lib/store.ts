import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { siteConfig } from "../../site.config";

const storePath = path.join(process.cwd(), "data", "store.json");
const articlesDir = path.join(process.cwd(), "content", "articles");
const publicDir = path.join(process.cwd(), "public");

export type StoreArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  cover?: string;
  featured?: boolean;
  content: string;
};

export type SiteStore = {
  links: {
    join: string;
    login: string;
    explore: string;
  };
  favicon: string;
  logo: string;
  heroImage: string;
  seo: {
    siteTitle: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  articles: StoreArticle[];
};

const defaultStore: SiteStore = {
  links: { ...siteConfig.links },
  favicon: "/favicon.png",
  logo: "/logo.png",
  heroImage: "",
  seo: {
    siteTitle: `${siteConfig.name} — Berita AlfaGaming & Alpha Gaming Indonesia`,
    description: siteConfig.description,
    keywords: [
      "alfagaming",
      "alpha gaming",
      "alfa gaming",
      "berita alfagaming",
      "berita alpha gaming",
      "alfagaming indonesia",
      "alpha gaming indonesia",
      "mobile legends news",
      "portal alfagaming",
      "gaming indonesia",
    ],
    ogImage: "/logo.png",
  },
  articles: [],
};

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string")
    return raw.split(",").map((t) => t.trim()).filter(Boolean);
  return [];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function importMarkdownArticles(): StoreArticle[] {
  if (!fs.existsSync(articlesDir)) return [];
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(articlesDir, file), "utf8");
      const { data, content } = matter(raw);
      const slug = file.replace(/\.md$/, "");
      return {
        slug,
        title: String(data.title ?? slug),
        excerpt: String(data.excerpt ?? ""),
        date: String(data.date ?? new Date().toISOString().slice(0, 10)),
        category: String(data.category ?? "Berita"),
        tags: parseTags(data.tags),
        cover: data.cover ? String(data.cover) : undefined,
        featured: Boolean(data.featured),
        content: content.trim(),
      };
    });
}

export function getStore(): SiteStore {
  if (!fs.existsSync(storePath)) {
    const seeded: SiteStore = {
      ...defaultStore,
      articles: importMarkdownArticles(),
    };
    fs.mkdirSync(path.dirname(storePath), { recursive: true });
    fs.writeFileSync(storePath, JSON.stringify(seeded, null, 2), "utf8");
    return seeded;
  }

  const parsed = JSON.parse(
    fs.readFileSync(storePath, "utf8")
  ) as Partial<SiteStore>;

  const store: SiteStore = {
    ...defaultStore,
    ...parsed,
    links: { ...defaultStore.links, ...parsed.links },
    seo: { ...defaultStore.seo, ...parsed.seo },
    articles: parsed.articles ?? [],
  };

  if (store.articles.length === 0) {
    store.articles = importMarkdownArticles();
    saveStore(store);
  }

  return store;
}

export function saveStore(store: SiteStore): void {
  fs.mkdirSync(path.dirname(storePath), { recursive: true });
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2), "utf8");
}

export function createSlug(title: string): string {
  const base = slugify(title);
  const store = getStore();
  let slug = base;
  let i = 1;
  while (store.articles.some((a) => a.slug === slug)) {
    slug = `${base}-${i++}`;
  }
  return slug || `artikel-${Date.now()}`;
}

export async function saveFaviconFile(buffer: Buffer): Promise<string> {
  fs.mkdirSync(publicDir, { recursive: true });
  const faviconPath = path.join(publicDir, "favicon.png");
  fs.writeFileSync(faviconPath, buffer);
  return "/favicon.png";
}

export async function saveLogoFile(buffer: Buffer): Promise<string> {
  fs.mkdirSync(publicDir, { recursive: true });
  const logoPath = path.join(publicDir, "logo.png");
  fs.writeFileSync(logoPath, buffer);
  return "/logo.png";
}
