# AlfaGaming — alfagaming.web.id

Portal berita harian Next.js untuk SEO **alfagaming** & **alpha gaming**, dengan panel kontrol admin.

## Fitur

- Tema orange / gold / blue + aksen putih (sesuai logo)
- Logo & favicon dari `public/logo.png`
- Panel admin: **http://localhost:3000/admin**
- Kelola artikel, link tombol, foto hero, favicon, SEO
- Sitemap & JSON-LD otomatis

## Panel Kontrol (`/admin`)

1. Jalankan `npm run dev`
2. Buka **http://localhost:3001/admin** (atau port yang aktif)
3. Login dengan password default: **`alfagaming2026`**
4. Ganti password via file `.env`:

```env
ADMIN_PASSWORD=password-anda-yang-kuat
ADMIN_SECRET=rahasia-session-opsional
```

### Yang bisa dikelola

| Fitur | Keterangan |
|--------|------------|
| **Link** | Daftar, Login, Explore |
| **Foto hero** | URL direct link gambar di beranda |
| **Favicon / Logo** | Upload file atau edit path |
| **SEO** | Judul, deskripsi, keywords (alfagaming, alpha gaming, dll.) |
| **Artikel** | Tambah/hapus berita (Markdown) + cover image URL |

Setelah edit → klik **Simpan Semua Perubahan**.

Data tersimpan di **`data/store.json`**.

### Deploy Vercel — wajib aktifkan Blob Storage

Di Vercel, filesystem **tidak bisa ditulis**. Agar panel admin bisa simpan link/artikel:

1. Buka project di **Vercel Dashboard**
2. **Storage** → **Create Database / Store** → pilih **Blob**
3. **Connect** ke project (env `BLOB_READ_WRITE_TOKEN` otomatis terisi)
4. **Redeploy**

Tanpa Blob, simpan dari `/admin` akan error 500.

### Error: "Vercel Blob: This store does not exist"

Environment variable Blob **tidak cocok** dengan store yang aktif. Perbaikan:

1. **Project** (bukan halaman Blob) → **Settings** → **Environment Variables**
2. **Hapus** semua variable ini (Production + Preview):  
   `BLOB_READ_WRITE_TOKEN`, `BLOB_STORE_ID`, `BLOB_WEBHOOK_PUBLIC_KEY`
3. Buka **Storage** → Blob store Anda → tab **Projects** → **Connect to Project** lagi
4. **Deployments** → **Redeploy** (centang **Use existing Build Cache** = OFF)
5. Cek lagi env: harus ada `BLOB_READ_WRITE_TOKEN` dan `BLOB_STORE_ID` yang **baru**
6. `/admin` → simpan ulang

Setelah deploy, login `/admin` lalu buka `/api/admin/blob-status` untuk cek env terpasang.

**Alternatif cepat (hanya link tombol):** set di Vercel → Settings → Environment Variables:

```
LINK_JOIN=https://...
LINK_LOGIN=https://...
LINK_EXPLORE=https://...
```

Lalu redeploy — tombol Daftar/Login/Explore langsung berubah tanpa panel.

## Ubah Link Tombol (alternatif cepat)

Edit `site.config.ts` atau lewat panel admin.

## Panduan pemula Vercel Blob

Bingung dengan contoh kode `AvatarUploadPage` di dashboard Vercel?  
Baca **[PANDUAN-VERCEL-BLOB.md](./PANDUAN-VERCEL-BLOB.md)** — penjelasan bahasa Indonesia, langkah demi langkah.

Ringkas: **tidak perlu** copy contoh itu. Cukup pasang `BLOB_READ_WRITE_TOKEN` di Vercel → redeploy → kelola lewat `/admin`.

## Development

```powershell
cd "c:\Users\IrisXe\Desktop\alfagaming.web.id"
npm install
npm run dev
```

## Deploy ke Vercel

1. Push ke GitHub
2. Import di Vercel → Next.js
3. Environment Variables: `ADMIN_PASSWORD`, `ADMIN_SECRET`
4. Domain: **alfagaming.web.id**
5. Pastikan `data/store.json` dan `public/logo.png` ada di repo

## Struktur

```
public/logo.png, favicon.png   ← logo & favicon
data/store.json                ← data situs (artikel, SEO, link)
site.config.ts                 ← default fallback
src/app/admin/                 ← panel kontrol
content/articles/*.md          ← artikel awal (di-import ke store)
```
