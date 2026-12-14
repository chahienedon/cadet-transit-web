import GlossarySearch from "@/components/GlossarySearch";
import PageHeader from "@/components/PageHeader";
import { glossary } from "@/content/glossary";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = glossary[locale];
  return pageMetadata(locale, "/trade-tools/glossary", t.metaTitle, t.metaDescription);
}

export default async function GlossaryPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = glossary[locale];
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container max-w-5xl">
          <GlossarySearch locale={locale} />
        </div>
      </section>
    </>
  );
}
