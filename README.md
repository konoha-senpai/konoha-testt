# KonohaSlourtz — konohaslourtz.web.id

Portal berita game & esports dengan tema classic merah-orange-emas. Panel admin lengkap untuk mengelola brand, tema, SEO per halaman, keyword running text, sidebar kategori, dan artikel.

## Fitur

- **Brand KonohaSlourtz** — keyword fokus esports & tips pro player
- **Tema classic** — nuansa cina classic (merah, orange, emas)
- **Struktur unik** — running text, bento grid, magazine layout + sidebar, Fresh Drops responsive
- **Panel admin** (`/admin`) — tab Brand & Tema, Media & Link, SEO, Web Manager, Artikel
- **Embed ringan** — YouTube/Twitch via URL atau `[embed](url)` di markdown

## Panel Admin

1. Buka `/admin`
2. Password default: **`konoha2026`** (ubah via `ADMIN_PASSWORD` di `.env`)
3. Atur brand, warna tema, link tombol, SEO, web manager, artikel
4. Klik **Simpan Semua Perubahan**

### Web Manager (baru)

Di tab **Web Manager**, kamu bisa ubah:

- Running text (ticker atas homepage)
- Judul section (`Spotlight`, `Fresh Drops`)
- Sidebar (`Kategori`, `Top Keywords`) + isi itemnya
- SEO banner homepage
- **Meta per halaman**: `berita`, `promo`, `panduan`, `komunitas`, `about`, `disclaimer`, `dmca`, `contact`
- **Konten intro per halaman** (judul/isi HTML ringan yang tampil di halaman)

### Cara edit keyword & metadata HTML halaman

1. Buka `/admin` → tab **Web Manager**
2. Scroll ke blok **Page SEO & HTML Content**
3. Pilih halaman (contoh: `Promo`)
4. Isi:
   - `Meta title`
   - `Meta description`
   - `Meta keywords` (pisah koma)
   - `Intro/isi halaman`
5. Klik **Simpan Semua Perubahan**

Perubahan akan mempengaruhi metadata HTML (`<title>`, deskripsi, keyword) dan konten intro halaman tersebut.

### Embed di artikel

- Tempel URL YouTube di tab Artikel → **+ Embed**
- Atau di markdown: `[embed](https://www.youtube.com/watch?v=VIDEO_ID)`

## Konfigurasi

| File | Fungsi |
|------|--------|
| `site.config.ts` | Domain, keyword dasar, link default |
| `data/store.json` | Data runtime (artikel, tema, brand, web manager) |
| `.env` | `ADMIN_PASSWORD`, `LINK_JOIN`, `LINK_LOGIN`, `LINK_EXPLORE` |

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy Vercel

1. Push ke GitHub
2. Import project di Vercel
3. Set `ADMIN_PASSWORD` di Environment Variables
4. (Opsional) Connect **Blob Storage** untuk persistensi admin di production
5. Domain: **konohaslourtz.web.id** (sesuaikan di `site.config.ts`)

## Halaman

| Path | Keterangan |
|------|------------|
| `/` | Beranda — hero, bento, berita |
| `/komunitas` | Landing komunitas |
| `/portal-konoha` | Redirect legacy ke `/komunitas` |
| `/alfagaminghub` | Redirect legacy ke `/komunitas` |
| `/berita/[slug]` | Artikel |
| `/promo` | Arsip promo |
| `/panduan` | Arsip panduan |
| `/about` `/disclaimer` `/dmca` `/contact` | Legal pages |
| `/admin` | Panel kontrol |
