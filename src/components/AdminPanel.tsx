"use client";

import { useEffect, useState } from "react";
import type { SiteStore, StoreArticle } from "@/lib/store";

type Props = { initialStore: SiteStore };

export function AdminPanel({ initialStore }: Props) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [store, setStore] = useState<SiteStore>(initialStore);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [draft, setDraft] = useState<Partial<StoreArticle>>({
    title: "",
    excerpt: "",
    category: "Berita",
    tags: ["alfagaming", "alfagaminghub", "alpha gaming"],
    content: "",
    featured: false,
    cover: "",
    date: new Date().toISOString().slice(0, 10),
  });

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
    if (res.ok) {
      setAuthed(true);
      setMsg("Login berhasil.");
    } else {
      setMsg("Password salah.");
    }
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
    if (res.ok) {
      setMsg("Pengaturan disimpan.");
    } else {
      setMsg(
        (data as { error?: string }).error ||
          "Gagal menyimpan. Di Vercel: aktifkan Blob Storage (lihat README)."
      );
    }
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
      setMsg(`${type} diperbarui. Klik Simpan Semua jika perlu.`);
    } else {
      setMsg((data as { error?: string }).error || "Upload gagal.");
    }
  }

  function addArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.title?.trim() || !draft.content?.trim()) {
      setMsg("Judul dan isi artikel wajib diisi.");
      return;
    }
    const slug = draft.title!
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    const tags =
      typeof draft.tags === "string"
        ? (draft.tags as string).split(",").map((t) => t.trim())
        : (draft.tags as string[]) ?? [];

    const article: StoreArticle = {
      slug: slug || `artikel-${Date.now()}`,
      title: draft.title!,
      excerpt: draft.excerpt || "",
      date: draft.date || new Date().toISOString().slice(0, 10),
      category: draft.category || "Berita",
      tags,
      cover: draft.cover || "",
      featured: Boolean(draft.featured),
      content: draft.content!,
    };

    setStore((s) => ({
      ...s,
      articles: [article, ...s.articles.filter((a) => a.slug !== article.slug)],
    }));
    setDraft({
      title: "",
      excerpt: "",
      category: "Berita",
      tags: ["alfagaming", "alfagaminghub", "alpha gaming"],
      content: "",
      featured: false,
      cover: "",
      date: new Date().toISOString().slice(0, 10),
    });
    setMsg("Artikel ditambahkan ke daftar — klik Simpan Semua.");
  }

  function removeArticle(slug: string) {
    setStore((s) => ({
      ...s,
      articles: s.articles.filter((a) => a.slug !== slug),
    }));
    setMsg("Artikel dihapus dari daftar — klik Simpan Semua.");
  }

  if (!authed) {
    return (
      <form className="admin-login" onSubmit={login}>
        <h1>Panel Kontrol AlfaGaming</h1>
        <p>Masukkan password admin untuk mengelola artikel, link, favicon, dan SEO.</p>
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

  return (
    <div className="admin-panel">
      <header className="admin-head">
        <h1>Panel Kontrol</h1>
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

      {msg && <p className="admin-msg">{msg}</p>}

      <section className="admin-section">
        <h2>Link Tombol (Daftar / Login / Explore)</h2>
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
            Explore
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
        <h2>Gambar & Favicon</h2>
        <div className="admin-grid">
          <label>
            URL foto hero (direct link)
            <input
              value={store.heroImage}
              onChange={(e) =>
                setStore((s) => ({ ...s, heroImage: e.target.value }))
              }
              placeholder="https://..."
            />
          </label>
          <label>
            Path favicon (atau upload)
            <input
              value={store.favicon}
              onChange={(e) =>
                setStore((s) => ({ ...s, favicon: e.target.value }))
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

      <section className="admin-section">
        <h2>SEO — Alfagaming & Alpha Gaming</h2>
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
                    keywords: e.target.value.split(",").map((k) => k.trim()),
                  },
                }))
              }
            />
          </label>
          <label>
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
      </section>

      <section className="admin-section">
        <h2>Tambah Artikel Baru</h2>
        <form onSubmit={addArticle} className="admin-grid">
          <label>
            Judul
            <input
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              required
            />
          </label>
          <label>
            Tanggal
            <input
              type="date"
              value={draft.date}
              onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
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
                Array.isArray(draft.tags) ? draft.tags.join(", ") : draft.tags
              }
              onChange={(e) =>
                setDraft((d) => ({ ...d, tags: e.target.value as unknown as string[] }))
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
            URL foto cover (direct link, opsional)
            <input
              value={draft.cover}
              onChange={(e) => setDraft((d) => ({ ...d, cover: e.target.value }))}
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
          <label className="checkbox">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) =>
                setDraft((d) => ({ ...d, featured: e.target.checked }))
              }
            />
            Jadikan berita utama
          </label>
          <button type="submit" className="btn btn-outline">
            + Tambah ke Daftar
          </button>
        </form>
      </section>

      <section className="admin-section">
        <h2>Artikel ({store.articles.length})</h2>
        <ul className="admin-articles">
          {store.articles.map((a) => (
            <li key={a.slug}>
              <div>
                <strong>{a.title}</strong>
                <span> /berita/{a.slug}</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => removeArticle(a.slug)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      </section>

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
