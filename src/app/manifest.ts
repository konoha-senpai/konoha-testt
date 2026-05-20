import type { MetadataRoute } from "next";
import { SEO_BRAND, SEO_DEFAULT } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_BRAND,
    short_name: "AlfaGaming",
    description: SEO_DEFAULT.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#ff8c00",
    lang: "id",
    orientation: "portrait-primary",
    categories: ["news", "games", "entertainment"],
    icons: [
      {
        src: "/favicon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
