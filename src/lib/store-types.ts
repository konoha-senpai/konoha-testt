import { siteConfig } from "../../site.config";

export type StoreTheme = {
  accent: string;
  accentSecondary: string;
  accentTertiary: string;
  background: string;
  card: string;
  text: string;
  textMuted: string;
  wood: string;
};

export type StoreBrand = {
  displayName: string;
  tagline: string;
  heroTitle: string;
  heroLead: string;
};

export type StoreArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  cover?: string;
  featured?: boolean;
  content: string;
  embedHtml?: string;
};

export type StorePageMeta = {
  title: string;
  description: string;
  keywords: string[];
};

export type StoreWebManager = {
  runningText: string[];
  sidebarCategoryTitle: string;
  sidebarTopKeywordTitle: string;
  sidebarCategories: string[];
  sidebarTopKeywords: string[];
  spotlightTitle: string;
  freshTitle: string;
  homeSeoBanner: string;
  pageMeta: {
    berita: StorePageMeta;
    promo: StorePageMeta;
    panduan: StorePageMeta;
    komunitas: StorePageMeta;
    about: StorePageMeta;
    disclaimer: StorePageMeta;
    dmca: StorePageMeta;
    contact: StorePageMeta;
  };
  pageContent: {
    beritaIntro: string;
    promoIntro: string;
    panduanIntro: string;
    komunitasIntro: string;
    aboutIntro: string;
    disclaimerIntro: string;
    dmcaIntro: string;
    contactIntro: string;
  };
};

export type SiteStore = {
  links: {
    join: string;
    login: string;
    explore: string;
  };
  favicon: string;
  logo: string;
  heroImage: string;
  brand: StoreBrand;
  theme: StoreTheme;
  seo: {
    siteTitle: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  web: StoreWebManager;
  articles: StoreArticle[];
};

export const DEFAULT_THEME: StoreTheme = {
  accent: "#b32019",
  accentSecondary: "#e56a1c",
  accentTertiary: "#d9a43b",
  background: "#170b07",
  card: "#24110b",
  text: "#f9ead2",
  textMuted: "#d8b58b",
  wood: "#4a2114",
};

export const DEFAULT_BRAND: StoreBrand = {
  displayName: "KonohaSlourtz",
  tagline:
    "Portal Berita Game, Tips Pro Player, dan Komunitas Esports Terpercaya",
  heroTitle: "KonohaSlourtz — Berita Game & Esports No Drama",
  heroLead:
    "Santai, meriah, Gen-Z vibes — tapi tetap on point. Patch note, tips MLBB, build item, jadwal turnamen, dan komunitas esports Indonesia. Gas pol buat naik rank & stay update!",
};

export const DEFAULT_WEB_MANAGER: StoreWebManager = {
  runningText: [
    "Tips Trik MLBB",
    "Patch Note",
    "Pro Player",
    "Esports ID",
    "Build Item",
    "Turnamen",
  ],
  sidebarCategoryTitle: "Kategori",
  sidebarTopKeywordTitle: "Top Keywords",
  sidebarCategories: ["Berita", "Promo", "Panduan", "Esports", "Komunitas"],
  sidebarTopKeywords: [
    "Tips Trik MLBB",
    "Patch Note",
    "Pro Player",
    "Esports ID",
    "Build Item",
    "Turnamen",
  ],
  spotlightTitle: "Spotlight",
  freshTitle: "Fresh Drops",
  homeSeoBanner:
    "Portal berita game & esports untuk tips trik MLBB, patch note, build item terbaik, dan jadwal turnamen gaming Indonesia.",
  pageMeta: {
    berita: {
      title: "Berita Game & Esports",
      description:
        "Berita esports Indonesia, update patch note game, dan rangkuman turnamen.",
      keywords: ["berita esports indonesia", "update patch note game"],
    },
    promo: {
      title: "Promo Gaming",
      description:
        "Ringkasan promo dan bonus gaming, cek sebelum klaim agar tetap aman.",
      keywords: ["promo gaming", "bonus game online"],
    },
    panduan: {
      title: "Panduan & Tips Pro Player",
      description:
        "Panduan strategi pro player, tips trik MLBB terbaru, dan build item terbaik.",
      keywords: ["tips trik mlbb terbaru", "build item terbaik"],
    },
    komunitas: {
      title: "Komunitas Esports",
      description:
        "Gabung komunitas KonohaSlourtz untuk diskusi game, tips rank, dan turnamen.",
      keywords: ["komunitas esports indonesia", "tips pro player"],
    },
    about: {
      title: "About",
      description: "Tentang KonohaSlourtz dan misi editorial kami.",
      keywords: ["about konohaslourtz"],
    },
    disclaimer: {
      title: "Disclaimer",
      description: "Disclaimer dan batas tanggung jawab konten website.",
      keywords: ["disclaimer konohaslourtz"],
    },
    dmca: {
      title: "DMCA",
      description: "Kebijakan DMCA dan pelaporan hak cipta.",
      keywords: ["dmca konohaslourtz"],
    },
    contact: {
      title: "Contact",
      description: "Hubungi tim KonohaSlourtz untuk pertanyaan dan kerja sama.",
      keywords: ["contact konohaslourtz"],
    },
  },
  pageContent: {
    beritaIntro:
      "Update harian seputar esports, MPL, patch note, dan scene gaming Indonesia.",
    promoIntro:
      "Kumpulan promo, bonus, dan event spesial. Selalu verifikasi lewat link resmi.",
    panduanIntro:
      "Tips trik MLBB, meta terbaru, build item, dan strategi tim.",
    komunitasIntro:
      "Santai, meriah, no gatekeeping. Diskusi patch, tips rank, esports, dan event bareng.",
    aboutIntro:
      "KonohaSlourtz adalah portal berita game, tips pro player, dan komunitas esports terpercaya.",
    disclaimerIntro:
      "Informasi di website ini disediakan untuk tujuan edukasi dan hiburan seputar gaming.",
    dmcaIntro:
      "Kami menghormati hak cipta dan siap meninjau laporan pelanggaran secara serius.",
    contactIntro:
      "Hubungi tim KonohaSlourtz untuk pertanyaan, kerja sama, atau laporan legal.",
  },
};

export function buildDefaultStore(): SiteStore {
  return {
    links: { ...siteConfig.links },
    favicon: "/favicon.png",
    logo: "/logo.png",
    heroImage: "",
    brand: { ...DEFAULT_BRAND },
    theme: { ...DEFAULT_THEME },
    seo: {
      siteTitle: `${siteConfig.name} — Portal Game Online & Konoha Games Indonesia`,
      description: siteConfig.description,
      keywords: [...siteConfig.keywords],
      ogImage: "/logo.png",
    },
    web: { ...DEFAULT_WEB_MANAGER },
    articles: [],
  };
}
