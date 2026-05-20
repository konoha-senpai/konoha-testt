/**
 * Konfigurasi utama situs — ubah file ini saat link tombol berubah.
 * Deploy ulang ke Vercel setelah mengedit (atau trigger redeploy).
 */
export const siteConfig = {
  name: "AlfaGaming",
  domain: "alfagaming.web.id",
  description:
    "Portal berita harian AlfaGaming — update terbaru seputar gaming, esports, promo, dan komunitas AlfaGaming di Indonesia.",
  keywords: [
    "alfagaming",
    "alpha gaming",
    "alfa gaming",
    "berita alfagaming",
    "berita alpha gaming",
    "alfagaming indonesia",
    "gaming indonesia",
    "esports indonesia",
    "mobile legends news",
    "komunitas gaming",
  ],
  locale: "id_ID",
  author: "Redaksi AlfaGaming",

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
