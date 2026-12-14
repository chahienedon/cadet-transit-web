import { ArrowLeft, ArrowRight, BookOpenCheck, Calculator, CheckSquare, PackageSearch, Square } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";

const anyMode = ["EXW", "FCA", "CPT", "CIP", "DAP", "DPU", "DDP"];
const seaOnly = ["FAS", "FOB", "CFR", "CIF"];

export default function ToolsTeaser({ locale, t }: { locale: Locale; t: Dictionary["tools"] }) {
  const l = (href: string) => `/${locale}${href}`;
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-accent-600">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold text-brand-900 sm:text-4xl">{t.title}</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">{t.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Incoterms */}
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <BookOpenCheck className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{t.incoterms.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{t.incoterms.text}</p>

              <div className="mt-6 space-y-4">
                {[
                  { label: t.incoterms.anyMode, rules: anyMode, tone: "bg-brand-50 text-brand-700 hover:bg-brand-500" },
                  { label: t.incoterms.seaOnly, rules: seaOnly, tone: "bg-accent-600/10 text-accent-700 hover:bg-accent-600" },
                ].map((g) => (
                  <div key={g.label}>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{g.label}</p>
                    <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
                      {g.rules.map((r) => (
                        <Link
                          key={r}
                          href={l(`/trade-tools/incoterms?rule=${r}`)}
                          className={`rounded-lg px-3 py-2 text-sm font-extrabold tracking-wide transition hover:text-white ${g.tone}`}
                        >
                          {r}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Link href={l("/trade-tools/incoterms")} className="btn-outline mt-auto self-start pt-3">
                {t.incoterms.cta}
                <Arrow className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          {/* Checklist */}
          <Reveal delay={120} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-600 text-white">
                <CheckSquare className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{t.checklist.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{t.checklist.text}</p>
              <ul className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200">
                {t.checklist.items.map((item, i) => (
                  <li key={item} className="flex items-center gap-3 px-4 py-3 text-sm">
                    {i < 3 ? (
                      <CheckSquare className="h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                    ) : (
                      <Square className="h-5 w-5 shrink-0 text-slate-300" aria-hidden />
                    )}
                    <span className={i < 3 ? "text-slate-800" : "text-slate-500"}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href={l("/trade-tools/customs-checklist")} className="btn-outline mt-6 self-start">
                {t.checklist.cta}
                <Arrow className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {t.quick.map((q, i) => {
            const Icon = i === 0 ? Calculator : PackageSearch;
            return (
              <Reveal key={q.href} delay={i * 120}>
                <Link href={l(q.href)} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-brand-900">{q.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-600">{q.text}</span>
                  </span>
                  <Arrow className="h-5 w-5 shrink-0 text-brand-300 group-hover:text-accent-600" aria-hidden />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
