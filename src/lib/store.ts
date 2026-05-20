import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { head, put } from "@vercel/blob";
import {
  blobSetupHint,
  getBlobClientOptions,
  hasBlobConfigured,
} from "./blob-client";
import { siteConfig } from "../../site.config";

const storePath = path.join(process.cwd(), "data", "store.json");
const articlesDir = path.join(process.cwd(), "content", "articles");
const publicDir = path.join(process.cwd(), "public");
const BLOB_STORE_PATH = "alfagaming/store.json";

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

function mergeStore(parsed: Partial<SiteStore>): SiteStore {
  return {
    ...defaultStore,
    ...parsed,
    links: { ...defaultStore.links, ...parsed.links },
    seo: { ...defaultStore.seo, ...parsed.seo },
    articles: parsed.articles ?? [],
  };
}

/** Override link dari Environment Variables (Vercel) */
export function applyEnvLinks(store: SiteStore): SiteStore {
  const join = process.env.LINK_JOIN;
  const login = process.env.LINK_LOGIN;
  const explore = process.env.LINK_EXPLORE;
  if (!join && !login && !explore) return store;
  return {
    ...store,
    links: {
      join: join || store.links.join,
      login: login || store.links.login,
      explore: explore || store.links.explore,
    },
  };
}

function canWriteFilesystem(): boolean {
  if (process.env.VERCEL === "1") return false;
  try {
    const dir = path.dirname(storePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function hasBlobStorage(): boolean {
  return hasBlobConfigured();
}

function readStoreFromFile(): SiteStore | null {
  if (!fs.existsSync(storePath)) return null;
  try {
    const parsed = JSON.parse(
      fs.readFileSync(storePath, "utf8")
    ) as Partial<SiteStore>;
    return mergeStore(parsed);
  } catch {
    return null;
  }
}

async function readStoreFromBlob(): Promise<SiteStore | null> {
  if (!hasBlobStorage()) return null;
  try {
    const meta = await head(BLOB_STORE_PATH, {
      ...getBlobClientOptions(),
    });
    const res = await fetch(meta.url);
    if (!res.ok) return null;
    const parsed = (await res.json()) as Partial<SiteStore>;
    return mergeStore(parsed);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("does not exist")) {
      throw new Error(blobSetupHint());
    }
    return null;
  }
}

async function writeStoreToBlob(store: SiteStore): Promise<void> {
  try {
    await put(BLOB_STORE_PATH, JSON.stringify(store, null, 2), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      ...getBlobClientOptions(),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("does not exist")) {
      throw new Error(blobSetupHint());
    }
    throw e;
  }
}

function writeStoreToFile(store: SiteStore): void {
  fs.mkdirSync(path.dirname(storePath), { recursive: true });
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2), "utf8");
}

export async function getStore(): Promise<SiteStore> {
  let store: SiteStore | null = null;

  if (hasBlobStorage()) {
    store = await readStoreFromBlob();
  }

  if (!store) {
    store = readStoreFromFile();
  }

  if (!store) {
    store = {
      ...defaultStore,
      articles: importMarkdownArticles(),
    };
    if (canWriteFilesystem()) {
      writeStoreToFile(store);
    }
  }

  if (store.articles.length === 0) {
    const imported = importMarkdownArticles();
    if (imported.length > 0) {
      store = { ...store, articles: imported };
      if (canWriteFilesystem()) {
        writeStoreToFile(store);
      }
    }
  }

  return applyEnvLinks(store);
}

export async function saveStore(store: SiteStore): Promise<void> {
  if (hasBlobStorage()) {
    await writeStoreToBlob(store);
    if (canWriteFilesystem()) {
      try {
        writeStoreToFile(store);
      } catch {
        /* mirror ke file opsional */
      }
    }
    return;
  }

  if (canWriteFilesystem()) {
    writeStoreToFile(store);
    return;
  }

  throw new Error(
    "Penyimpanan tidak tersedia di server ini. Aktifkan Vercel Blob: Project → Storage → Create Blob Store → Connect, lalu redeploy. Atau set LINK_JOIN, LINK_LOGIN, LINK_EXPLORE di Environment Variables untuk link tombol."
  );
}

export async function createSlug(title: string): Promise<string> {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);

  const store = await getStore();
  let slug = base;
  let i = 1;
  while (store.articles.some((a) => a.slug === slug)) {
    slug = `${base}-${i++}`;
  }
  return slug || `artikel-${Date.now()}`;
}

export async function saveFaviconFile(buffer: Buffer): Promise<string> {
  if (hasBlobStorage()) {
    const { url } = await put("alfagaming/favicon.png", buffer, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "image/png",
      ...getBlobClientOptions(),
    });
    return url;
  }
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, "favicon.png"), buffer);
  return "/favicon.png";
}

export async function saveLogoFile(buffer: Buffer): Promise<string> {
  if (hasBlobStorage()) {
    const { url } = await put("alfagaming/logo.png", buffer, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "image/png",
      ...getBlobClientOptions(),
    });
    return url;
  }
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, "logo.png"), buffer);
  return "/logo.png";
}
