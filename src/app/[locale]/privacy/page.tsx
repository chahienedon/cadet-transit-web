import LegalPage from "@/components/LegalPage";
import { privacy } from "@/content/legal";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/privacy", privacy[locale].title, privacy[locale].description);
}

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  return <LegalPage locale={locale} doc={privacy[locale]} homeLabel={getDictionary(locale).nav.home} />;
}
