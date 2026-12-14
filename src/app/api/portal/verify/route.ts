import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { createToken, portalEnabled, readToken, sessionCookie, sessionMaxAge } from "@/lib/portal";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const param = params.get("locale") ?? "";
  const locale = isLocale(param) ? param : defaultLocale;
  const email = portalEnabled ? readToken(params.get("token") ?? "", "login") : null;
  if (!email) return NextResponse.redirect(new URL(`/${locale}/portal/login?error=expired`, request.url), 303);

  const response = NextResponse.redirect(new URL(`/${locale}/portal`, request.url), 303);
  response.cookies.set(sessionCookie, createToken(email, "session"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionMaxAge,
  });
  return response;
}
