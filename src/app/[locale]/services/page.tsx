import { ArrowLeft, ArrowRight, CheckCircle2, Factory } from "lucide-react";
import Link from "next/link";
import FinalCta from "@/components/FinalCta";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { serviceIcons } from "@/components/serviceIcons";
import { serviceSlugs, services } from "@/content/services";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = services[locale].overview;
  return pageMetadata(locale, "/services", t.metaTitle, t.metaDescription);
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = services[locale];
  const d = getDictionary(locale);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.services }]} title={t.overview.title} subtitle={t.overview.subtitle} />

      <section className="py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle title={t.overview.cardsTitle} center />
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {serviceSlugs.map((slug, i) => {
              const s = t.details[slug];
              const Icon = serviceIcons[slug];
              return (
                <Reveal key={slug} delay={i * 100} className="h-full">
                  <Link
                    href={`/${locale}/services/${slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-gradient text-white">
                      <Icon className="h-7 w-7" aria-hidden />
                    </span>
                    <p className="mt-6 text-xs font-bold uppercase tracking-wider text-accent-600">{s.eyebrow}</p>
                    <h2 className="mt-2 text-2xl font-bold text-brand-900">{s.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{s.subtitle}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.features.slice(0, 4).map((f) => (
                        <li key={f.title} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                          {f.title}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-bold text-brand-500 group-hover:text-accent-600">
                      {t.overview.explore}
                      <Arrow className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bg-slate-50">
        <Process t={d.process} />
      </div>

      <section className="py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.overview.industriesEyebrow} title={t.overview.industriesTitle} center />
          </Reveal>
          <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.overview.industries.map((ind, i) => (
              <li key={ind}>
                <Reveal delay={(i % 4) * 60}>
                  <div className="flex h-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-brand-900">
                    <Factory className="h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                    {ind}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta locale={locale} t={d.finalCta} />
    </>
  );
}
