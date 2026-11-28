import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale, locales } from "@/i18n";
import { href } from "@/lib/paths";
import { alternates, breadcrumbJsonLd, JsonLd, productJsonLd } from "@/lib/seo";
import { getProduct, products, tx } from "@/data/products";
import Image from "next/image";
import { ProductDrawing } from "@/components/ProductDrawing";
import { PhotoBand } from "@/components/PhotoBand";
import { ProductRow } from "@/components/ProductRow";

export function generateStaticParams() {
  return locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProduct(slug);
  if (!hasLocale(lang) || !p) return {};
  const text = `${p.summary[lang]} ${p.body[lang]}`;
  return {
    title: `${p.name[lang]} ${getDictionary(lang).meta.productSuffix}`,
    description: text.length > 160 ? `${text.slice(0, text.lastIndexOf(" ", 157))}…` : text,
    alternates: alternates(lang, `/products/${slug}`),
  };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, slug } = await params;
  const p = getProduct(slug);
  if (!hasLocale(lang) || !p) notFound();
  const t = getDictionary(lang);
  // Photo per product; no photo yet for products without a matching yard shot.
  const hero =
    p.category === "poles"
      ? { src: "/images/poles-stacked.webp", alt: { en: "Finished concrete poles stacked in the yard", ta: "முற்றத்தில் அடுக்கப்பட்ட முடிந்த கான்கிரீட் கம்பங்கள்" } }
      : p.slug === "rcc-base-plate"
        ? { src: "/images/plates-stacked.webp", alt: { en: "RCC base plates stacked in the yard, with a lorry beside them", ta: "முற்றத்தில் அடுக்கப்பட்ட ஆர்சிசி அடித்தளத் தகடுகள், அருகே ஒரு லாரி" } }
        : null;
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={productJsonLd(p, lang)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: `/${lang}` },
          { name: t.productsPage.title, path: `/${lang}/products` },
          { name: p.name[lang], path: `/${lang}/products/${p.slug}` },
        ])}
      />

      <section className="wrap page-head grid12 gap-y-12 items-start">
        <div className="col-span-12 lg:col-span-6" data-reveal>
          <h1 className="display page-title page-title-product">{p.name[lang]}</h1>
          <p className="page-lead">{p.summary[lang]}</p>
          <div className="prod-facts mt-8">
            {p.keyFacts.map((f) => <span key={f} className="chip">{f}</span>)}
          </div>
          <p className="mt-10 max-w-[56ch]">{p.body[lang]}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={`${href(lang, "/contact")}?product=${p.slug}#quote`} className="btn">
              {t.productPage.quote}
            </Link>
            <Link href={href(lang, "/products")} className="link font-medium">{t.productPage.back}</Link>
          </div>
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] mask-taper-soft">
            {hero && <Image src={hero.src} alt={hero.alt[lang]} fill priority sizes="(min-width: 900px) 40vw, 100vw" className="object-cover drift" />}
          </div>
        </div>
      </section>

      <section className="wrap section grid12 gap-y-12" aria-label={t.productPage.specs}>
        <div className="col-span-12 md:col-span-7" data-reveal>
          <h2 className="display h-head mb-8">{t.productPage.specs}</h2>
          <table className="spec-table">
            <tbody>
              {p.specs.map((s) => (
                <tr key={s.label.en}>
                  <th scope="row">{s.label[lang]}</th>
                  <td>{tx(s.value, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small mt-4">{t.productPage.note}</p>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9" data-reveal>
          <div className="detail-stage mb-12">
            <ProductDrawing kind={p.drawing} />
          </div>
          <h2 className="display h-head mb-8">{t.productPage.uses}</h2>
          <ul className="taper-bullet grid gap-3 text-[1.1rem]">
            {p.uses[lang].map((u) => <li key={u}>{u}</li>)}
          </ul>
        </div>
      </section>

      <div className="wrap pb-16">
        <PhotoBand lang={lang} photos={p.category === "poles" ? ["beds", "crane", "gate", "yard"] : ["plates", "yard", "crane", "beds"]} />
      </div>

      {related.length > 0 && (
        <section className="wrap section" aria-labelledby="rel-h">
          <h2 id="rel-h" className="display h-head mb-8">{t.productPage.related}</h2>
          <ul className="list-none p-0">
            {related.map((x) => <ProductRow key={x.slug} lang={lang} product={x} />)}
          </ul>
        </section>
      )}
    </>
  );
}
