import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/i18n";
import { alternates, breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { products, type Category } from "@/data/products";
import { ProductRow } from "@/components/ProductRow";
import { PhotoBand } from "@/components/PhotoBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.meta.products, description: t.productsPage.lead, alternates: alternates(lang, "/products") };
}

const ORDER: Category[] = ["poles", "precast"];

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.productsPage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: `/${lang}` },
          { name: p.title, path: `/${lang}/products` },
        ])}
      />
      <section className="wrap page-head grid12 items-end gap-y-8">
        <div className="col-span-12 md:col-span-7" data-reveal>
          <h1 className="display page-title">{p.title}</h1>
          <p className="page-lead">{p.lead}</p>
        </div>
        <nav className="col-span-12 md:col-span-5 filters md:justify-end" aria-label={p.title}>
          {ORDER.map((c) => (
            <a key={c} href={`#${c}`} className="filter">{p.categories[c]}</a>
          ))}
        </nav>
      </section>

      <div className="wrap pb-24">
        <PhotoBand lang={lang} photos={["stacks", "plates", "cages", "beds"]} eager />
      </div>

      {ORDER.map((c) => (
        <section key={c} id={c} className="wrap pb-20 scroll-mt-6" aria-labelledby={`${c}-h`}>
          <h2 id={`${c}-h`} className="display h-head mb-8">{p.categories[c]}</h2>
          <ul className="list-none p-0" data-reveal>
            {products
              .filter((x) => x.category === c)
              .map((x) => <ProductRow key={x.slug} lang={lang} product={x} />)}
          </ul>
        </section>
      ))}
    </>
  );
}
