import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { sessionCookie } from "@/lib/portal";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const param = String((await request.formData()).get("locale") ?? "");
  const locale = isLocale(param) ? param : defaultLocale;
  const response = NextResponse.redirect(new URL(`/${locale}/portal/login`, request.url), 303);
  response.cookies.delete(sessionCookie);
  return response;
}
