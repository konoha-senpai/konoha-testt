import { getStore } from "./store";
import { siteConfig } from "../../site.config";
import { SEO_DEFAULT, SEO_BRAND, mergeSeoKeywords } from "./seo";

export async function getSiteSettings() {
  const store = await getStore();
  const siteUrl = `https://${siteConfig.domain}`;

  const seo = {
    siteTitle: store.seo.siteTitle || SEO_DEFAULT.siteTitle,
    description: store.seo.description || SEO_DEFAULT.description,
    keywords: mergeSeoKeywords(store.seo.keywords ?? []),
    ogImage: store.seo.ogImage.startsWith("http")
      ? store.seo.ogImage
      : `${siteUrl}${store.seo.ogImage || SEO_DEFAULT.ogImage}`,
  };

  return {
    name: SEO_BRAND,
    nameAlt: siteConfig.name,
    domain: siteConfig.domain,
    slotUrl: siteConfig.slotUrl,
    author: siteConfig.author,
    contactEmail: siteConfig.contactEmail,
    locale: siteConfig.locale,
    links: store.links,
    social: siteConfig.social,
    favicon: store.favicon || "/favicon.png",
    logo: store.logo || "/logo.png",
    heroImage: store.heroImage,
    brand: store.brand,
    theme: store.theme,
    web: store.web,
    seo,
    siteUrl,
  };
}

export type SiteSettings = Awaited<ReturnType<typeof getSiteSettings>>;
