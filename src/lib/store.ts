import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { head, put } from "@vercel/blob";
import {
  blobSetupHint,
  getBlobClientOptions,
  hasBlobConfigured,
} from "./blob-client";
import {
  buildDefaultStore,
  type SiteStore,
  type StoreArticle,
} from "./store-types";

export type {
  SiteStore,
  StoreArticle,
  StoreBrand,
  StoreTheme,
} from "./store-types";
export { DEFAULT_BRAND, DEFAULT_THEME } from "./store-types";

const storePath = path.join(process.cwd(), "data", "store.json");
const articlesDir = path.join(process.cwd(), "content", "articles");
const publicDir = path.join(process.cwd(), "public");
const BLOB_STORE_PATH = "konoha/store.json";

const defaultStore = buildDefaultStore();

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string")
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  return [];
}

function importMarkdownArticles(): StoreArticle[] {
  try {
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
          embedHtml: data.embedHtml ? String(data.embedHtml) : undefined,
        };
      });
  } catch {
    return [];
  }
}

function mergeStore(parsed: Partial<SiteStore>): SiteStore {
  return {
    ...defaultStore,
    ...parsed,
    links: { ...defaultStore.links, ...parsed.links },
    brand: { ...defaultStore.brand, ...parsed.brand },
    theme: { ...defaultStore.theme, ...parsed.theme },
    seo: { ...defaultStore.seo, ...parsed.seo },
    web: {
      ...defaultStore.web,
      ...parsed.web,
      pageMeta: {
        ...defaultStore.web.pageMeta,
        ...parsed.web?.pageMeta,
        berita: {
          ...defaultStore.web.pageMeta.berita,
          ...parsed.web?.pageMeta?.berita,
        },
        promo: {
          ...defaultStore.web.pageMeta.promo,
          ...parsed.web?.pageMeta?.promo,
        },
        panduan: {
          ...defaultStore.web.pageMeta.panduan,
          ...parsed.web?.pageMeta?.panduan,
        },
        komunitas: {
          ...defaultStore.web.pageMeta.komunitas,
          ...parsed.web?.pageMeta?.komunitas,
        },
        about: {
          ...defaultStore.web.pageMeta.about,
          ...parsed.web?.pageMeta?.about,
        },
        disclaimer: {
          ...defaultStore.web.pageMeta.disclaimer,
          ...parsed.web?.pageMeta?.disclaimer,
        },
        dmca: {
          ...defaultStore.web.pageMeta.dmca,
          ...parsed.web?.pageMeta?.dmca,
        },
        contact: {
          ...defaultStore.web.pageMeta.contact,
          ...parsed.web?.pageMeta?.contact,
        },
      },
      pageContent: {
        ...defaultStore.web.pageContent,
        ...parsed.web?.pageContent,
      },
    },
    articles: parsed.articles ?? [],
  };
}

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
  try {
    if (!fs.existsSync(storePath)) return null;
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
  } catch {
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
  try {
    let store: SiteStore | null = null;

    if (hasBlobStorage()) {
      try {
        store = await readStoreFromBlob();
      } catch (err) {
        console.error("Blob read error:", err);
      }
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
        try { writeStoreToFile(store); } catch {}
      }
    }

    if (store.articles.length === 0) {
      const imported = importMarkdownArticles();
      if (imported.length > 0) {
        store = { ...store, articles: imported };
        if (canWriteFilesystem()) {
          try { writeStoreToFile(store); } catch {}
        }
      }
    }

    return applyEnvLinks(store);
  } catch (err) {
    console.error("Fatal error in getStore:", err);
    return {
      ...defaultStore,
      articles: [],
    };
  }
}

export async function saveStore(store: SiteStore): Promise<void> {
  if (hasBlobStorage()) {
    await writeStoreToBlob(store);
    if (canWriteFilesystem()) {
      try {
        writeStoreToFile(store);
      } catch {
        /* mirror opsional */
      }
    }
    return;
  }

  if (canWriteFilesystem()) {
    writeStoreToFile(store);
    return;
  }

  throw new Error(
    "Penyimpanan tidak tersedia di server ini. Aktifkan Vercel Blob: Project → Storage → Create Blob Store → Connect, lalu redeploy."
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
    const { url } = await put("konoha/favicon.png", buffer, {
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
    const { url } = await put("konoha/logo.png", buffer, {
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
