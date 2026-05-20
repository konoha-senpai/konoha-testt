import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStore, saveStore, saveFaviconFile, saveLogoFile } from "@/lib/store";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const type = form.get("type") as string;
    const file = form.get("file");

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const store = await getStore();

    if (type === "favicon") {
      store.favicon = await saveFaviconFile(buffer);
    } else if (type === "logo") {
      store.logo = await saveLogoFile(buffer);
      store.seo.ogImage = store.logo;
    } else {
      return NextResponse.json({ error: "Tipe tidak valid" }, { status: 400 });
    }

    await saveStore(store);
    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      path: type === "favicon" ? store.favicon : store.logo,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Upload gagal";
    console.error("Upload error:", e);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
