import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStore, saveStore, saveFaviconFile, saveLogoFile } from "@/lib/store";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const type = form.get("type") as string;
  const file = form.get("file");

  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const store = getStore();

  if (type === "favicon") {
    const path = await saveFaviconFile(buffer);
    store.favicon = path;
  } else if (type === "logo") {
    const path = await saveLogoFile(buffer);
    store.logo = path;
    store.seo.ogImage = path;
  } else {
    return NextResponse.json({ error: "Tipe tidak valid" }, { status: 400 });
  }

  saveStore(store);
  revalidatePath("/", "layout");

  return NextResponse.json({ ok: true, path: type === "favicon" ? store.favicon : store.logo });
}
