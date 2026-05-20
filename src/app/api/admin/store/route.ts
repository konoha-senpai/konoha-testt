import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStore, saveStore, type SiteStore } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getStore());
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as SiteStore;
  const current = getStore();

  const merged: SiteStore = {
    ...current,
    ...body,
    links: { ...current.links, ...body.links },
    seo: { ...current.seo, ...body.seo },
    articles: body.articles ?? current.articles,
  };

  saveStore(merged);
  revalidatePath("/");
  revalidatePath("/berita", "layout");
  merged.articles.forEach((a) => revalidatePath(`/berita/${a.slug}`));

  return NextResponse.json({ ok: true, store: merged });
}
