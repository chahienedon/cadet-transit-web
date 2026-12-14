import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { demoCookieValue, portalEnabled, sessionCookie } from "@/lib/portal";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const param = String((await request.formData()).get("locale") ?? "");
  const locale = isLocale(param) ? param : defaultLocale;
  if (portalEnabled) return NextResponse.redirect(new URL(`/${locale}/portal/login`, request.url), 303);

  const response = NextResponse.redirect(new URL(`/${locale}/portal`, request.url), 303);
  response.cookies.set(sessionCookie, demoCookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
  return response;
}
