import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";
import { portalEnabled, sendLoginLink } from "@/lib/portal";
import { shipmentsForEmail } from "@/lib/shipments";

export const dynamic = "force-dynamic";

// Best-effort limits against abuse: 5 requests per 10 minutes per address, and per email.
const hits = new Map<string, { count: number; reset: number }>();

function limited(key: string) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { count: 1, reset: now + 600_000 });
    return false;
  }
  h.count++;
  return h.count > 5;
}

export async function POST(request: NextRequest) {
  if (!portalEnabled) return NextResponse.json({ error: "disabled" }, { status: 503 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";

  let body: { email?: unknown; locale?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 200) : "";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  if (limited(`ip:${ip}`) || limited(`email:${email}`)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const locale = typeof body.locale === "string" && isLocale(body.locale) ? body.locale : defaultLocale;

  try {
    if ((await shipmentsForEmail(email)).length > 0) await sendLoginLink(email, locale);
    // Same answer whether or not the address is known, so the form cannot reveal who is a client.
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
