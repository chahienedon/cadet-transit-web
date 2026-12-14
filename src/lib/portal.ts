import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { portal } from "@/content/portal";
import type { Locale } from "@/i18n/config";
import { parseCsv, shipmentsForEmail, type PublicShipment } from "@/lib/shipments";

/**
 * The client area signs people in with a link sent by email, so it keeps no passwords and needs no database.
 * It stays in demo mode until all of these are set (see README, "Client area").
 */
const secret = process.env.PORTAL_SECRET ?? "";
const resendKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.PORTAL_EMAIL_FROM;
const baseUrl = process.env.PORTAL_BASE_URL;
const docsCsvUrl = process.env.PORTAL_DOCS_CSV_URL;

export const portalEnabled = Boolean(secret.length >= 32 && resendKey && emailFrom && baseUrl && process.env.TRACKING_CSV_URL);

export const sessionCookie = "cadet_portal";
export const demoCookieValue = "demo";
export const sessionMaxAge = 60 * 60 * 24 * 7;
const linkMaxAge = 60 * 15;

export type PortalDocument = { ref: string; kind: "document" | "invoice"; title: string; url?: string; date?: string; amount?: string };
export type PortalFile = { shipment: PublicShipment; documents: PortalDocument[] };
export type PortalSession = { email: string; demo: boolean };

type Purpose = "login" | "session";

const sign = (payload: string) => createHmac("sha256", secret).update(payload).digest("base64url");

export function createToken(email: string, purpose: Purpose) {
  const exp = Math.floor(Date.now() / 1000) + (purpose === "login" ? linkMaxAge : sessionMaxAge);
  const payload = Buffer.from(JSON.stringify({ e: email, p: purpose, exp })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readToken(token: string, purpose: Purpose): string | null {
  if (secret.length < 32) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return null;
  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(payload));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (data.p !== purpose || typeof data.e !== "string" || data.exp < Date.now() / 1000) return null;
    return data.e;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<PortalSession | null> {
  const value = (await cookies()).get(sessionCookie)?.value;
  if (!value) return null;
  if (!portalEnabled) return value === demoCookieValue ? { email: "demo@cadet-transit.dz", demo: true } : null;
  const email = readToken(value, "session");
  return email ? { email, demo: false } : null;
}

const demoFiles: PortalFile[] = [
  {
    shipment: { ref: "CT-2048", mode: "sea", origin: "Shanghai", destination: "Alger", container: "MSCU1234566", stage: 4, eta: "2026-11-20", updated: "2026-11-08" },
    documents: [
      { ref: "CT-2048", kind: "document", title: "Bill of Lading", date: "2026-11-02" },
      { ref: "CT-2048", kind: "document", title: "Facture commerciale", date: "2026-11-02" },
      { ref: "CT-2048", kind: "document", title: "Déclaration ALCES", date: "2026-11-08" },
      { ref: "CT-2048", kind: "invoice", title: "FA-2026-118", date: "2026-11-08", amount: "185 000 DZD" },
    ],
  },
  {
    shipment: { ref: "CT-1977", mode: "air", origin: "Istanbul", destination: "Alger", stage: 7, updated: "2026-10-15" },
    documents: [
      { ref: "CT-1977", kind: "document", title: "Air Waybill", date: "2026-10-09" },
      { ref: "CT-1977", kind: "invoice", title: "FA-2026-097", date: "2026-10-15", amount: "62 500 DZD" },
    ],
  },
];

async function loadDocuments(): Promise<PortalDocument[]> {
  if (!docsCsvUrl) return [];
  const res = await fetch(docsCsvUrl, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Documents sheet responded ${res.status}`);
  const [header, ...rows] = parseCsv(await res.text());
  const col = (name: string) => header.findIndex((h) => h.trim().toLowerCase() === name);
  const get = (r: string[], name: string) => {
    const i = col(name);
    return i >= 0 ? (r[i] ?? "").trim() : "";
  };
  return rows.map((r) => {
    const url = get(r, "url");
    return {
      ref: get(r, "ref"),
      kind: get(r, "kind").toLowerCase() === "invoice" ? ("invoice" as const) : ("document" as const),
      title: get(r, "title"),
      url: url.startsWith("https://") ? url : undefined,
      date: get(r, "date") || undefined,
      amount: get(r, "amount") || undefined,
    };
  });
}

const norm = (s: string) => s.trim().toUpperCase().replace(/\s+/g, "");

export async function filesFor(session: PortalSession): Promise<PortalFile[]> {
  if (session.demo) return demoFiles;
  const [shipments, documents] = await Promise.all([shipmentsForEmail(session.email), loadDocuments()]);
  return shipments.map((shipment) => ({ shipment, documents: documents.filter((d) => d.title && norm(d.ref) === norm(shipment.ref)) }));
}

export async function sendLoginLink(email: string, locale: Locale) {
  const t = portal[locale].email;
  const link = `${baseUrl!.replace(/\/$/, "")}/api/portal/verify?locale=${locale}&token=${createToken(email, "login")}`;
  const dir = locale === "ar" ? "rtl" : "ltr";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: emailFrom,
      to: email,
      subject: t.subject,
      html: `<div dir="${dir}" style="font-family:Arial,sans-serif;line-height:1.7;color:#0C4A6F"><p>${t.greeting}</p><p>${t.body}</p><p><a href="${link}" style="display:inline-block;background:#D83538;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">${t.button}</a></p><p style="color:#64748b;font-size:13px">${t.footer}</p></div>`,
    }),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}
