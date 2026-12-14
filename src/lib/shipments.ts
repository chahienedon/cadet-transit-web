import "server-only";
import type { Mode } from "@/content/tracking";

export type Shipment = {
  ref: string;
  pin: string;
  mode: Mode;
  origin: string;
  destination: string;
  container?: string;
  /** 1–7, index into `stages` in content/tracking.ts */
  stage: number;
  eta?: string;
  updated: string;
  note?: string;
  /** Client emails allowed to see this file in the client area, separated by ";" in the sheet. */
  emails?: string[];
};

export type PublicShipment = Omit<Shipment, "pin" | "emails">;

/**
 * Where shipment statuses come from.
 * Set TRACKING_CSV_URL to a Google Sheet published as CSV (File › Share › Publish to web › CSV)
 * with the columns: ref, pin, mode, origin, destination, container, stage, eta, updated, note, email.
 * The team updates the sheet and the site picks the changes up within a minute.
 * Without it, the demo shipment below is used so the page can be tried.
 */
const csvUrl = process.env.TRACKING_CSV_URL;

export const demoShipment: Shipment = {
  ref: "CT-2048",
  pin: "1234",
  mode: "sea",
  origin: "Shanghai",
  destination: "Alger",
  container: "MSCU1234566",
  stage: 4,
  eta: "2026-10-20",
  updated: "2026-10-18",
  note: "",
};

export const usingDemoData = !csvUrl;

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

async function loadShipments(): Promise<Shipment[]> {
  if (!csvUrl) return [demoShipment];
  const res = await fetch(csvUrl, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Tracking sheet responded ${res.status}`);
  const [header, ...rows] = parseCsv(await res.text());
  const col = (name: string) => header.findIndex((h) => h.trim().toLowerCase() === (name === "emails" ? "email" : name));
  const idx = Object.fromEntries(
    ["ref", "pin", "mode", "origin", "destination", "container", "stage", "eta", "updated", "note", "emails"].map((k) => [k, col(k)]),
  ) as Record<keyof Shipment, number>;
  const get = (r: string[], k: keyof Shipment) => (idx[k] >= 0 ? (r[idx[k]] ?? "").trim() : "");
  return rows.map((r) => {
    const mode = get(r, "mode").toLowerCase();
    return {
      ref: get(r, "ref"),
      pin: get(r, "pin"),
      mode: (mode === "air" || mode === "road" ? mode : "sea") as Mode,
      origin: get(r, "origin"),
      destination: get(r, "destination"),
      container: get(r, "container") || undefined,
      stage: Math.min(7, Math.max(1, parseInt(get(r, "stage"), 10) || 1)),
      eta: get(r, "eta") || undefined,
      updated: get(r, "updated"),
      note: get(r, "note") || undefined,
      emails: get(r, "emails").toLowerCase().split(";").map((e) => e.trim()).filter(Boolean),
    };
  });
}

const norm = (s: string) => s.trim().toUpperCase().replace(/\s+/g, "");

function toPublic({ pin: _pin, emails: _emails, ...rest }: Shipment): PublicShipment {
  return rest;
}

export async function findShipment(ref: string, pin: string): Promise<PublicShipment | null> {
  const list = await loadShipments();
  const hit = list.find((s) => s.ref && s.pin && norm(s.ref) === norm(ref) && s.pin.trim() === pin.trim());
  if (!hit) return null;
  return toPublic(hit);
}

export async function shipmentsForEmail(email: string): Promise<PublicShipment[]> {
  const wanted = email.trim().toLowerCase();
  const list = await loadShipments();
  return list.filter((s) => s.ref && s.emails?.includes(wanted)).map(toPublic);
}
