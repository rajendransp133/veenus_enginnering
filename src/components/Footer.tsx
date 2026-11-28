import Link from "next/link";
import type { Dict, Locale } from "@/i18n";
import { site, whatsappLink } from "@/config/site";
import { href } from "@/lib/paths";
import { Logo } from "./Logo";
import { NewTabHint } from "./NewTabHint";

export function Footer({ lang, t, nav }: { lang: Locale; t: Dict["footer"]; nav: Dict["nav"] }) {
  const year = new Date().getFullYear();
  const pages = [
    { path: "", label: nav.home },
    { path: "/about", label: nav.about },
    { path: "/products", label: nav.products },
    { path: "/contact", label: nav.contact },
  ];
  const wa =
    lang === "ta"
      ? "வணக்கம் வீனஸ் இன்ஜினியரிங் ஒர்க்ஸ், எனக்கு விலைப்பட்டியல் வேண்டும்."
      : "Hello Veenus Engineering Works, I would like a quote.";
  return (
    <footer className="footer">
      <div className="wrap grid12 gap-y-12 pt-20 pb-14">
        <div className="col-span-12 md:col-span-5">
          <Link href={href(lang)} className="footer-logo" aria-label={`${site.name}, home`}>
            <Logo />
          </Link>
          <p className="footer-tagline">{t.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`tel:${site.phoneE164}`} className="footer-phone">{site.phoneDisplay}</a>
            <a href={whatsappLink(wa)} className="btn btn-light" target="_blank" rel="noopener">
              {t.whatsapp}
              <NewTabHint lang={lang} />
            </a>
          </div>
          <p className="footer-text mt-4">
            {site.phones.slice(1).map((p) => (
              <span key={p.e164}>
                <a href={`tel:${p.e164}`}>{p.display}</a>
                {" · "}
              </span>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>

        <nav className="col-span-12 md:col-span-2 md:col-start-7" aria-label={t.company}>
          <h2 className="footer-h">{t.company}</h2>
          <ul className="footer-list">
            {pages.map((p) => (
              <li key={p.path}><Link href={href(lang, p.path)}>{p.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <h2 className="footer-h">{t.reach}</h2>
          {site.addresses.map((a) => (
            <p key={a.label.en} className="footer-text mb-5">
              <span className="font-medium">{a.label[lang]}</span>
              <br />
              {a.lines[lang].join(", ")}
            </p>
          ))}
        </div>
      </div>

      <div className="footer-base">
        <div className="wrap py-6">
          <p className="small">
            © {year} {site.name} · {t.partners}: {site.partners[lang]}
            {site.gstin && <> · GSTIN {site.gstin}</>}
          </p>
        </div>
      </div>
    </footer>
  );
}
