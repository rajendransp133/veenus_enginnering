import { site, whatsappLink } from "@/config/site";
import type { Locale } from "@/i18n";

// Call and WhatsApp, always one thumb away on a phone.
export function FloatingContact({ lang }: { lang: Locale }) {
  const msg =
    lang === "ta"
      ? "வணக்கம் வீனஸ் இன்ஜினியரிங் ஒர்க்ஸ், எனக்கு விலைப்பட்டியல் வேண்டும்."
      : "Hello Veenus Engineering Works, I would like a quote.";
  return (
    <div className="floating">
      <a href={`tel:${site.phoneE164}`} className="floating-btn" aria-label={lang === "ta" ? "அழைக்க" : "Call us"}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>
      </a>
      <a href={whatsappLink(msg)} target="_blank" rel="noopener" className="floating-btn floating-wa" aria-label={lang === "ta" ? "வாட்ஸ்அப் (புதிய தாவலில் திறக்கும்)" : "WhatsApp (opens in a new tab)"}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15L2 22l5.13-1.32A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.13 14.85l-.36-.22-2.62.68.7-2.53-.24-.39A8 8 0 0 1 12 4z"/><path fill="currentColor" d="M9.1 7.6c.25 0 .45.1.6.45l.75 1.8c.08.2.05.4-.08.57l-.6.75c.7 1.3 1.7 2.3 3 3l.76-.6c.17-.13.38-.15.57-.07l1.8.75c.35.15.45.35.45.6 0 1.3-1.1 2.15-2.2 2.15A7.2 7.2 0 0 1 7 9.8c0-1.1.85-2.2 2.1-2.2z"/></svg>
      </a>
    </div>
  );
}
