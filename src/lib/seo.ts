import { siteConfig } from "../../site.config";

/** Brand & keyword utama — alfagaming + alfagaminghub */
export const SEO_BRAND = "AlfaGaming Hub";
export const SEO_BRAND_ALT = "AlfaGaming";

export const SEO_KEYWORDS = [
  "alfagaming",
  "alfagaminghub",
  "alfa gaming hub",
  "alfagaming hub",
  "alpha gaming",
  "alfa gaming",
  "berita alfagaming",
  "berita alfagaminghub",
  "portal alfagaming",
  "portal alfagaminghub",
  "alfagaming indonesia",
  "alfagaminghub indonesia",
  "mobile legends news",
  "mobile legends indonesia",
  "gaming indonesia",
  "esports indonesia",
  "komunitas alfagaming",
  "komunitas alfagaminghub",
] as const;

export const SEO_DEFAULT = {
  siteTitle: `${SEO_BRAND} — Portal Berita Alfagaming & Alfagaminghub Indonesia`,
  description:
    "AlfaGaming Hub (alfagaminghub) — portal berita harian alfagaming & alpha gaming Indonesia. Update Mobile Legends, esports, promo, dan komunitas pemain di alfagaming.web.id.",
  keywords: [...SEO_KEYWORDS],
  ogImage: "/logo.png",
};

export function getSiteUrl(): string {
  return `https://${siteConfig.domain}`;
}

/** Gabungkan keyword dari store admin dengan keyword inti */
export function mergeSeoKeywords(custom: string[]): string[] {
  const base = new Set<string>([...SEO_KEYWORDS, ...custom.map((k) => k.trim().toLowerCase())]);
  return Array.from(base).filter(Boolean);
}

export function buildPageTitle(pageTitle: string): string {
  return `${pageTitle} | ${SEO_BRAND} — Alfagaming & Alfagaminghub`;
}

export const SEO_HUB_PATH = "/alfagaminghub";
