import { siteConfig } from "../../site.config";

export const SEO_BRAND = "KonohaSlourtz";
export const SEO_BRAND_ALT = "Konoha Slourtz";

export const SEO_KEYWORDS = [
  "konohaslourtz",
  "KonohaSlourtz",
  "konoha",
  "konoha games",
  "tips trik mlbb terbaru",
  "update patch note game",
  "panduan strategi pro player",
  "berita esports indonesia",
  "build item terbaik",
  "jadwal turnamen gaming",
  "mobile legends",
  "esports indonesia",
  "gaming indonesia",
] as const;

export const SEO_DEFAULT = {
  siteTitle: `${SEO_BRAND} — Portal Berita Game & Esports Indonesia`,
  description: siteConfig.description,
  keywords: [...SEO_KEYWORDS],
  ogImage: "/logo.png",
};

export function getSiteUrl(): string {
  return `https://${siteConfig.domain}`;
}

export function mergeSeoKeywords(custom: string[]): string[] {
  const base = new Set<string>([
    ...SEO_KEYWORDS,
    ...custom.map((k) => k.trim().toLowerCase()),
  ]);
  return Array.from(base).filter(Boolean);
}

export function buildPageTitle(pageTitle: string): string {
  return `${pageTitle} | ${SEO_BRAND}`;
}

export const SEO_HUB_PATH = "/komunitas";
