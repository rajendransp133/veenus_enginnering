import type { Metadata, Viewport } from "next";
import { Jost, Noto_Sans_Tamil } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import "../sections.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { FloatingContact } from "@/components/FloatingContact";
import { getDictionary, hasLocale, locales } from "@/i18n";
import { site } from "@/config/site";
import { organizationJsonLd, websiteJsonLd, JsonLd } from "@/lib/seo";

const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-jost", display: "swap" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "700"], variable: "--font-tamil", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#b11e26" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · ${site.name}` },
    description: t.meta.description,
    applicationName: site.name,
    category: "construction",
    formatDetection: { telephone: true },
    // Optional: Search Console / Bing "HTML tag" verification codes, set in Vercel env vars
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
    },
    twitter: { card: "summary_large_image" },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "ta" ? "ta_IN" : "en_IN",
      alternateLocale: lang === "ta" ? "en_IN" : "ta_IN",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t.hero.captions[0] }],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    // suppressHydrationWarning: the inline script below adds a "js" class before hydration.
    <html lang={lang} className={`${jost.variable} ${tamil.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Enables entrance animations only when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={organizationJsonLd(lang)} />
        <JsonLd data={websiteJsonLd(lang)} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header lang={lang} t={t.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t.footer} nav={t.nav} />
        <FloatingContact lang={lang} />
        <Reveal />
      </body>
    </html>
  );
}
