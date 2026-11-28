import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/i18n";
import { alternates, breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { site, whatsappLink } from "@/config/site";
import { products } from "@/data/products";
import { ContactForm } from "./ContactForm";
import { QuoteForm } from "@/components/QuoteForm";
import { PhotoBand } from "@/components/PhotoBand";
import { NewTabHint } from "@/components/NewTabHint";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.meta.contact, description: t.contactPage.lead, alternates: alternates(lang, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.contactPage;
  const options = products.map((p) => ({ slug: p.slug, name: p.name[lang] }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: `/${lang}` },
          { name: c.title, path: `/${lang}/contact` },
        ])}
      />
      <section className="wrap page-head" data-reveal>
        <h1 className="display page-title">{c.title}</h1>
        <p className="page-lead">{c.lead}</p>
      </section>

      <section className="wrap pb-20" aria-label={t.quote.heading}>
        {/* The form reads ?product= on the client, so it sits in a Suspense boundary */}
        <Suspense fallback={<QuoteForm lang={lang} t={t.quote} options={options} />}>
          <ContactForm lang={lang} t={t.quote} options={options} />
        </Suspense>
      </section>

      <div className="wrap pb-8">
        <PhotoBand lang={lang} photos={["yard", "beds", "stacks", "plates"]} />
      </div>

      <section className="wrap section grid12 gap-y-10" aria-labelledby="reach-h">
        <div className="col-span-12 md:col-span-5" data-reveal>
          <h2 id="reach-h" className="display h-head">{t.footer.reach}</h2>
          <dl className="contact-dl mt-10 grid gap-8">
            <div>
              <dt className="small font-medium">{c.phone}</dt>
              {/* One <dd>: .contact-dl reverses its children to put the label below */}
              <dd>
                {site.phones.map((p, i) => (
                  <span key={p.e164} className={i === 0 ? "block text-[1.8rem] font-bold tracking-tight" : "block text-[1.25rem] font-medium mt-1"}>
                    <a href={`tel:${p.e164}`} className="link">{p.display}</a>
                  </span>
                ))}
                <span className="block mt-2">
                  <a href={whatsappLink(lang === "ta" ? "வணக்கம் வீனஸ் இன்ஜினியரிங் ஒர்க்ஸ்" : "Hello Veenus Engineering Works")} className="link" target="_blank" rel="noopener">
                    {t.hero.whatsapp}
                    <NewTabHint lang={lang} />
                  </a>
                </span>
              </dd>
            </div>
            <div>
              <dt className="small font-medium">{c.email}</dt>
              <dd><a href={`mailto:${site.email}`} className="link">{site.email}</a></dd>
            </div>
            {site.addresses.map((a) => (
              <div key={a.label.en}>
                <dt className="small font-medium">{a.label[lang]}</dt>
                <dd>{a.lines[lang].map((l) => <span key={l} className="block">{l}</span>)}</dd>
              </div>
            ))}
            <div>
              <dt className="small font-medium">{c.hours}</dt>
              <dd>{site.hours[lang]}</dd>
            </div>
          </dl>
        </div>
        <div className="col-span-12 md:col-span-7 flex flex-col gap-4" data-reveal>
          <div className="min-h-105 flex-1">
            <iframe
              title={c.map}
              className="map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=13&output=embed`}
            />
          </div>
          <a href={site.mapLink} className="btn self-start" target="_blank" rel="noopener">{c.openMap}<NewTabHint lang={lang} /></a>
        </div>
      </section>
    </>
  );
}
