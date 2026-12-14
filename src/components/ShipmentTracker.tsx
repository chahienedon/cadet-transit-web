"use client";

import { Anchor, CircleAlert, CircleCheck, Container, ExternalLink, FileCheck, MessageCircle, PackageCheck, PackageSearch, Plane, Search, Ship, Stamp, Truck, Warehouse } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { carriers, detectCarrier, stages, tracking, type Mode, type Stage } from "@/content/tracking";
import { site } from "@/lib/site";

type PublicShipment = {
  ref: string; mode: Mode; origin: string; destination: string; container?: string;
  stage: number; eta?: string; updated: string; note?: string;
};

const stageIcons: Record<Stage, typeof Ship> = {
  docs: FileCheck, departed: Ship, arrived: Anchor, declared: Stamp, inspection: Search, released: PackageCheck, delivered: Warehouse,
};
const modeIcons: Record<Mode, typeof Ship> = { sea: Ship, air: Plane, road: Truck };

const letterValues: Record<string, number> = {};
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reduce((v, ch) => {
  if (v % 11 === 0) v++;
  letterValues[ch] = v;
  return v + 1;
}, 10);

/** ISO 6346 check digit; null when the input is not a container number. */
function containerCheck(n: string): boolean | null {
  if (!/^[A-Z]{4}\d{7}$/.test(n)) return null;
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const c = n[i];
    sum += (/\d/.test(c) ? Number(c) : letterValues[c]) * 2 ** i;
  }
  return (sum % 11) % 10 === Number(n[10]);
}

/** IATA air waybill check: the last digit is the 7-digit serial modulo 7; null when not an AWB. */
function awbCheck(n: string): boolean | null {
  if (!/^\d{11}$/.test(n)) return null;
  return Number(n.slice(3, 10)) % 7 === Number(n[10]);
}

const modes: Mode[] = ["sea", "air", "road"];

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-base uppercase outline-none transition placeholder:normal-case focus:border-brand-300 focus:ring-4 focus:ring-brand-100";

export function formatDate(iso: string | undefined, locale: Locale) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale === "ar" ? "ar-DZ-u-nu-latn" : locale === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function ShipmentTracker({ locale, demo, initialRef }: { locale: Locale; demo: { ref: string; pin: string } | null; initialRef?: string }) {
  const t = tracking[locale];
  const [tab, setTab] = useState<"file" | "container">("file");

  const [ref, setRef] = useState(initialRef ?? "");
  const [pin, setPin] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "notFound" | "error">("idle");
  const [shipment, setShipment] = useState<PublicShipment | null>(null);

  const [number, setNumber] = useState("");
  const [picked, setPicked] = useState<string | null>(null);

  async function lookup(e: FormEvent) {
    e.preventDefault();
    setState("loading");
    setShipment(null);
    try {
      const res = await fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ref, pin }) });
      if (res.ok) {
        setShipment((await res.json()).shipment);
        setState("idle");
      } else setState(res.status === 404 || res.status === 400 ? "notFound" : "error");
    } catch {
      setState("error");
    }
  }

  const clean = number.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const carrier = detectCarrier(clean);
  const check = containerCheck(clean);
  const awb = awbCheck(clean);
  const chosen = carrier ?? carriers.find((c) => c.name === picked);

  const tabCls = (on: boolean) =>
    `flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition ${on ? "bg-white text-brand-900 shadow-sm" : "text-slate-500 hover:text-brand-700"}`;

  return (
    <div className="mx-auto max-w-4xl">
      <div role="tablist" className="flex gap-1 rounded-xl bg-slate-200/70 p-1">
        <button role="tab" aria-selected={tab === "file"} className={tabCls(tab === "file")} onClick={() => setTab("file")}>
          <PackageSearch className="h-4 w-4" aria-hidden />
          {t.tabs.file}
        </button>
        <button role="tab" aria-selected={tab === "container"} className={tabCls(tab === "container")} onClick={() => setTab("container")}>
          <Container className="h-4 w-4" aria-hidden />
          {t.tabs.container}
        </button>
      </div>

      {tab === "file" ? (
        <div className="mt-6 space-y-6">
          <form onSubmit={lookup} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-sm leading-6 text-slate-600">{t.file.intro}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-[2fr_1fr_auto] sm:items-end">
              <label className="block">
                <span className="text-sm font-semibold text-brand-900">{t.file.ref}</span>
                <input required value={ref} onChange={(e) => setRef(e.target.value)} placeholder="CT-0000" dir="ltr" className={`${inputCls} mt-1.5 text-start`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-brand-900">{t.file.code}</span>
                <input required value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={6} placeholder="••••" dir="ltr" className={`${inputCls} mt-1.5 text-start tracking-widest`} />
              </label>
              <button type="submit" disabled={state === "loading"} className="btn-primary py-3 disabled:opacity-60">
                <Search className="h-4 w-4" aria-hidden />
                {state === "loading" ? t.file.loading : t.file.submit}
              </button>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{t.file.codeHint}</p>
            {demo && <p className="mt-3 inline-block rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{t.file.demo(demo.ref, demo.pin)}</p>}
            {(state === "notFound" || state === "error") && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg bg-accent-600/10 p-3 text-sm text-accent-700">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {state === "notFound" ? t.file.notFound : t.file.error}
              </p>
            )}
          </form>

          {shipment && <ShipmentCard s={shipment} locale={locale} />}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm leading-6 text-slate-600">{t.container.intro}</p>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-brand-900">{t.container.label}</span>
            <input value={number} onChange={(e) => { setNumber(e.target.value); setPicked(null); }} placeholder={t.container.placeholder} dir="ltr" className={`${inputCls} mt-1.5 text-start`} />
          </label>
          {(check === false || awb === false) && (
            <p className="mt-3 flex items-start gap-2 text-sm text-accent-700">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {check === false ? t.container.badCheck : t.container.badAwb}
            </p>
          )}
          {carrier && (
            <p className="mt-5 text-sm text-slate-600">
              {t.container.detected}: <span className="font-bold text-brand-900">{carrier.name}</span>
            </p>
          )}
          {!carrier && (
            <div className="mt-5">
              <p className="text-sm text-slate-600">{clean.length >= 4 ? t.container.unknown : t.container.directory}</p>
              <div className="mt-3 space-y-4">
                {modes.map((m) => {
                  const Icon = modeIcons[m];
                  return (
                    <div key={m}>
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                        <Icon className="h-4 w-4" aria-hidden />
                        {tracking[locale].result.mode[m]}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {carriers.filter((c) => c.mode === m).map((c) => (
                          <button key={c.name} type="button" aria-pressed={picked === c.name} onClick={() => setPicked(c.name)}
                            className={`rounded-lg border px-3 py-2 text-sm font-bold transition ${picked === c.name ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 text-brand-700 hover:bg-brand-50"}`}>
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {chosen && (
            <a href={chosen.url(clean)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
              {t.container.open} {chosen.name}
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          )}
          <p className="mt-6 text-xs leading-5 text-slate-500">{t.container.note}</p>
        </div>
      )}
    </div>
  );
}

export function ShipmentCard({ s, locale }: { s: PublicShipment; locale: Locale }) {
  const t = tracking[locale].result;
  const ModeIcon = modeIcons[s.mode];
  const current = stages[s.stage - 1];
  const wa = `${site.whatsapp}?text=${encodeURIComponent(t.askMessage(s.ref))}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <header className="bg-brand-950 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-2xl font-extrabold" dir="ltr">{s.ref}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
            <ModeIcon className="h-4 w-4" aria-hidden />
            {t.mode[s.mode]}
          </span>
        </div>
        <p className="mt-3 text-lg font-semibold text-brand-100" dir="ltr">{s.origin} → {s.destination}</p>
        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
          {s.container && (
            <div><dt className="text-brand-200">{t.container}</dt><dd className="mt-1 font-bold" dir="ltr">{s.container}</dd></div>
          )}
          {s.eta && (
            <div><dt className="text-brand-200">{t.eta}</dt><dd className="mt-1 font-bold">{formatDate(s.eta, locale)}</dd></div>
          )}
          <div><dt className="text-brand-200">{t.updated}</dt><dd className="mt-1 font-bold">{formatDate(s.updated, locale)}</dd></div>
        </dl>
      </header>

      <div className="p-6 sm:p-8">
        <p className="text-sm text-slate-500">
          {t.current}: <span className="font-bold text-brand-900">{t.stages[current]}</span>
        </p>
        <ol className="mt-6 space-y-0">
          {stages.map((st, i) => {
            const n = i + 1;
            const done = n < s.stage || (n === s.stage && st === "delivered");
            const active = n === s.stage && st !== "delivered";
            const Icon = done ? CircleCheck : stageIcons[st];
            return (
              <li key={st} className="relative flex gap-4 pb-6 last:pb-0">
                {n < stages.length && (
                  <span className={`absolute start-[19px] top-10 h-[calc(100%-2.5rem)] w-0.5 ${n < s.stage ? "bg-brand-500" : "bg-slate-200"}`} aria-hidden />
                )}
                <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  done ? "bg-brand-500 text-white" : active ? "bg-accent-600 text-white ring-4 ring-accent-600/20" : "bg-slate-100 text-slate-400"
                }`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className={`pt-2 text-sm ${done ? "text-brand-900" : active ? "font-bold text-accent-700" : "text-slate-400"}`}>{t.stages[st]}</span>
              </li>
            );
          })}
        </ol>
        {s.note && (
          <div className="mt-6 rounded-xl bg-brand-50 p-4 text-sm leading-6 text-brand-900">
            <p className="font-bold">{t.note}</p>
            <p className="mt-1">{s.note}</p>
          </div>
        )}
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">
          <MessageCircle className="h-4 w-4" aria-hidden />
          {t.ask}
        </a>
      </div>
    </article>
  );
}
