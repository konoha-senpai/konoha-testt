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
    author: siteConfig.author,
    locale: siteConfig.locale,
    links: store.links,
    favicon: store.favicon || "/favicon.png",
    logo: store.logo || "/logo.png",
    heroImage: store.heroImage,
    seo,
    siteUrl,
  };
}
