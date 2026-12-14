import { BadgeCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function TrustBar({ t }: { t: Dictionary["trust"] }) {
  return (
    <section className="border-b border-slate-200 bg-white" aria-label={t.label}>
      <div className="container flex flex-col items-center gap-4 py-6 lg:flex-row lg:gap-8">
        <p className="shrink-0 text-xs font-bold uppercase tracking-wider text-slate-500">{t.label}</p>
        <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
          {t.items.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50/60 px-3.5 py-1.5 text-xs font-semibold text-brand-700"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-brand-300" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
