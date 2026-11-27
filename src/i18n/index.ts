import { en, type Dict } from "./en";
import { ta } from "./ta";

export const locales = ["en", "ta"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dict> = { en, ta };

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);
export const getDictionary = (l: Locale) => dictionaries[l];
export type { Dict };
