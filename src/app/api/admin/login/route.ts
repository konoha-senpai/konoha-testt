import { NextResponse } from "next/server";
import { setAdminSession, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  const { password } = (await request.json()) as { password?: string };
  if (!password || !verifyPassword(password)) {
    return NextResponse.json({ error: "Password salah" }, { status: 401 });
  }
  await setAdminSession();
  return NextResponse.json({ ok: true });
}
