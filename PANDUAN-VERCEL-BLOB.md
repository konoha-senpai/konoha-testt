# Panduan Vercel Blob untuk AlfaGaming (pemula)

## Yang perlu Anda pahami dulu

Di dashboard Vercel ada **contoh kode** seperti ini:

- Halaman `AvatarUploadPage` (form upload foto)
- API `/api/avatar/upload` (simpan file ke Blob)

**Itu hanya contoh umum dari Vercel**, bukan kode yang wajib Anda copy ke project AlfaGaming.

Project Anda **sudah punya** sistem sendiri:

| Fungsi | Sudah ada di project |
|--------|----------------------|
| Simpan link Daftar / Login / Explore | `/admin` → Simpan Semua |
| Simpan artikel | `/admin` → Tambah artikel |
| Upload favicon / logo | `/admin` → Upload Favicon / Logo |
| Simpan semua setting | File `alfagaming/store.json` di Blob (otomatis) |

Jadi **tidak perlu** membuat `AvatarUploadPage` atau `/api/avatar/upload` kecuali Anda ingin fitur upload avatar terpisah.

---

## Yang harus Anda lakukan (3 langkah)

### Langkah 1 — Pasang token di Vercel (bukan di kode)

1. Login [vercel.com](https://vercel.com)
2. Buka **project website** Anda (yang deploy dari GitHub `-alfagamingweb.id`)
3. Klik **Settings** → **Environment Variables**
4. Klik **Add New**
   - **Key:** `BLOB_READ_WRITE_TOKEN`
   - **Value:** token dari Vercel Blob (yang dimulai `vercel_blob_rw_...`)
   - **Environment:** centang **Production** (dan Preview jika mau)
5. Klik **Save**

> Jangan paste token ke GitHub, WhatsApp, atau chat AI. Hanya di Vercel.

**Opsional:** Jika masih error "store does not exist", **hapus** variable `BLOB_STORE_ID` dulu, biarkan hanya `BLOB_READ_WRITE_TOKEN`, lalu redeploy.

---

### Langkah 2 — Redeploy

1. Tab **Deployments**
2. Deployment terbaru → tombol **⋯** → **Redeploy**
3. Tunggu sampai **Ready** (hijau)

Tanpa redeploy, token baru **belum** dipakai server.

---

### Langkah 3 — Pakai panel admin (bukan kode contoh Vercel)

1. Buka: `https://alfagaming.web.id/admin`  
   (atau URL `.vercel.app` Anda + `/admin`)
2. Login dengan password **ADMIN_PASSWORD** (yang Anda set di Vercel env)
3. Bagian **Link Tombol** → isi URL **Daftar**, **Login**, **Explore**
4. Klik **Simpan Semua Perubahan**
5. Harus muncul: **"Pengaturan disimpan."**

Cek di situs: tombol **Daftar** harus mengarah ke URL baru.

---

## Bedanya contoh Vercel vs project Anda

### Contoh Vercel (upload avatar)

```
User pilih file → kirim ke /api/avatar/upload → put(filename, file) → dapat URL foto
```

Digunakan kalau Anda mau halaman khusus upload gambar profil.

### Project AlfaGaming (panel admin)

```
Anda isi form di /admin → kirim ke /api/admin/store → put('alfagaming/store.json', data) → link & artikel tersimpan
```

Upload favicon/logo lewat `/api/admin/upload` (sudah ada, mirip contoh Vercel tapi untuk admin).

---

## Cek apakah Blob sudah jalan

Setelah login di `/admin`, buka di browser:

```
https://[domain-anda]/api/admin/blob-status
```

Contoh jawaban yang benar:

```json
{
  "configured": true,
  "BLOB_READ_WRITE_TOKEN": true,
  ...
}
```

Kalau `BLOB_READ_WRITE_TOKEN: false` → token belum terpasang atau belum redeploy.

Di Vercel **Storage** → Blob → **Browser**, setelah simpan berhasil harus ada file:

```
alfagaming/store.json
```

---

## Kalau tidak mau pakai Blob sama sekali (hanya ganti link tombol)

Di Vercel → **Environment Variables**, tambahkan:

| Key | Value |
|-----|--------|
| `LINK_JOIN` | URL tombol Daftar |
| `LINK_LOGIN` | URL Login |
| `LINK_EXPLORE` | URL Explore |

Redeploy → tombol di website berubah **tanpa** panel admin / Blob.

---

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `This store does not exist` | Hapus env Blob lama → Connect ulang Blob ke project → Redeploy |
| Error 500 saat Simpan | Pastikan `BLOB_READ_WRITE_TOKEN` ada + redeploy |
| Password admin salah | Set `ADMIN_PASSWORD` di Vercel env, redeploy |
| Contoh kode Vercel membingungkan | **Abaikan** — pakai `/admin` saja |

---

## Ringkas

1. Token → **hanya** di Vercel Environment Variables  
2. **Redeploy**  
3. Kelola situs lewat **`/admin`** — tidak perlu copy kode Avatar Upload  

Ada pertanyaan tentang langkah tertentu? Sebut nomor langkahnya (1, 2, atau 3).
