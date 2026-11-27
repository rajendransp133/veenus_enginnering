"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dict, Locale } from "@/i18n";
import { href } from "@/lib/paths";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Header({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const other: Locale = lang === "en" ? "ta" : "en";
  const switchHref = pathname.replace(/^\/(en|ta)(?=\/|$)/, `/${other}`);


  const links = [
    { path: "", label: t.home },
    { path: "/about", label: t.about },
    { path: "/products", label: t.products },
    { path: "/contact", label: t.contact },
  ];
  const isActive = (p: string) => {
    const full = href(lang, p);
    return p === "" ? pathname === full : pathname.startsWith(full);
  };

  return (
    <header className="relative z-40 bg-bg">
      <div className="wrap flex h-[72px] items-center justify-between gap-3 sm:gap-6">
        <Link href={href(lang)} className="min-w-0 text-[1rem] sm:text-[1.15rem] text-ink" aria-label={`${site.name}, home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(lang, l.path)}
              aria-current={isActive(l.path) ? "page" : undefined}
              className={`nav-link ${isActive(l.path) ? "is-active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link href={switchHref} hrefLang={other} lang={other} aria-label={t.switchLabel} className="nav-link px-2">
            {t.switchTo}
          </Link>
          <Link href={href(lang, "/contact")} className="btn hidden sm:inline-flex lg:hidden xl:inline-flex">
            {t.quote}
          </Link>
          <button
            type="button"
            className="btn btn-quiet lg:hidden !min-h-11 !px-4 sm:!px-5"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`mobile-nav lg:hidden ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <ul className="wrap flex flex-col gap-1 pb-8 pt-2">
          {links.map((l) => (
            <li key={l.path}>
              <Link href={href(lang, l.path)} className="display block py-2 text-[2.4rem]" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link href={href(lang, "/contact")} className="btn w-full" onClick={() => setOpen(false)}>
              {t.quote}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
