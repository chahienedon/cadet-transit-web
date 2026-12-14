import CustomsChecklist from "@/components/CustomsChecklist";
import HelpBand from "@/components/HelpBand";
import PageHeader from "@/components/PageHeader";
import { tools } from "@/content/tools";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].checklist;
  return pageMetadata(locale, "/trade-tools/customs-checklist", t.metaTitle, t.metaDescription);
}

export default async function ChecklistPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].checklist;
  const d = getDictionary(locale);
  return (
    <>
      <div className="print:hidden">
        <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      </div>
      <section className="bg-slate-50 py-14 sm:py-20 print:bg-white print:py-0">
        <div className="container">
          <CustomsChecklist locale={locale} />
          <div className="mt-14">
            <HelpBand locale={locale} title={t.helpTitle} text={t.helpText} cta={t.helpCta} />
          </div>
        </div>
      </section>
    </>
  );
}
