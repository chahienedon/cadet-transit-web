import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Plane,
  Scale,
  Ship,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

const icons: Record<string, LucideIcon> = {
  customs: FileCheck2,
  legal: Scale,
  sea: Ship,
  air: Plane,
  road: Truck,
  warehouse: Warehouse,
};

type Props = { locale: Locale; t: Dictionary["services"] };

export default function ServicesGrid({ locale, t }: Props) {
  const l = (href: string) => `/${locale}${href}`;
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="bg-slate-50 py-20 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-accent-600">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">{t.title}</h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{t.subtitle}</p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((s, i) => {
            const Icon = icons[s.key] ?? FileCheck2;
            const featured = i < 2;
            return (
              <li key={s.key}>
                <Link
                  href={l(s.href)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
                >
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" />
                  <span
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-xl transition ${
                      featured
                        ? "bg-brand-gradient text-white"
                        : "bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-brand-900">{s.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{s.description}</p>
                  <ul className="mt-5 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-brand-500 group-hover:text-accent-600">
                    {t.learnMore}
                    <Arrow className="h-4 w-4 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand-gradient p-8 text-white sm:p-10 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold">{t.cta.title}</h3>
            <p className="mt-2 text-brand-100">{t.cta.text}</p>
          </div>
          <Link href={l("/trade-tools/consultation-request")} className="btn-primary shrink-0 px-7 py-3.5 text-base">
            {t.cta.button}
            <Arrow className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
