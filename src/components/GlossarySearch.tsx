"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { glossary } from "@/content/glossary";

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ْ]/g, "");
}

export default function GlossarySearch({ locale }: { locale: Locale }) {
  const g = glossary[locale];
  const [q, setQ] = useState("");
  const items = useMemo(() => {
    const n = normalize(q.trim());
    const sorted = [...g.terms].sort((a, b) => a.term.localeCompare(b.term, locale));
    if (!n) return sorted;
    return sorted.filter((t) => normalize(`${t.term} ${t.abbr ?? ""} ${t.def}`).includes(n));
  }, [q, g.terms, locale]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={g.search}
          aria-label={g.search}
          className="w-full rounded-xl border border-slate-200 bg-white py-4 pe-4 ps-12 text-base shadow-sm outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-brand-100"
        />
      </div>
      <p className="mt-3 text-sm text-slate-500">{g.count(items.length)}</p>
      {items.length === 0 ? (
        <p className="mt-10 text-center text-slate-500">{g.empty}</p>
      ) : (
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((t) => (
            <div key={t.term} className="rounded-2xl border border-slate-200 bg-white p-6">
              <dt className="flex flex-wrap items-center gap-2 text-lg font-bold text-brand-900">
                {t.term}
                {t.abbr && <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-extrabold text-brand-500" dir="ltr">{t.abbr}</span>}
              </dt>
              <dd className="mt-2 text-sm leading-7 text-slate-600">{t.def}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
