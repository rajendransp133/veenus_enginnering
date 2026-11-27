import { address, site, type AddressKey } from "@/config/site";
import type { Locale } from "@/i18n";
import type { Product } from "@/data/products";
import { tx } from "@/data/products";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}

/** hreflang alternates for a path without the locale prefix, e.g. "/products" */
export const alternates = (lang: Locale, path = "") => ({
  canonical: `/${lang}${path}`,
  languages: { en: `/en${path}`, ta: `/ta${path}`, "x-default": `/en${path}` },
});

const postal = (key: AddressKey, locality: string) => {
  const l = address(key).lines.en;
  return {
    "@type": "PostalAddress",
    streetAddress: l.slice(0, -1).join(", "),
    addressLocality: locality,
    addressRegion: "Tamil Nadu",
    postalCode: l[l.length - 1].match(/\d{6}/)?.[0],
    addressCountry: "IN",
  };
};

const services = [
  "PSC pole casting",
  "PSC electric poles",
  "RCC electric poles",
  "RCC base plates",
  "Fencing posts",
  "Building construction",
  "Interior design",
  "Civil works",
];

export function websiteJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/${lang}`,
    inLanguage: lang === "ta" ? "ta-IN" : "en-IN",
    publisher: { "@id": `${site.url}/#org` },
  };
}

export function organizationJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${site.url}/#org`,
    name: site.name,
    alternateName: ["Veenus Engineering", "வீனஸ் இன்ஜினியரிங் ஒர்க்ஸ்"],
    description:
      "Manufacturer of TNEB-spec PSC and RCC electric poles, RCC base plates and fencing posts in Pudukkottai, Tamil Nadu, since 1992. Also building construction, interior design and civil works.",
    url: `${site.url}/${lang}`,
    logo: `${site.url}/images/logo.webp`,
    image: `${site.url}/images/og.jpg`,
    telephone: site.phoneE164,
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      contactType: "sales",
      areaServed: "IN",
    })),
    email: site.email,
    foundingDate: String(site.founded),
    taxID: site.gstin,
    address: postal("head", "Pudukkottai"),
    hasMap: site.mapLink,
    priceRange: "₹₹",
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "City", name: "Pudukkottai" },
      { "@type": "City", name: "Tiruchirappalli" },
    ],
    knowsAbout: services,
    makesOffer: services.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    department: [
      {
        "@type": "LocalBusiness",
        name: `${site.name}, casting yard`,
        address: postal("site", "Kayampatti, Pudukkottai"),
        telephone: site.phoneE164,
        hasMap: site.mapLink,
      },
      {
        "@type": "LocalBusiness",
        name: `${site.name}, Trichy branch`,
        address: postal("branch", "Tiruchirappalli"),
        telephone: site.phoneE164,
      },
    ],
    openingHours: "Mo-Sa 08:00-18:00",
  };
}

export function productJsonLd(p: Product, lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name[lang],
    description: p.body[lang],
    category: p.category,
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@id": `${site.url}/#org` },
    url: `${site.url}/${lang}/products/${p.slug}`,
    additionalProperty: p.specs.map((s) => ({
      "@type": "PropertyValue",
      name: s.label[lang],
      value: tx(s.value, lang),
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
