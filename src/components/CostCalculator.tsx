"use client";

import { ArrowLeft, ArrowRight, Calculator, Printer, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import {
  calculator, currencies, defaultInsurancePct, dutyRates, incoterms, needs, vatRates,
  type Currency, type Incoterm,
} from "@/content/calculator";

const dzd = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 1 });

function num(s: string) {
  const n = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-brand-100 disabled:bg-slate-50 disabled:text-slate-400";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-brand-900">{label}</span>
      <span className="mt-1.5 block">{children}</span>
      {hint && <span className="mt-1.5 block text-xs leading-5 text-slate-500">{hint}</span>}
    </label>
  );
}

function NumberInput({ value, onChange, disabled, placeholder }: { value: string; onChange: (v: string) => void; disabled?: boolean; placeholder?: string }) {
  return (
    <input
      type="text"
      inputMode="decimal"
      dir="ltr"
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value.replace(/[^\d.,\s]/g, ""))}
      className={`${inputCls} text-start`}
    />
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-slate-200 bg-white p-6">
      <legend className="sr-only">{title}</legend>
      <p className="flex items-center gap-3 text-base font-bold text-brand-900">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white" dir="ltr">{n}</span>
        {title}
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function CostCalculator({ locale }: { locale: Locale }) {
  const t = calculator[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const [incoterm, setIncoterm] = useState<Incoterm>("FOB");
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [value, setValue] = useState("");
  const [rate, setRate] = useState("");
  const [freight, setFreight] = useState("");
  const [insurance, setInsurance] = useState("");
  const [quantity, setQuantity] = useState("");
  const [duty, setDuty] = useState<number | "custom">(30);
  const [customDuty, setCustomDuty] = useState("");
  const [other, setOther] = useState("0");
  const [vat, setVat] = useState(19);
  const [local, setLocal] = useState("");

  const need = needs[incoterm];
  const hint = need.freight ? t.incotermHint.ef : need.insurance ? t.incotermHint.c : t.incotermHint.ci;

  const r = useMemo(() => {
    const v = num(value);
    const fx = currency === "DZD" ? 1 : num(rate);
    if (!v || !fx) return null;
    const f = need.freight ? num(freight) : 0;
    const insEstimated = need.insurance && insurance.trim() === "";
    const ins = need.insurance ? (insEstimated ? ((v + f) * defaultInsurancePct) / 100 : num(insurance)) : 0;
    const cif = (v + f + ins) * fx;
    const dutyPct = duty === "custom" ? num(customDuty) : duty;
    const dd = (cif * dutyPct) / 100;
    const oth = (cif * num(other)) / 100;
    const vatAmt = ((cif + dd + oth) * vat) / 100;
    const taxes = dd + oth + vatAmt;
    const loc = num(local);
    const landed = cif + taxes + loc;
    const q = num(quantity);
    return { v: v * fx, f: f * fx, ins: ins * fx, insEstimated, cif, dd, dutyPct, oth, otherPct: num(other), vatAmt, taxes, loc, landed, unit: q ? landed / q : 0 };
  }, [value, rate, currency, need, freight, insurance, duty, customDuty, other, vat, local, quantity]);

  const reset = () => {
    setIncoterm("FOB"); setCurrency("EUR"); setValue(""); setRate(""); setFreight(""); setInsurance("");
    setQuantity(""); setDuty(30); setCustomDuty(""); setOther("0"); setVat(19); setLocal("");
  };

  const Row = ({ label, amount, note, strong }: { label: string; amount: number; note?: string; strong?: boolean }) => (
    <div className={`flex items-baseline justify-between gap-4 py-2.5 ${strong ? "font-bold text-brand-900" : "text-slate-600"}`}>
      <dt className="text-sm">
        {label}
        {note && <span className="ms-1.5 text-xs font-normal text-slate-400">({note})</span>}
      </dt>
      <dd className="whitespace-nowrap text-sm tabular-nums" dir="ltr">{dzd.format(amount)} DA</dd>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 print:hidden lg:col-span-2">
        <Step n={1} title={t.steps.goods}>
          <div className="sm:col-span-2">
            <span className="text-sm font-semibold text-brand-900">{t.fields.incoterm}</span>
            <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
              {incoterms.map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={incoterm === i}
                  onClick={() => setIncoterm(i)}
                  className={`rounded-lg border px-3.5 py-2 text-sm font-extrabold tracking-wide transition ${
                    incoterm === i ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 text-brand-700 hover:border-brand-200 hover:bg-brand-50"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{hint}</p>
          </div>
          <Field label={t.fields.value}>
            <NumberInput value={value} onChange={setValue} placeholder="0" />
          </Field>
          <Field label={t.fields.currency}>
            <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={inputCls} dir="ltr">
              {currencies.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          {currency !== "DZD" && (
            <Field label={t.fields.rate} hint={t.fields.rateHint}>
              <NumberInput value={rate} onChange={setRate} />
            </Field>
          )}
          <Field label={t.fields.quantity} hint={t.fields.quantityHint}>
            <NumberInput value={quantity} onChange={setQuantity} />
          </Field>
        </Step>

        <Step n={2} title={t.steps.transport}>
          <Field label={`${t.fields.freight} (${currency})`} hint={need.freight ? t.fields.freightHint : t.fields.included}>
            <NumberInput value={need.freight ? freight : ""} onChange={setFreight} disabled={!need.freight} />
          </Field>
          <Field label={`${t.fields.insurance} (${currency})`} hint={need.insurance ? t.fields.insuranceHint : t.fields.included}>
            <NumberInput value={need.insurance ? insurance : ""} onChange={setInsurance} disabled={!need.insurance} />
          </Field>
        </Step>

        <Step n={3} title={t.steps.taxes}>
          <div className="sm:col-span-2">
            <span className="text-sm font-semibold text-brand-900">{t.fields.duty}</span>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {[...dutyRates, "custom" as const].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={duty === d}
                  onClick={() => setDuty(d)}
                  className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
                    duty === d ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 text-brand-700 hover:border-brand-200 hover:bg-brand-50"
                  }`}
                >
                  {d === "custom" ? t.fields.custom : <span dir="ltr">{d}%</span>}
                </button>
              ))}
              {duty === "custom" && (
                <span className="w-28">
                  <NumberInput value={customDuty} onChange={setCustomDuty} placeholder="%" />
                </span>
              )}
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{t.fields.dutyHint}</p>
          </div>
          <Field label={t.fields.other} hint={t.fields.otherHint}>
            <NumberInput value={other} onChange={setOther} />
          </Field>
          <Field label={t.fields.vat}>
            <select value={vat} onChange={(e) => setVat(Number(e.target.value))} className={inputCls}>
              {vatRates.map((v) => <option key={v} value={v}>{v}%</option>)}
            </select>
          </Field>
        </Step>

        <Step n={4} title={t.steps.local}>
          <div className="sm:col-span-2">
            <Field label={t.fields.local} hint={t.fields.localHint}>
              <NumberInput value={local} onChange={setLocal} />
            </Field>
          </div>
        </Step>
      </div>

      <aside className="h-fit space-y-5 lg:sticky lg:top-28">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-brand-900">
            <Calculator className="h-5 w-5 text-brand-500" aria-hidden />
            {t.result.title}
          </h2>
          {!r ? (
            <p className="mt-4 text-sm leading-6 text-slate-500">{t.result.empty}</p>
          ) : (
            <>
              <dl className="mt-3 divide-y divide-slate-100">
                <Row label={t.result.invoice} amount={r.v} note={incoterm} />
                {need.freight && <Row label={t.result.freight} amount={r.f} />}
                {need.insurance && <Row label={t.result.insurance} amount={r.ins} note={r.insEstimated ? t.result.estimated : undefined} />}
                <Row label={t.result.customsValue} amount={r.cif} strong />
                <Row label={t.result.duty} amount={r.dd} note={`${pct.format(r.dutyPct)}%`} />
                {r.oth > 0 && <Row label={t.result.other} amount={r.oth} note={`${pct.format(r.otherPct)}%`} />}
                <Row label={t.result.vat} amount={r.vatAmt} note={`${vat}%`} />
                <Row label={t.result.taxes} amount={r.taxes} strong />
                {r.loc > 0 && <Row label={t.result.local} amount={r.loc} />}
              </dl>
              <div className="mt-4 rounded-xl bg-brand-950 p-5 text-white">
                <p className="text-sm text-brand-200">{t.result.landed}</p>
                <p className="mt-1 text-3xl font-extrabold tabular-nums" dir="ltr">{dzd.format(r.landed)} DA</p>
                {r.unit > 0 && (
                  <p className="mt-2 text-sm text-brand-100">
                    {t.result.perUnit}: <span className="font-bold tabular-nums" dir="ltr">{dzd.format(r.unit)} DA</span>
                  </p>
                )}
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">{t.result.share(`${pct.format((r.taxes / r.cif) * 100)}%`)}</p>
            </>
          )}
          <div className="mt-5 flex gap-2 print:hidden">
            <button type="button" onClick={() => window.print()} disabled={!r} className="btn-outline flex-1 py-2.5 disabled:opacity-40">
              <Printer className="h-4 w-4" aria-hidden />
              {t.print}
            </button>
            <button type="button" onClick={reset} className="btn border border-slate-200 py-2.5 text-slate-600 hover:bg-slate-50" aria-label={t.reset} title={t.reset}>
              <RotateCcw className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
        <p className="text-xs leading-6 text-slate-500">{t.disclaimer}</p>
        <div className="rounded-2xl bg-brand-50 p-6 print:hidden">
          <h3 className="font-bold text-brand-900">{t.ctaTitle}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{t.ctaText}</p>
          <Link href={`/${locale}/trade-tools/consultation-request?service=customs-clearance`} className="btn-primary mt-4">
            {t.cta}
            <Arrow className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </aside>
    </div>
  );
}
