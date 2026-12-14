import CostCalculator from "@/components/CostCalculator";
import PageHeader from "@/components/PageHeader";
import { calculator } from "@/content/calculator";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = calculator[locale];
  return pageMetadata(locale, "/trade-tools/cost-calculator", t.metaTitle, t.metaDescription);
}

export default async function CostCalculatorPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = calculator[locale];
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container">
          <CostCalculator locale={locale} />
        </div>
      </section>
    </>
  );
}
