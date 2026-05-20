import type { PutCommandOptions } from "@vercel/blob";

/**
 * Opsi auth Blob — token eksplisit diutamakan agar tidak bentrok OIDC + store id lama.
 * Lihat: https://vercel.com/docs/vercel-blob/using-blob-sdk#authentication
 */
export function getBlobClientOptions(): Pick<
  PutCommandOptions,
  "token" | "storeId"
> {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (token) {
    return { token };
  }

  const storeId = process.env.BLOB_STORE_ID?.trim();
  if (storeId) {
    return { storeId };
  }

  return {};
}

export function hasBlobConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
      process.env.BLOB_STORE_ID?.trim()
  );
}

export function blobSetupHint(): string {
  return [
    "Blob belum terhubung dengan benar.",
    "1) Vercel → Storage → Blob → Projects → Connect ke project website.",
    "2) Settings → Environment Variables: hapus BLOB_READ_WRITE_TOKEN & BLOB_STORE_ID yang lama, lalu connect ulang Blob.",
    "3) Redeploy (tanpa cache).",
    "Atau set LINK_JOIN / LINK_LOGIN / LINK_EXPLORE di env untuk link tombol saja.",
  ].join(" ");
}
