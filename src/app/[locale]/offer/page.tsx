import { BadgeCheck, Building2, CalendarCheck, Factory, Gauge, HandCoins, MapPin, MessageCircle, Plane, ShieldCheck, Warehouse } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { offer } from "@/content/offer";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";
import { site } from "@/lib/site";

const locationIcons = { airport: Plane, warehouse: Warehouse, network: MapPin } as const;
const commitmentIcons = { cost: HandCoins, security: ShieldCheck, speed: Gauge, pro: BadgeCheck } as const;

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = offer[locale].meta;
  return pageMetadata(locale, "/offer", t.title, t.description);
}

export default async function OfferPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = offer[locale];
  const d = getDictionary(locale);

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.offer }]} eyebrow={t.header.eyebrow} title={t.header.title} subtitle={t.header.subtitle} />

      {/* Key figures */}
      <section className="bg-brand-gradient py-12 text-white">
        <dl className="container grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {t.highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-brand-100">{h.label}</dt>
              <dd className="text-4xl font-extrabold sm:text-5xl" dir="ltr">{h.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Intro + clearance time */}
      <section className="py-20 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <SectionTitle eyebrow={t.intro.eyebrow} title={t.intro.title} />
            </Reveal>
            <div className="mt-6 space-y-5">
              {t.intro.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="text-base leading-8 text-slate-600">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-2">
            <div className="rounded-3xl border border-accent-600/20 bg-accent-50 p-8 text-center">
              <p className="text-7xl font-extrabold leading-none text-accent-600" dir="ltr">{t.delay.value}</p>
              <h2 className="mt-3 text-xl font-bold text-brand-900">{t.delay.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{t.delay.text}</p>
              <p className="mt-4 border-t border-accent-600/15 pt-4 text-xs leading-6 text-slate-500">* {t.delay.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Location + network */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.location.eyebrow} title={t.location.title} center />
          </Reveal>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {t.location.items.map((item, i) => {
              const Icon = locationIcons[item.key as keyof typeof locationIcons] ?? MapPin;
              return (
                <li key={item.key}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <h3 className="mt-5 text-lg font-bold text-brand-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal>
            <div className="mt-10 rounded-2xl bg-brand-950 p-7 text-white sm:p-10">
              <h3 className="text-xl font-bold">{t.network.title}</h3>
              <p className="mt-2 text-sm text-brand-200">{t.network.text}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {t.network.regions.map((r) => (
                  <div key={r.label}>
                    <p className="text-sm font-bold uppercase tracking-wider text-accent-500">{r.label}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {r.places.map((p) => (
                        <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm">
                          <MapPin className="h-3.5 w-3.5 text-brand-200" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Commitments */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.commitments.eyebrow} title={t.commitments.title} center />
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.commitments.items.map((c, i) => {
              const Icon = commitmentIcons[c.key as keyof typeof commitmentIcons] ?? ShieldCheck;
              return (
                <li key={c.key}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="h-full rounded-2xl border border-slate-200 p-7">
                      <Icon className="h-8 w-8 text-accent-600" aria-hidden />
                      <h3 className="mt-5 text-lg font-bold text-brand-900">{c.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{c.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Reference projects */}
      <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-24">
        <div className="absolute -start-40 -top-40 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" aria-hidden />
        <div className="container relative grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.text} tone="dark" />
          </Reveal>
          <ol className="space-y-4 self-center">
            {t.projects.items.map((p, i) => (
              <li key={p}>
                <Reveal delay={i * 100}>
                  <div className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-600">
                      <Factory className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-semibold leading-7">{p}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">{t.cta.title}</h2>
              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{t.cta.text}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href={`/${locale}/trade-tools/consultation-request`} className="btn-primary px-7 py-3.5 text-base">
                  <CalendarCheck className="h-5 w-5" aria-hidden />
                  {t.cta.primary}
                </Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] px-7 py-3.5 text-base text-white hover:brightness-110">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {t.cta.secondary}
                </a>
              </div>
              <p className="mt-10 inline-flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="h-4 w-4 text-brand-300" aria-hidden />
                {t.company.name} · {t.company.role}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
