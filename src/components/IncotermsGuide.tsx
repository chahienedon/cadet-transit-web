"use client";

import { Check, Copy, Lightbulb, MapPin, ShieldAlert, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { incotermsUi, obligationKeys, rules, ruleText, type Party, type Rule, type RuleCode } from "@/content/incoterms";

type Props = { locale: Locale; showTable?: boolean };

function partyStyle(p: Party) {
  if (p === "S") return "bg-brand-500 text-white";
  if (p === "B") return "bg-accent-600 text-white";
  return "bg-slate-100 text-slate-500";
}

export default function IncotermsGuide({ locale, showTable = true }: Props) {
  const ui = incotermsUi[locale];
  const texts = ruleText[locale];
  const [code, setCode] = useState<RuleCode>("FCA");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("rule")?.toUpperCase();
    if (q && rules.some((r) => r.code === q)) setCode(q as RuleCode);
  }, []);

  const rule = rules.find((r) => r.code === code) as Rule;
  const text = texts[code];
  const partyName = (p: "S" | "B") => (p === "S" ? ui.seller : ui.buyer);

  const select = (c: RuleCode) => {
    setCode(c);
    setCopied(false);
    const url = new URL(window.location.href);
    url.searchParams.set("rule", c);
    window.history.replaceState(null, "", url);
  };

  const copyWording = async () => {
    try {
      await navigator.clipboard.writeText(text.wording);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  // Journey positions are 0..4; map to percentages along the bar.
  const pct = (n: number) => `${(n / 4) * 100}%`;

  return (
    <div>
      {/* Rule picker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-brand-900">{ui.choose}</p>
        {(["any", "sea"] as const).map((g) => (
          <div key={g} className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{g === "any" ? ui.anyMode : ui.seaOnly}</p>
            <div className="mt-2 flex flex-wrap gap-2" dir="ltr" role="radiogroup" aria-label={g === "any" ? ui.anyMode : ui.seaOnly}>
              {rules.filter((r) => r.group === g).map((r) => (
                <button
                  key={r.code}
                  type="button"
                  role="radio"
                  aria-checked={r.code === code}
                  onClick={() => select(r.code)}
                  className={`min-w-[4.5rem] rounded-lg px-4 py-2.5 text-sm font-extrabold tracking-wide transition ${
                    r.code === code
                      ? "bg-brand-700 text-white shadow-lg shadow-brand-700/25"
                      : "bg-brand-50 text-brand-700 hover:bg-brand-100"
                  }`}
                >
                  {r.code}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Result */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white" aria-live="polite">
        <div className="bg-brand-950 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-accent-600 px-3 py-1.5 text-xl font-extrabold" dir="ltr">{rule.code}</span>
            <h3 className="text-xl font-bold sm:text-2xl">{text.name}</h3>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-brand-100">
              {rule.group === "any" ? ui.anyMode : ui.seaOnly}
            </span>
          </div>
          <p className="mt-4 flex gap-2 leading-7 text-brand-100">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
            <span><strong className="text-white">{ui.delivery}: </strong>{text.delivery}</span>
          </p>

          {/* Journey bar */}
          <div className="mt-10 pb-2">
            <div className="relative mx-3 h-2 rounded-full bg-white/10">
              <div className="absolute inset-y-0 start-0 rounded-full bg-brand-300" style={{ width: pct(rule.riskAt) }} />
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-brand-950 bg-white ltr:-translate-x-1/2 rtl:translate-x-1/2" style={{ insetInlineStart: pct(i) }} />
              ))}
              <span
                className="absolute -top-9 flex flex-col items-center ltr:-translate-x-1/2 rtl:translate-x-1/2"
                style={{ insetInlineStart: pct(rule.riskAt) }}
              >
                <span className="flex items-center gap-1 whitespace-nowrap rounded-md bg-accent-600 px-2 py-0.5 text-[11px] font-bold">
                  <ShieldAlert className="h-3 w-3" aria-hidden />
                  {ui.riskPasses}
                </span>
                <span className="h-3 w-0.5 bg-accent-600" />
              </span>
              <span
                className="absolute top-4 flex flex-col items-center ltr:-translate-x-1/2 rtl:translate-x-1/2"
                style={{ insetInlineStart: pct(rule.costAt) }}
              >
                <span className="h-3 w-0.5 bg-brand-200" />
                <span className="flex items-center gap-1 whitespace-nowrap rounded-md bg-brand-200 px-2 py-0.5 text-[11px] font-bold text-brand-950">
                  <Wallet className="h-3 w-3" aria-hidden />
                  {ui.costPasses}
                </span>
              </span>
            </div>
            <div className="mt-14 grid grid-cols-5 gap-1 text-center text-[10px] leading-4 text-brand-200 sm:text-xs">
              {ui.journey.map((j) => (
                <span key={j}>{j}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-lg font-bold text-brand-900">{ui.responsibilities}</h4>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-brand-500" />{ui.seller}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-accent-600" />{ui.buyer}</span>
            </div>
          </div>
          <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {obligationKeys.map((k) => {
              const p = rule.obligations[k];
              const label =
                p === "N"
                  ? ui.none
                  : k === "insurance" && rule.insuranceLevel
                    ? `${partyName(p)} · ${rule.insuranceLevel === "A" ? ui.insuranceA : ui.insuranceC}`
                    : partyName(p);
              return (
                <li key={k} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-sm font-semibold text-slate-700">{ui.obligations[k]}</span>
                  <span className="flex flex-col items-start gap-1 sm:items-end">
                    <span className={`rounded-md px-3 py-1 text-xs font-bold ${partyStyle(p)}`}>{label}</span>
                    {p === "N" && <span className="text-[11px] text-slate-500">{ui.noneDetail(partyName(rule.transitRisk))}</span>}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-amber-50 p-4 text-sm leading-7 text-amber-900">
              <p className="flex items-center gap-2 font-bold"><Lightbulb className="h-4 w-4" aria-hidden />{ui.tip}</p>
              <p className="mt-1">{text.tip}</p>
            </div>
            <div className="rounded-xl bg-brand-50 p-4 text-sm">
              <p className="font-bold text-brand-900">{ui.wording}</p>
              <div className="mt-2 flex items-center gap-2">
                <code className="flex-1 rounded-md bg-white px-3 py-2 font-mono text-xs text-brand-700 ring-1 ring-brand-100" dir="ltr">{text.wording}</code>
                <button type="button" onClick={copyWording} className="inline-flex items-center gap-1 rounded-md bg-brand-700 px-3 py-2 text-xs font-bold text-white hover:bg-brand-900">
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                  {copied ? ui.copied : ui.copy}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTable && (
        <div className="mt-10">
          <h3 className="text-xl font-bold text-brand-900">{ui.compare}</h3>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-slate-50 text-xs text-slate-600">
                <tr>
                  <th className="px-3 py-3 text-start">{ui.rule}</th>
                  {obligationKeys.map((k) => (
                    <th key={k} className="px-3 py-3 text-center font-semibold">{ui.obligations[k]}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rules.map((r) => (
                  <tr key={r.code} className={r.code === code ? "bg-brand-50/60" : undefined}>
                    <th scope="row" className="px-3 py-2.5 text-start">
                      <button type="button" onClick={() => select(r.code)} className="font-extrabold text-brand-700 hover:underline" dir="ltr">
                        {r.code}
                      </button>
                    </th>
                    {obligationKeys.map((k) => {
                      const p = r.obligations[k];
                      return (
                        <td key={k} className="px-3 py-2.5 text-center">
                          <span className={`inline-block min-w-[2rem] rounded px-2 py-0.5 text-xs font-bold ${partyStyle(p)}`}>
                            {p === "S" ? ui.sellerShort : p === "B" ? ui.buyerShort : "—"}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {ui.sellerShort} = {ui.seller} · {ui.buyerShort} = {ui.buyer} · — = {ui.none}. {ui.disclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
