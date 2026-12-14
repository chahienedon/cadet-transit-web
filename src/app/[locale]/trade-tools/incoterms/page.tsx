import HelpBand from "@/components/HelpBand";
import IncotermsGuide from "@/components/IncotermsGuide";
import PageHeader from "@/components/PageHeader";
import { tools } from "@/content/tools";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].incoterms;
  return pageMetadata(locale, "/trade-tools/incoterms", t.metaTitle, t.metaDescription);
}

export default async function IncotermsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].incoterms;
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container">
          <ol className="mb-8 grid gap-3 sm:grid-cols-3">
            {t.how.map((h, i) => (
              <li key={h} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-6 text-slate-700 ring-1 ring-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white" dir="ltr">{i + 1}</span>
                {h}
              </li>
            ))}
          </ol>
          <IncotermsGuide locale={locale} />
          <div className="mt-14">
            <HelpBand locale={locale} title={t.needHelp} text={t.needHelpText} cta={t.needHelpCta} />
          </div>
        </div>
      </section>
    </>
  );
}
