import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales } from "@/i18n";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/products", "/contact", ...products.map((p) => `/products/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/products/") ? 0.7 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
    })),
  );
}
