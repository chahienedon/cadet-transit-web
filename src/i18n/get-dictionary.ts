import "server-only";
import type { Locale } from "./config";
import ar from "./dictionaries/ar";
import en from "./dictionaries/en";
import fr from "./dictionaries/fr";

const dictionaries = { ar, fr, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
