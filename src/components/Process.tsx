import { ClipboardList, Calculator, FileCheck2, PackageCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";

const icons = [ClipboardList, Calculator, FileCheck2, PackageCheck];

export default function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-accent-600">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold text-brand-900 sm:text-4xl">{t.title}</h2>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span className="absolute inset-x-[12%] top-8 hidden h-0.5 border-t-2 border-dashed border-brand-200 md:block" aria-hidden />
          {t.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title}>
                <Reveal delay={i * 120} className="relative text-center">
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-500 shadow-lg ring-1 ring-slate-200">
                    <Icon className="h-7 w-7" aria-hidden />
                    <span className="absolute -end-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white" dir="ltr">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-brand-900">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-7 text-slate-600">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
