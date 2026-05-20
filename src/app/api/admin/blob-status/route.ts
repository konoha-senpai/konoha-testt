import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { hasBlobConfigured } from "@/lib/blob-client";

/** Cek env Blob terpasang (tanpa menulis ke store) */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const hasToken = Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
  const hasStoreId = Boolean(process.env.BLOB_STORE_ID?.trim());
  const hasOidc = Boolean(process.env.VERCEL_OIDC_TOKEN?.trim());

  return NextResponse.json({
    configured: hasBlobConfigured(),
    BLOB_READ_WRITE_TOKEN: hasToken,
    BLOB_STORE_ID: hasStoreId,
    VERCEL_OIDC_TOKEN: hasOidc,
    hint: !hasToken
      ? "Token read-write belum ada — connect Blob ke project lalu redeploy."
      : hasStoreId && !hasToken
        ? "Hanya store id — pastikan BLOB_READ_WRITE_TOKEN juga terisi."
        : "OK — coba simpan di panel. Jika masih error, reset env vars (lihat README).",
  });
}
