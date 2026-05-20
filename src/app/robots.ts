import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSiteSettings();
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: "/admin" },
      { userAgent: "*", disallow: "/api/" },
    ],
    sitemap: `${site.siteUrl}/sitemap.xml`,
  };
}
