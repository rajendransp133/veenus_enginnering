import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/i18n";
import { href } from "@/lib/paths";
import { alternates } from "@/lib/seo";
import { site } from "@/config/site";
import { poles, products } from "@/data/products";
import { PoleSizer } from "@/components/PoleSizer";
import { ProductRow } from "@/components/ProductRow";
import { PhotoBand } from "@/components/PhotoBand";
import { QuoteForm } from "@/components/QuoteForm";
import { Services } from "@/components/Services";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: alternates(lang) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const range = products.filter((p) => p.category !== "poles");
  const options = products.map((p) => ({ slug: p.slug, name: p.name[lang] }));

  return (
    <>
      {/* ── Hero: text beside one photograph ── */}
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-card" data-reveal>
          <h1 id="hero-h" className="display hero-title">{t.hero.title}</h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <Link href={href(lang, "/contact")} className="btn">{t.hero.cta}</Link>
            <a href={`tel:${site.phoneE164}`} className="link font-medium">{t.hero.call} {site.phoneDisplay}</a>
          </div>
        </div>
        <div className="hero-media mask-taper-soft">
          <Image src="/images/yard-overview.webp" alt={t.hero.captions[1]} fill priority sizes="(min-width: 900px) 50vw, 100vw" className="object-cover drift" />
        </div>
      </section>

      {/* ── Figures ── */}
      <section className="wrap section" aria-labelledby="stats-h">
        <h2 id="stats-h" className="display h-head">{t.stats.heading}</h2>
        <div className="stats mt-10" data-reveal>
          {t.stats.items.map((s) => (
            <div key={s.figure} className="stat">
              <p className="stat-figure display">{s.figure}</p>
              <p className="stat-cap">{s.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section className="about-panel" aria-labelledby="about-h">
        <div className="about-text-col" data-reveal>
          <h2 id="about-h" className="display about-heading">{t.about.heading}</h2>
          {t.about.blocks.map((b) => (
            <div key={b.title}>
              <h3 className="about-sub">{b.title}</h3>
              <p className="about-text">{b.text}</p>
            </div>
          ))}
          <Link href={href(lang, "/about")} className="btn btn-light self-start">{t.about.cta}</Link>
        </div>
        <div className="about-photo mask-taper-soft">
          <Image src="/images/casting-gantry.webp" alt={t.about.imageAlt} fill sizes="(min-width: 900px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* ── Services: the letterhead's four specialisms ── */}
      <Services t={t.services} />

      {/* ── Pole sizer ── */}
      <section id="sizer" className="wrap section" aria-labelledby="sizer-h">
        <PoleSizer lang={lang} t={t.sizer} poles={poles} />
      </section>

      {/* ── The precast range ── */}
      <section className="wrap section" aria-labelledby="range-h">
        <h2 id="range-h" className="display h-head mb-8">{t.showcase.heading}</h2>
        <ul className="list-none p-0" data-reveal>
          {range.map((p) => <ProductRow key={p.slug} lang={lang} product={p} />)}
        </ul>
      </section>

      {/* ── Why us ── */}
      <section className="wrap section" aria-labelledby="why-h">
        <div className="grid12 gap-y-8" data-reveal>
          <h2 id="why-h" className="display h-head col-span-12 lg:col-span-5">{t.features.hidden}</h2>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="lead">{t.features.parts.join("")}</p>
            <p className="mt-6">{t.features.support}</p>
            <Link href={href(lang, "/products")} className="btn mt-8">{t.features.cta}</Link>
          </div>
        </div>
        <div className="mt-16">
          <PhotoBand lang={lang} photos={["cages", "beds", "stacks", "plates"]} />
        </div>
      </section>

      {/* ── Process ── */}
      <section id="process" className="wrap section" aria-labelledby="process-h">
        <div className="grid12 gap-y-6">
          <h2 id="process-h" className="display h-head col-span-12 lg:col-span-5">{t.process.heading}</h2>
          <p className="lead col-span-12 lg:col-span-5 lg:col-start-7">{t.process.lead}</p>
        </div>
        <ol className="steps mt-12" data-reveal>
          {t.process.steps.map((s) => (
            <li key={s.name} className="step">
              <h3 className="step-name">{s.name}</h3>
              <p className="mt-3">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Standards ── */}
      <section className="wrap section grid12 gap-y-10" aria-labelledby="proof-h">
        <div className="col-span-12 lg:col-span-4" data-reveal>
          <h2 id="proof-h" className="display h-head">{t.proof.heading}</h2>
          <p className="mt-6 max-w-[40ch] text-muted">{t.proof.lead}</p>
        </div>
        <ol className="standards col-span-12 lg:col-span-7 lg:col-start-6" data-reveal>
          {t.proof.items.map((it, i) => (
            <li key={it.name} className="standard">
              <span className="standard-idx" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <p className="standard-code">{it.name}</p>
              <p className="standard-note">{it.note}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Quote ── */}
      <section className="wrap section" aria-label={t.quote.heading}>
        <QuoteForm lang={lang} t={t.quote} options={options} />
      </section>
    </>
  );
}
