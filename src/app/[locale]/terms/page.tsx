import LegalPage from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/terms", terms[locale].title, terms[locale].description);
}

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  return <LegalPage locale={locale} doc={terms[locale]} homeLabel={getDictionary(locale).nav.home} />;
}
