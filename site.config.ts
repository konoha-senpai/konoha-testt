/**
 * Konfigurasi utama situs — ubah file ini saat link tombol berubah.
 * Deploy ulang ke Vercel setelah mengedit (atau trigger redeploy).
 */
export const siteConfig = {
  name: "KonohaSlourtz",
  domain: "konohaslourtz.web.id",
  subdomainSlot: "slot.konohaslourtz.web.id",
  slotUrl: "https://slot.konohaslourtz.web.id",
  description:
    "KonohaSlourtz — portal berita game, tips pro player, dan komunitas esports terpercaya. Update patch, panduan MLBB, build item, dan jadwal turnamen gaming Indonesia.",
  keywords: [
    "konohaslourtz",
    "KonohaSlourtz",
    "konoha",
    "konoha games",
    "tips trik mlbb terbaru",
    "update patch note game",
    "panduan strategi pro player",
    "berita esports indonesia",
    "build item terbaik",
    "jadwal turnamen gaming",
    "mobile legends",
    "gaming indonesia",
  ],
  locale: "id_ID",
  author: "Redaksi KonohaSlourtz",
  contactEmail: "kontak@konohaslourtz.web.id",

  /** CTA platform main (subdomain slot) */
  links: {
    join: "https://slot.konohaslourtz.web.id/daftar",
    login: "https://slot.konohaslourtz.web.id/login",
    explore: "https://slot.konohaslourtz.web.id",
  },

  social: {
    telegram: "https://t.me/konohaslourtz",
    twitter: "",
    instagram: "",
    discord: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
