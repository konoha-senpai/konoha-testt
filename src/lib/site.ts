import { getStore } from "./store";
import { siteConfig } from "../../site.config";

export async function getSiteSettings() {
  const store = await getStore();
  return {
    name: siteConfig.name,
    domain: siteConfig.domain,
    author: siteConfig.author,
    locale: siteConfig.locale,
    links: store.links,
    favicon: store.favicon || "/favicon.png",
    logo: store.logo || "/logo.png",
    heroImage: store.heroImage,
    seo: store.seo,
    siteUrl: `https://${siteConfig.domain}`,
  };
}
