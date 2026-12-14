"use client";

import { ArrowDownToLine, ArrowUpFromLine, CheckSquare, Printer, RotateCcw, Square } from "lucide-react";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { documents, tools, type DocCondition, type DocGroup, type Flow } from "@/content/tools";

const groupOrder: DocGroup[] = ["company", "commercial", "bank", "transport", "customs", "origin", "control"];

export default function CustomsChecklist({ locale }: { locale: Locale }) {
  const t = tools[locale].checklist;
  const docs = documents[locale];
  const [flow, setFlow] = useState<Flow>("import");
  const [conds, setConds] = useState<Record<DocCondition, boolean>>({ preferential: false, agrifood: false, regulated: false });
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const visible = useMemo(
    () => docs.filter((d) => d.flows.includes(flow) && (!d.when || conds[d.when])),
    [docs, flow, conds],
  );
  const done = visible.filter((d) => checked[`${flow}:${d.id}`]).length;
  const pctDone = visible.length ? Math.round((done / visible.length) * 100) : 0;

  const toggle = (id: string) => setChecked((c) => ({ ...c, [`${flow}:${id}`]: !c[`${flow}:${id}`] }));

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Controls */}
      <aside className="h-fit space-y-6 rounded-2xl border border-slate-200 bg-white p-6 print:hidden lg:sticky lg:top-28">
        <fieldset>
          <legend className="text-sm font-bold text-brand-900">{t.flowLabel}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["import", "export"] as Flow[]).map((f) => {
              const Icon = f === "import" ? ArrowDownToLine : ArrowUpFromLine;
              const active = flow === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFlow(f)}
                  className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-sm font-bold transition ${
                    active ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 text-brand-700 hover:border-brand-200 hover:bg-brand-50"
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden />
                  {f === "import" ? t.import : t.export}
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-bold text-brand-900">{t.optionsLabel}</legend>
          <div className="mt-3 space-y-2">
            {(Object.keys(t.options) as DocCondition[]).map((k) => (
              <label key={k} className="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm leading-6 text-slate-700 hover:bg-slate-50">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 accent-brand-500"
                  checked={conds[k]}
                  onChange={() => setConds((c) => ({ ...c, [k]: !c[k] }))}
                />
                {t.options[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-700">{t.progress(done, visible.length)}</span>
            <span className="font-bold text-brand-500" dir="ltr">{pctDone}%</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-300 to-brand-500 transition-all" style={{ width: `${pctDone}%` }} />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => window.print()} className="btn-outline flex-1 py-2.5">
            <Printer className="h-4 w-4" aria-hidden />
            {t.print}
          </button>
          <button type="button" onClick={() => setChecked({})} className="btn border border-slate-200 py-2.5 text-slate-600 hover:bg-slate-50" aria-label={t.reset} title={t.reset}>
            <RotateCcw className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </aside>

      {/* List */}
      <div className="space-y-6 lg:col-span-2">
        <h2 className="hidden text-xl font-bold print:block">{flow === "import" ? t.import : t.export}</h2>
        {groupOrder.map((g) => {
          const items = visible.filter((d) => d.group === g);
          if (!items.length) return null;
          return (
            <section key={g} className="rounded-2xl border border-slate-200 bg-white">
              <h3 className="border-b border-slate-100 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-brand-700">{t.groups[g]}</h3>
              <ul className="divide-y divide-slate-100">
                {items.map((d) => {
                  const on = !!checked[`${flow}:${d.id}`];
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(d.id)}
                        className="flex w-full items-start gap-4 px-5 py-4 text-start transition hover:bg-slate-50"
                      >
                        {on ? (
                          <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                        ) : (
                          <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden />
                        )}
                        <span>
                          <span className={`block font-semibold ${on ? "text-slate-400 line-through" : "text-brand-900"}`}>
                            {d.title}
                            {d.when && (
                              <span className="ms-2 inline-block rounded bg-accent-600/10 px-1.5 py-0.5 align-middle text-[10px] font-bold text-accent-700 no-underline">
                                {t.options[d.when].split(/[(،,]/)[0].trim()}
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-slate-500">{d.note}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <p className="text-xs leading-6 text-slate-500">{t.disclaimer}</p>
      </div>
    </div>
  );
}
