import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/i18n";
import { href } from "@/lib/paths";
import { alternates, breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { site } from "@/config/site";
import { PhotoBand } from "@/components/PhotoBand";
import { Services } from "@/components/Services";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.meta.about, description: t.aboutPage.lead, alternates: alternates(lang, "/about") };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.aboutPage;
  // Empty values are filled from the site config: year started, then partners
  const fill = [String(site.founded), site.partners[lang]];
  let n = 0;
  const facts = a.facts.map((f) => (f.v ? f : { ...f, v: fill[n++] ?? "" }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: `/${lang}` },
          { name: a.title, path: `/${lang}/about` },
        ])}
      />
      <section className="wrap page-head grid12 gap-y-10 items-end">
        <div className="col-span-12 md:col-span-7" data-reveal>
          <h1 className="display page-title">{a.title}</h1>
          <p className="page-lead">{a.lead}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={href(lang, "/contact")} className="btn">{t.nav.quote}</Link>
            <a href={`tel:${site.phoneE164}`} className="link font-medium">{t.hero.call} {site.phoneDisplay}</a>
          </div>
        </div>
        <div className="col-span-12 md:col-span-5 relative aspect-[4/5] mask-taper-soft">
          <Image src="/images/yard-worker.webp" alt={t.hero.captions[0]} fill priority sizes="(min-width: 900px) 40vw, 100vw" className="object-cover object-[42%_50%] drift" />
        </div>
      </section>

      <section className="wrap section grid12 gap-y-10" aria-labelledby="story-h">
        <h2 id="story-h" className="display h-head col-span-12 lg:col-span-4">{a.storyTitle}</h2>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 grid gap-6 lead" data-reveal>
          {a.story.map((s) => <p key={s.slice(0, 20)}>{s}</p>)}
        </div>
      </section>

      <div className="wrap">
        <PhotoBand lang={lang} photos={["yard", "crane", "gate", "plates"]} />
      </div>

      <Services t={t.services} />

      <section className="wrap section" aria-labelledby="mvv-h">
        <h2 id="mvv-h" className="display h-head mb-10">{a.mvvTitle}</h2>
        <div className="pillars" data-reveal>
          {[a.mission, a.vision, a.values].map((m, i) => (
            <article key={m.title} className="pillar">
              <span className="pillar-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div className="pillar-body">
                <h3 className="pillar-title">{m.title}</h3>
                <p className="pillar-text">{m.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section grid12 gap-y-10" aria-labelledby="facts-h">
        <h2 id="facts-h" className="display h-head col-span-12 lg:col-span-4">{a.factsTitle}</h2>
        <dl className="facts-list col-span-12 lg:col-span-8" data-reveal>
          {facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section grid12 gap-y-10 items-center" aria-labelledby="place-h">
        <div className="col-span-12 md:col-span-6 relative aspect-[3/2] mask-taper-soft">
          <Image
            src="/images/yard-entrance.webp"
            alt={lang === "ta" ? "காயம்பட்டியில் உள்ள எங்கள் வார்ப்பு முற்றத்தின் நுழைவாயில்" : "The entrance to our casting yard at Kayampatti"}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="col-span-12 md:col-span-5 md:col-start-8" data-reveal>
          <h2 id="place-h" className="display h-head">{a.placeTitle}</h2>
          <p className="lead mt-8">{a.placeText}</p>
          <Link href={href(lang, "/contact")} className="btn mt-10">{t.nav.quote}</Link>
        </div>
      </section>
    </>
  );
}
