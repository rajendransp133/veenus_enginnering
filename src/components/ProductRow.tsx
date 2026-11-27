import Link from "next/link";
import type { Locale } from "@/i18n";
import type { Product } from "@/data/products";
import { href } from "@/lib/paths";
import { ProductDrawing } from "./ProductDrawing";

// One product as a linked row: drawing, name, summary, key facts.
export function ProductRow({ lang, product: p }: { lang: Locale; product: Product }) {
  return (
    <li>
      <Link href={href(lang, `/products/${p.slug}`)} className="prod-row">
        <div className="prod-thumb">
          <ProductDrawing kind={p.drawing} />
        </div>
        <div>
          <h3 className="prod-name">{p.name[lang]}</h3>
          <p className="mt-1">{p.summary[lang]}</p>
        </div>
        <div className="prod-facts">
          {p.keyFacts.map((f) => <span key={f} className="chip">{f}</span>)}
        </div>
      </Link>
    </li>
  );
}
