import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteSettings();
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: "/admin" },
      { userAgent: "*", disallow: "/api/" },
    ],
    sitemap: `${site.siteUrl}/sitemap.xml`,
  };
}
