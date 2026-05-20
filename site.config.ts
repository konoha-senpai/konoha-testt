/**
 * Konfigurasi utama situs — ubah file ini saat link tombol berubah.
 * Deploy ulang ke Vercel setelah mengedit (atau trigger redeploy).
 */
export const siteConfig = {
  name: "AlfaGaming Hub",
  domain: "alfagaming.web.id",
  description:
    "AlfaGaming Hub (alfagaminghub) — portal berita harian alfagaming, alpha gaming, Mobile Legends, esports, dan komunitas gaming Indonesia.",
  keywords: [
    "alfagaming",
    "alfagaminghub",
    "alfa gaming hub",
    "alfagaming hub",
    "alpha gaming",
    "alfa gaming",
    "berita alfagaming",
    "berita alfagaminghub",
    "alfagaming indonesia",
    "alfagaminghub indonesia",
    "portal alfagaming",
    "portal alfagaminghub",
    "mobile legends news",
    "gaming indonesia",
    "esports indonesia",
    "komunitas gaming",
  ],
  locale: "id_ID",
  author: "Redaksi AlfaGaming Hub",

  /** Tombol aksi — ganti URL di bawah ini kapan saja */
  links: {
    join: "https://example.com/daftar",
    login: "https://example.com/login",
    explore: "https://example.com/jelajahi",
  },

  social: {
    twitter: "",
    instagram: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
