import type { Locale } from "@/i18n";

// Screen-reader-only note for links that open in a new tab (WhatsApp, Google Maps).
export function NewTabHint({ lang }: { lang: Locale }) {
  return <span className="sr-only">{lang === "ta" ? " (புதிய தாவலில் திறக்கும்)" : " (opens in a new tab)"}</span>;
}
