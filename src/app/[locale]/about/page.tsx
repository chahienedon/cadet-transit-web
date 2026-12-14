import { CheckCircle2, Eye, FileCheck2, Gauge, HandCoins, Scale, ShieldCheck, Ship, Target, Users } from "lucide-react";
import AboutVisual from "@/components/AboutVisual";
import FinalCta from "@/components/FinalCta";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { about } from "@/content/about";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

const valueIcons = { integrity: ShieldCheck, transparency: HandCoins, responsiveness: Gauge, expertise: Scale } as const;
const roleIcons = [FileCheck2, Ship, Scale];

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = about[locale].meta;
  return pageMetadata(locale, "/about", t.title, t.description);
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = about[locale];
  const d = getDictionary(locale);

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.about }]} title={t.header.title} subtitle={t.header.subtitle} />

      {/* Story */}
      <section className="overflow-hidden py-20 sm:py-24">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionTitle eyebrow={t.story.eyebrow} title={t.story.title} />
            </Reveal>
            <div className="mt-6 space-y-5">
              {t.story.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="text-base leading-8 text-slate-600">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            <AboutVisual badge={d.about.badge} />
          </Reveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-brand-gradient py-14 text-white">
        <dl className="container grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {t.numbers.map((n) => (
            <div key={n.label}>
              <dd className="text-4xl font-extrabold sm:text-5xl" dir="ltr">{n.value}</dd>
              <dt className="mt-2 text-sm text-brand-100">{n.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Vision & mission */}
      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            { Icon: Eye, title: d.about.visionTitle, text: d.about.vision },
            { Icon: Target, title: d.about.missionTitle, text: d.about.mission },
          ].map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-2xl font-bold text-brand-900">{title}</h2>
                <p className="mt-3 leading-8 text-slate-600">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.values.eyebrow} title={t.values.title} center />
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.items.map((v, i) => {
              const Icon = valueIcons[v.key as keyof typeof valueIcons] ?? ShieldCheck;
              return (
                <li key={v.key}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
                      <Icon className="h-8 w-8 text-accent-600" aria-hidden />
                      <h3 className="mt-5 text-lg font-bold text-brand-900">{v.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{v.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Coverage + team */}
      <section className="py-20 sm:py-24">
        <div className="container grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow={t.coverage.eyebrow} title={t.coverage.title} subtitle={t.coverage.text} />
            <ul className="mt-8 space-y-3">
              {t.coverage.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl bg-brand-950 p-8 text-white sm:p-10">
              <Users className="h-8 w-8 text-accent-500" aria-hidden />
              <p className="mt-4 text-sm font-bold uppercase tracking-wider text-accent-500">{t.team.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.team.title}</h2>
              <p className="mt-3 leading-8 text-brand-100">{t.team.text}</p>
              <ul className="mt-8 space-y-4">
                {t.team.roles.map((r, i) => {
                  const Icon = roleIcons[i];
                  return (
                    <li key={r.title} className="flex gap-4 rounded-xl bg-white/5 p-4">
                      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-200" aria-hidden />
                      <div>
                        <h3 className="font-bold">{r.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-brand-200">{r.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta locale={locale} t={d.finalCta} />
    </>
  );
}
