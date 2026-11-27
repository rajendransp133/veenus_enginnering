import type { Locale } from "@/i18n";

export const href = (lang: Locale, path = "") => `/${lang}${path === "/" ? "" : path}`;
