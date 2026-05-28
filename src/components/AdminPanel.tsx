"use client";

import { useEffect, useState } from "react";
import type { SiteStore, StoreArticle } from "@/lib/store-types";
import { DEFAULT_BRAND, DEFAULT_THEME } from "@/lib/store-types";
import { youtubeEmbedFromUrl, sanitizeEmbedHtml } from "@/lib/embeds";

type Props = { initialStore: SiteStore };

type Tab = "brand" | "media" | "seo" | "web" | "articles";

const EMPTY_DRAFT: Partial<StoreArticle> = {
  title: "",
  excerpt: "",
  category: "Berita",
    tags: ["konohaslourtz", "tips mlbb", "esports indonesia"],
  content: "",
  featured: false,
  cover: "",
  embedHtml: "",
  date: new Date().toISOString().slice(0, 10),
};

export function AdminPanel({ initialStore }: Props) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [store, setStore] = useState<SiteStore>(initialStore);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("brand");
  const [draft, setDraft] = useState<Partial<StoreArticle>>({ ...EMPTY_DRAFT });
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [embedInput, setEmbedInput] = useState("");

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => setAuthed(Boolean(d.authenticated)));
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    setMsg(res.ok ? "Login berhasil." : "Password salah.");
    if (res.ok) setAuthed(true);
  }

  async function saveAll() {
    setLoading(true);
    const res = await fetch("/api/admin/store", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(store),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    setMsg(
      res.ok
        ? "Pengaturan disimpan."
        : (data as { error?: string }).error ||
            "Gagal menyimpan. Di Vercel: aktifkan Blob Storage (lihat README)."
    );
  }

  async function uploadFile(type: "favicon" | "logo", file: File) {
    const fd = new FormData();
    fd.append("type", type);
    fd.append("file", file);
    setLoading(true);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setLoading(false);
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      const path = (data as { path?: string }).path || "";
      setStore((s) => ({
        ...s,
        [type === "favicon" ? "favicon" : "logo"]: path,
        seo: type === "logo" ? { ...s.seo, ogImage: path } : s.seo,
      }));
      setMsg(`${type} diperbarui. Klik Simpan Semua.`);
    } else {
      setMsg((data as { error?: string }).error || "Upload gagal.");
    }
  }

  function buildArticleFromDraft(): StoreArticle | null {
    if (!draft.title?.trim() || !draft.content?.trim()) return null;

    const slug =
      editingSlug ||
      draft.title!
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") ||
      `artikel-${Date.now()}`;

    const tags =
      typeof draft.tags === "string"
        ? (draft.tags as string).split(",").map((t) => t.trim())
        : (draft.tags as string[]) ?? [];

    return {
      slug,
      title: draft.title!,
      excerpt: draft.excerpt || "",
      date: draft.date || new Date().toISOString().slice(0, 10),
      category: draft.category || "Berita",
      tags,
      cover: draft.cover || "",
      featured: Boolean(draft.featured),
      content: draft.content!,
      embedHtml: draft.embedHtml
        ? sanitizeEmbedHtml(draft.embedHtml)
        : undefined,
    };
  }

  function saveArticle(e: React.FormEvent) {
    e.preventDefault();
    const article = buildArticleFromDraft();
    if (!article) {
      setMsg("Judul dan isi artikel wajib diisi.");
      return;
    }

    setStore((s) => ({
      ...s,
      articles: editingSlug
        ? s.articles.map((a) => (a.slug === editingSlug ? article : a))
        : [article, ...s.articles.filter((a) => a.slug !== article.slug)],
    }));

    setDraft({ ...EMPTY_DRAFT });
    setEditingSlug(null);
    setEmbedInput("");
    setMsg(
      editingSlug
        ? "Artikel diperbarui — klik Simpan Semua."
        : "Artikel ditambahkan — klik Simpan Semua."
    );
  }

  function editArticle(article: StoreArticle) {
    setEditingSlug(article.slug);
    setDraft({ ...article, tags: article.tags });
    setEmbedInput(article.embedHtml || "");
    setTab("articles");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingSlug(null);
    setDraft({ ...EMPTY_DRAFT });
    setEmbedInput("");
  }

  function removeArticle(slug: string) {
    setStore((s) => ({
      ...s,
      articles: s.articles.filter((a) => a.slug !== slug),
    }));
    if (editingSlug === slug) cancelEdit();
    setMsg("Artikel dihapus — klik Simpan Semua.");
  }

  function insertEmbedFromUrl() {
    const embed =
      youtubeEmbedFromUrl(embedInput) || sanitizeEmbedHtml(embedInput);
    if (!embed) {
      setMsg("URL embed tidak valid. Gunakan YouTube atau Twitch.");
      return;
    }
    setDraft((d) => ({ ...d, embedHtml: embed }));
    setMsg("Embed ditambahkan ke artikel.");
  }

  function resetTheme() {
    setStore((s) => ({ ...s, theme: { ...DEFAULT_THEME } }));
    setMsg("Tema direset ke default pastel KONOHA.");
  }

  function resetBrand() {
    setStore((s) => ({ ...s, brand: { ...DEFAULT_BRAND } }));
    setMsg("Brand direset ke default KONOHA.");
  }

  function parseCommaList(value: string): string[] {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (!authed) {
    return (
      <form className="admin-login" onSubmit={login}>
        <h1>Panel Kontrol KONOHA</h1>
        <p>
          Masukkan password admin untuk mengelola brand, tema, artikel, embed,
          dan SEO.
        </p>
        <input
          type="password"
          placeholder="Password admin"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Masuk
        </button>
        {msg && <p className="admin-msg">{msg}</p>}
      </form>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "brand", label: "Brand & Tema" },
    { id: "media", label: "Media & Link" },
    { id: "seo", label: "SEO" },
    { id: "web", label: "Web Manager" },
    { id: "articles", label: `Artikel (${store.articles.length})` },
  ];

  return (
    <div className="admin-panel">
      <header className="admin-head">
        <h1>Panel Kontrol KONOHA</h1>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            setAuthed(false);
          }}
        >
          Keluar
        </button>
      </header>

      {msg && (
        <p className={`admin-msg${msg.includes("gagal") || msg.includes("salah") ? " error" : ""}`}>
          {msg}
        </p>
      )}

      <nav className="admin-tabs" aria-label="Tab admin">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`admin-tab${tab === t.id ? " active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "brand" && (
        <>
          <section className="admin-section">
            <h2>Identitas Brand</h2>
            <div className="admin-grid">
              <label>
                Nama tampilan
                <input
                  value={store.brand.displayName}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      brand: { ...s.brand, displayName: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Tagline
                <input
                  value={store.brand.tagline}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      brand: { ...s.brand, tagline: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="full">
                Judul hero
                <input
                  value={store.brand.heroTitle}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      brand: { ...s.brand, heroTitle: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="full">
                Deskripsi hero
                <textarea
                  rows={3}
                  value={store.brand.heroLead}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      brand: { ...s.brand, heroLead: e.target.value },
                    }))
                  }
                />
              </label>
            </div>
            <button type="button" className="btn btn-ghost" onClick={resetBrand}>
              Reset brand default
            </button>
          </section>

          <section className="admin-section">
            <h2>Palet Warna (Pastel Theme)</h2>
            <p className="admin-hint">
              Ubah warna accent, background, dan teks. Perubahan langsung terlihat
              setelah Simpan &amp; refresh halaman.
            </p>
            <div className="admin-grid">
              {(
                [
                  ["accent", "Accent utama (lavender)"],
                  ["accentSecondary", "Accent sekunder (pink)"],
                  ["accentTertiary", "Accent tersier (mint)"],
                  ["background", "Background"],
                  ["card", "Kartu / panel"],
                  ["text", "Teks utama"],
                  ["textMuted", "Teks muted"],
                  ["wood", "Aksen kayu / hangat"],
                ] as const
              ).map(([key, label]) => (
                <label key={key}>
                  {label}
                  <div className="admin-color-row">
                    <input
                      type="color"
                      value={store.theme[key]}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          theme: { ...s.theme, [key]: e.target.value },
                        }))
                      }
                    />
                    <input
                      value={store.theme[key]}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          theme: { ...s.theme, [key]: e.target.value },
                        }))
                      }
                    />
                  </div>
                </label>
              ))}
            </div>
            <div
              className="admin-preview-theme"
              style={{
                background: store.theme.background,
                color: store.theme.text,
                borderColor: store.theme.wood,
              }}
            >
              <strong style={{ color: store.theme.accent }}>Preview KONOHA</strong>
              <p style={{ color: store.theme.textMuted, margin: "0.5rem 0 0" }}>
                Tema pastel aesthetic — clean setup vibes.
              </p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                {[store.theme.accent, store.theme.accentSecondary, store.theme.accentTertiary].map(
                  (c) => (
                    <span
                      key={c}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: c,
                        display: "inline-block",
                      }}
                    />
                  )
                )}
              </div>
            </div>
            <button type="button" className="btn btn-ghost" onClick={resetTheme}>
              Reset tema default
            </button>
          </section>
        </>
      )}

      {tab === "media" && (
        <>
          <section className="admin-section">
            <h2>Link Tombol (Daftar / Login / Main)</h2>
            <div className="admin-grid">
              <label>
                Daftar
                <input
                  value={store.links.join}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      links: { ...s.links, join: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Login
                <input
                  value={store.links.login}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      links: { ...s.links, login: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Main / Explore
                <input
                  value={store.links.explore}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      links: { ...s.links, explore: e.target.value },
                    }))
                  }
                />
              </label>
            </div>
          </section>

          <section className="admin-section">
            <h2>Gambar &amp; Favicon</h2>
            <div className="admin-grid">
              <label className="full">
                URL foto hero (direct link — ganti scene CSS)
                <input
                  value={store.heroImage}
                  onChange={(e) =>
                    setStore((s) => ({ ...s, heroImage: e.target.value }))
                  }
                  placeholder="https://..."
                />
              </label>
              <label>
                Path favicon
                <input
                  value={store.favicon}
                  onChange={(e) =>
                    setStore((s) => ({ ...s, favicon: e.target.value }))
                  }
                />
              </label>
              <label>
                Path logo
                <input
                  value={store.logo}
                  onChange={(e) =>
                    setStore((s) => ({ ...s, logo: e.target.value }))
                  }
                />
              </label>
            </div>
            <div className="admin-uploads">
              <label className="btn btn-outline">
                Upload Favicon
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadFile("favicon", f);
                  }}
                />
              </label>
              <label className="btn btn-outline">
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadFile("logo", f);
                  }}
                />
              </label>
            </div>
          </section>
        </>
      )}

      {tab === "seo" && (
        <section className="admin-section">
          <h2>SEO — Konoha &amp; Game Online</h2>
          <div className="admin-grid">
            <label className="full">
              Judul situs
              <input
                value={store.seo.siteTitle}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    seo: { ...s.seo, siteTitle: e.target.value },
                  }))
                }
              />
            </label>
            <label className="full">
              Deskripsi meta
              <textarea
                rows={3}
                value={store.seo.description}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    seo: { ...s.seo, description: e.target.value },
                  }))
                }
              />
            </label>
            <label className="full">
              Keywords (pisah koma)
              <input
                value={store.seo.keywords.join(", ")}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    seo: {
                      ...s.seo,
                      keywords: e.target.value
                        .split(",")
                        .map((k) => k.trim())
                        .filter(Boolean),
                    },
                  }))
                }
              />
            </label>
            <label className="full">
              OG Image URL
              <input
                value={store.seo.ogImage}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    seo: { ...s.seo, ogImage: e.target.value },
                  }))
                }
              />
            </label>
          </div>
          <p className="admin-hint">
            Keyword inti: konoha, KONOHA, konoha games, konoha game online, situs
            game online — otomatis digabung saat render meta.
          </p>
        </section>
      )}

      {tab === "web" && (
        <>
          <section className="admin-section">
            <h2>Homepage Content Manager</h2>
            <div className="admin-grid">
              <label className="full">
                Running Text (pisah koma)
                <input
                  value={store.web.runningText.join(", ")}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, runningText: parseCommaList(e.target.value) },
                    }))
                  }
                />
              </label>
              <label>
                Judul sidebar kategori
                <input
                  value={store.web.sidebarCategoryTitle}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, sidebarCategoryTitle: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Judul sidebar keyword
                <input
                  value={store.web.sidebarTopKeywordTitle}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, sidebarTopKeywordTitle: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="full">
                Kategori Sidebar (pisah koma)
                <input
                  value={store.web.sidebarCategories.join(", ")}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: {
                        ...s.web,
                        sidebarCategories: parseCommaList(e.target.value),
                      },
                    }))
                  }
                />
              </label>
              <label className="full">
                Top Keywords Sidebar (pisah koma)
                <input
                  value={store.web.sidebarTopKeywords.join(", ")}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: {
                        ...s.web,
                        sidebarTopKeywords: parseCommaList(e.target.value),
                      },
                    }))
                  }
                />
              </label>
              <label>
                Judul section Spotlight
                <input
                  value={store.web.spotlightTitle}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, spotlightTitle: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Judul section Fresh
                <input
                  value={store.web.freshTitle}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, freshTitle: e.target.value },
                    }))
                  }
                />
              </label>
              <label className="full">
                Deskripsi banner homepage (isi html/text)
                <textarea
                  rows={3}
                  value={store.web.homeSeoBanner}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      web: { ...s.web, homeSeoBanner: e.target.value },
                    }))
                  }
                />
              </label>
            </div>
          </section>

          <section className="admin-section">
            <h2>Page SEO & HTML Content</h2>
            <p className="admin-hint">
              Bisa otak-atik judul, deskripsi, keyword, dan konten intro untuk tiap halaman.
            </p>
            {(
              [
                ["berita", "Berita", "beritaIntro"],
                ["promo", "Promo", "promoIntro"],
                ["panduan", "Panduan", "panduanIntro"],
                ["komunitas", "Komunitas", "komunitasIntro"],
                ["about", "About", "aboutIntro"],
                ["disclaimer", "Disclaimer", "disclaimerIntro"],
                ["dmca", "DMCA", "dmcaIntro"],
                ["contact", "Contact", "contactIntro"],
              ] as const
            ).map(([key, label, introKey]) => (
              <div key={key} className="admin-section" style={{ marginTop: "0.75rem" }}>
                <h3>{label}</h3>
                <div className="admin-grid">
                  <label>
                    Meta title
                    <input
                      value={store.web.pageMeta[key].title}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          web: {
                            ...s.web,
                            pageMeta: {
                              ...s.web.pageMeta,
                              [key]: { ...s.web.pageMeta[key], title: e.target.value },
                            },
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="full">
                    Meta description
                    <textarea
                      rows={2}
                      value={store.web.pageMeta[key].description}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          web: {
                            ...s.web,
                            pageMeta: {
                              ...s.web.pageMeta,
                              [key]: {
                                ...s.web.pageMeta[key],
                                description: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="full">
                    Meta keywords (pisah koma)
                    <input
                      value={store.web.pageMeta[key].keywords.join(", ")}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          web: {
                            ...s.web,
                            pageMeta: {
                              ...s.web.pageMeta,
                              [key]: {
                                ...s.web.pageMeta[key],
                                keywords: parseCommaList(e.target.value),
                              },
                            },
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="full">
                    Intro/isi halaman
                    <textarea
                      rows={3}
                      value={store.web.pageContent[introKey]}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          web: {
                            ...s.web,
                            pageContent: {
                              ...s.web.pageContent,
                              [introKey]: e.target.value,
                            },
                          },
                        }))
                      }
                    />
                  </label>
                </div>
              </div>
            ))}
          </section>
        </>
      )}

      {tab === "articles" && (
        <>
          <section className="admin-section">
            <h2>{editingSlug ? "Edit Artikel" : "Tambah Artikel Baru"}</h2>
            <form onSubmit={saveArticle} className="admin-grid">
              <label>
                Judul
                <input
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, title: e.target.value }))
                  }
                  required
                />
              </label>
              <label>
                Tanggal
                <input
                  type="date"
                  value={draft.date}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, date: e.target.value }))
                  }
                />
              </label>
              <label>
                Kategori
                <input
                  value={draft.category}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, category: e.target.value }))
                  }
                />
              </label>
              <label>
                Tags (koma)
                <input
                  value={
                    Array.isArray(draft.tags)
                      ? draft.tags.join(", ")
                      : String(draft.tags ?? "")
                  }
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, tags: e.target.value.split(",") }))
                  }
                />
              </label>
              <label className="full">
                Ringkasan (excerpt SEO)
                <textarea
                  rows={2}
                  value={draft.excerpt}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, excerpt: e.target.value }))
                  }
                />
              </label>
              <label className="full">
                URL foto cover (opsional)
                <input
                  value={draft.cover}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, cover: e.target.value }))
                  }
                />
              </label>
              <label className="full">
                Isi artikel (Markdown)
                <textarea
                  rows={8}
                  value={draft.content}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, content: e.target.value }))
                  }
                  required
                />
              </label>
              <label className="full">
                Embed video / widget
                <p className="admin-hint">
                  Tempel URL YouTube/Twitch, atau sintaks markdown{" "}
                  <code>[embed](https://youtube.com/watch?v=...)</code> di isi
                  artikel.
                </p>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.35rem" }}>
                  <input
                    value={embedInput}
                    onChange={(e) => setEmbedInput(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    style={{ flex: 1 }}
                  />
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={insertEmbedFromUrl}
                  >
                    + Embed
                  </button>
                </div>
                {draft.embedHtml && (
                  <textarea
                    rows={3}
                    readOnly
                    value={draft.embedHtml}
                    style={{ marginTop: "0.5rem", fontSize: "0.75rem" }}
                  />
                )}
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, featured: e.target.checked }))
                  }
                />
                Jadikan berita utama (spotlight)
              </label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button type="submit" className="btn btn-primary">
                  {editingSlug ? "Update Artikel" : "+ Tambah Artikel"}
                </button>
                {editingSlug && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={cancelEdit}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="admin-section">
            <h2>Daftar Artikel ({store.articles.length})</h2>
            <ul className="admin-articles">
              {store.articles.map((a) => (
                <li key={a.slug}>
                  <div>
                    <strong>{a.title}</strong>
                    <br />
                    <span>
                      /berita/{a.slug}
                      {a.featured ? " · spotlight" : ""}
                      {a.embedHtml ? " · embed" : ""}
                    </span>
                  </div>
                  <div className="admin-articles-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => editArticle(a)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => removeArticle(a.slug)}
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <button
        type="button"
        className="btn btn-primary admin-save"
        onClick={saveAll}
        disabled={loading}
      >
        {loading ? "Menyimpan..." : "Simpan Semua Perubahan"}
      </button>
    </div>
  );
}
