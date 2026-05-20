import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStore, saveStore, type SiteStore } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await getStore());
  } catch (e) {
    console.error("GET store error:", e);
    return NextResponse.json(
      { error: "Gagal memuat data" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as SiteStore;
    const current = await getStore();

    const merged: SiteStore = {
      ...current,
      ...body,
      links: { ...current.links, ...body.links },
      seo: { ...current.seo, ...body.seo },
      articles: body.articles ?? current.articles,
    };

    await saveStore(merged);

    revalidatePath("/");
    revalidatePath("/berita", "layout");
    for (const a of merged.articles) {
      revalidatePath(`/berita/${a.slug}`);
    }

    return NextResponse.json({ ok: true, store: merged });
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Gagal menyimpan pengaturan";
    console.error("PUT store error:", e);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
