import { NextResponse, type NextRequest } from "next/server";
import { findShipment } from "@/lib/shipments";

export const dynamic = "force-dynamic";

// Best-effort limit against guessing codes: 10 lookups per minute per address.
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  h.count++;
  return h.count > 10;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: { ref?: unknown; pin?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const ref = typeof body.ref === "string" ? body.ref.slice(0, 40) : "";
  const pin = typeof body.pin === "string" ? body.pin.slice(0, 12) : "";
  if (!ref || !pin) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  try {
    const shipment = await findShipment(ref, pin);
    if (!shipment) return NextResponse.json({ error: "not_found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
