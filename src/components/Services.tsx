import type { Dict } from "@/i18n";

// The four specialisms from the letterhead, as a numbered grid.
export function Services({ t }: { t: Dict["services"] }) {
  return (
    <section className="wrap section" aria-labelledby="services-h">
      <div className="grid12 gap-y-6">
        <h2 id="services-h" className="display h-head col-span-12 lg:col-span-5">{t.heading}</h2>
        <p className="lead col-span-12 lg:col-span-5 lg:col-start-7">{t.lead}</p>
      </div>
      <ol className="services mt-12" data-reveal>
        {t.items.map((s) => (
          <li key={s.name} className="service">
            <h3 className="service-name">{s.name}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
