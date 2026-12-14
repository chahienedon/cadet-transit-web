export const locales = ["ar", "fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const localeMeta: Record<Locale, { label: string; short: string; dir: "rtl" | "ltr"; htmlLang: string }> = {
  ar: { label: "العربية", short: "ع", dir: "rtl", htmlLang: "ar-DZ" },
  fr: { label: "Français", short: "FR", dir: "ltr", htmlLang: "fr-DZ" },
  en: { label: "English", short: "EN", dir: "ltr", htmlLang: "en" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
