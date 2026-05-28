import type { MetadataRoute } from "next";
import { SEO_BRAND, SEO_DEFAULT } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_BRAND,
    short_name: "KonohaSlourtz",
    description: SEO_DEFAULT.description,
    start_url: "/",
    display: "standalone",
    background_color: "#faf6f0",
    theme_color: "#b8a9e8",
    lang: "id",
    orientation: "portrait-primary",
    categories: ["games", "entertainment", "news"],
    icons: [
      { src: "/favicon.png", sizes: "any", type: "image/png" },
      { src: "/logo.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
