import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export type Localized<T> = Record<Locale, T>;
export type LocaleParams = { params: Promise<{ locale: string }> };

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title: full,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}${path}`])),
    },
    openGraph: { title: full, description, siteName: site.name, locale: localeMeta[locale].htmlLang, type: "website" },
  };
}
