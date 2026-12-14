import { AlertTriangle, ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Plane, Ship, Truck, Warehouse } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import IncotermsGuide from "@/components/IncotermsGuide";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { serviceIcons } from "@/components/serviceIcons";
import { serviceSlugs, services, type ServiceSlug } from "@/content/services";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/page";

type Params = { params: Promise<{ locale: string; slug: string }> };
const modeIcons: Record<string, typeof Ship> = { sea: Ship, air: Plane, road: Truck, warehouse: Warehouse };

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

async function resolve(params: Params["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !serviceSlugs.includes(slug as ServiceSlug)) notFound();
  return { locale, slug: slug as ServiceSlug };
}

export async function generateMetadata({ params }: Params) {
  const { locale, slug } = await resolve(params);
  const s = services[locale].details[slug];
  return pageMetadata(locale, `/services/${slug}`, s.metaTitle, s.metaDescription);
}

export default async function ServiceDetailPage({ params }: Params) {
  const { locale, slug } = await resolve(params);
  const s = services[locale].details[slug];
  const all = services[locale];
  const d = getDictionary(locale);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const Icon = serviceIcons[slug];

  return (
    <>
      <PageHeader
        locale={locale}
        homeLabel={d.nav.home}
        crumbs={[{ label: d.nav.services, href: "/services" }, { label: s.metaTitle }]}
        eyebrow={s.eyebrow}
        title={s.title}
        subtitle={s.subtitle}
      />

      {/* Intro + outcome */}
      <section className="py-20 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-3">
            <SectionTitle title={s.introTitle} />
            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">{s.intro}</p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-2">
            <div className="rounded-2xl bg-brand-gradient p-8 text-white">
              <Icon className="h-10 w-10 text-brand-100" aria-hidden />
              <h3 className="mt-5 text-lg font-bold">{s.outcomeTitle}</h3>
              <p className="mt-2 leading-8 text-brand-100">{s.outcome}</p>
              <Link href={`/${locale}/trade-tools/consultation-request?service=${slug}`} className="btn-primary mt-6">
                {s.cta}
                <Arrow className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Modes (freight only) */}
      {s.modes && (
        <section className="pb-20 sm:pb-24">
          <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.modes.map((m, i) => {
              const MIcon = modeIcons[m.id] ?? Ship;
              return (
                <Reveal key={m.id} delay={i * 80} className="h-full">
                  <div id={m.id} className="h-full scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                      <MIcon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-brand-900">{m.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{m.text}</p>
                    <ul className="mt-4 space-y-2">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle title={s.featuresTitle} center />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.features.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={(i % 4) * 70} className="h-full">
                  <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                    <BadgeCheck className="h-7 w-7 text-accent-600" aria-hidden />
                    <h3 className="mt-4 font-bold text-brand-900">{f.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Incoterms (freight only) */}
      {s.incotermsTitle && (
        <section className="py-20 sm:py-24">
          <div className="container">
            <Reveal>
              <SectionTitle title={s.incotermsTitle} subtitle={s.incotermsText} />
            </Reveal>
            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <IncotermsGuide locale={locale} showTable={false} />
              </div>
              {s.safeguards && (
                <aside className="h-fit rounded-2xl border border-amber-200 bg-amber-50 p-6">
                  <h3 className="flex items-center gap-2 font-bold text-amber-900">
                    <AlertTriangle className="h-5 w-5" aria-hidden />
                    {s.safeguardsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {s.safeguards.map((g) => (
                      <li key={g} className="text-sm leading-7 text-amber-900">{g}</li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={s.incotermsTitle ? "bg-slate-50 py-20 sm:py-24" : "py-20 sm:py-24"}>
        <div className="container max-w-4xl">
          <Reveal>
            <SectionTitle title={s.faqTitle} center />
          </Reveal>
          <div className="mt-10">
            <Faq items={s.faq} />
          </div>
          {s.disclaimer && <p className="mt-6 text-center text-xs leading-6 text-slate-500">{s.disclaimer}</p>}
        </div>
      </section>

      {/* Other services */}
      <section className="pb-4 pt-20 sm:pt-24">
        <div className="container grid gap-5 md:grid-cols-2">
          {serviceSlugs.filter((x) => x !== slug).map((other) => {
            const o = all.details[other];
            const OIcon = serviceIcons[other];
            return (
              <Link key={other} href={`/${locale}/services/${other}`} className="group flex items-center gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-brand-200 hover:shadow-lg">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                  <OIcon className="h-6 w-6" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-accent-600">{o.eyebrow}</span>
                  <span className="mt-1 block font-bold text-brand-900">{o.title}</span>
                </span>
                <Arrow className="h-5 w-5 text-brand-300" aria-hidden />
              </Link>
            );
          })}
        </div>
      </section>

      <FinalCta locale={locale} t={d.finalCta} />
    </>
  );
}
