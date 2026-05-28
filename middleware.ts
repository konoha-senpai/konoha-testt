import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteConfig } from "./site.config";

/** Subdomain slot: noindex agar tidak mengganggu E-E-A-T domain utama */
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase();
  const slotHost = siteConfig.subdomainSlot.toLowerCase();

  if (host === slotHost || host.startsWith("slot.")) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
