"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dict, Locale } from "@/i18n";
import type { Product } from "@/data/products";
import { href } from "@/lib/paths";

// The live thing: pick a pole length and see it drawn to scale beside a
// person and a single-storey house, with its embedment and working load.

const SCALE = 34; // px per metre in the SVG
const MAX_ABOVE = 8; // tallest above-ground height shown (9 m − 1.5 m = 7.5 m)
const BELOW = 2; // metres of ground shown
const W = 520;
const GROUND_Y = (MAX_ABOVE + 0.6) * SCALE;
const H = GROUND_Y + BELOW * SCALE;

export function PoleSizer({ lang, t, poles }: { lang: Locale; t: Dict["sizer"]; poles: Product[] }) {
  const defaultIdx = Math.max(0, poles.findIndex((p) => p.slug === "psc-pole-9m"));
  const [idx, setIdx] = useState(defaultIdx);
  const p = poles[idx];
  const spec = p.pole!;
  const above = spec.lengthM - spec.embedM;

  const poleX = 300;
  const topY = GROUND_Y - above * SCALE;
  const botY = GROUND_Y + spec.embedM * SCALE;
  const tipHalf = 6;
  const butHalf = 6 + spec.lengthM * 0.9;

  return (
    <div className="sizer grid12 items-center gap-y-10">
      <div className="col-span-12 lg:col-span-5" data-reveal>
        <h2 id="sizer-h" className="display h-head">{t.heading}</h2>
        <p className="mt-8 max-w-[38ch]">{t.lead}</p>

        <fieldset className="mt-10">
          <legend className="small mb-3 font-medium">{t.choose}</legend>
          <div className="sizer-options" role="radiogroup">
            {poles.map((pole, n) => (
              <label key={pole.slug} className="sizer-option" data-on={n === idx}>
                <input
                  type="radio"
                  name="pole"
                  value={pole.slug}
                  checked={n === idx}
                  onChange={() => setIdx(n)}
                  className="sr-only"
                />
                <span className="sizer-len">
                  {pole.pole!.lengthM} m <span className="sizer-type">{pole.pole!.type}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <dl className="sizer-facts mt-10">
          <div><dt>{t.above}</dt><dd>{above.toFixed(2).replace(/\.?0+$/, "")} m</dd></div>
          <div><dt>{t.below}</dt><dd>{spec.embedM} m</dd></div>
          <div><dt>{t.load}</dt><dd>{spec.loadKg} kg</dd></div>
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href={`${href(lang, "/contact")}?product=${p.slug}#quote`} className="btn">
            {t.ask}
          </Link>
          <Link href={href(lang, `/products/${p.slug}`)} className="link font-medium">
            {t.details}
          </Link>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7" aria-live="polite">
        <svg viewBox={`0 0 ${W} ${H}`} className="sizer-svg" role="img" aria-labelledby="sizer-h sizer-cap">
          {/* ground */}
          <rect x="0" y={GROUND_Y} width={W} height={H - GROUND_Y} fill="var(--surface-2)" />
          {/* house, 3.5 m */}
          <g fill="#d8cfcd">
            <rect x="40" y={GROUND_Y - 3 * SCALE} width={150} height={3 * SCALE} />
            <polygon points={`30,${GROUND_Y - 3 * SCALE} 200,${GROUND_Y - 3 * SCALE} 175,${GROUND_Y - 3.5 * SCALE} 55,${GROUND_Y - 3.5 * SCALE}`} />
          </g>
          <rect x="95" y={GROUND_Y - 2.1 * SCALE} width={30} height={2.1 * SCALE} fill="#a99e9f" />
          {/* person, 1.7 m */}
          <g fill="var(--muted)">
            <circle cx="235" cy={GROUND_Y - 1.55 * SCALE} r={0.15 * SCALE} />
            <polygon points={`226,${GROUND_Y - 1.38 * SCALE} 244,${GROUND_Y - 1.38 * SCALE} 248,${GROUND_Y} 222,${GROUND_Y}`} />
          </g>
          {/* pole */}
          <g className="sizer-pole" key={p.slug}>
            <polygon
              points={`${poleX - tipHalf},${topY} ${poleX + tipHalf},${topY} ${poleX + butHalf},${botY} ${poleX - butHalf},${botY}`}
              fill="var(--ink)"
            />
            <rect x={poleX - 40} y={topY + 14} width="80" height="5" fill="var(--accent)" />
          </g>
          {/* ground over the buried part */}
          <rect x="0" y={GROUND_Y} width={W} height={H - GROUND_Y} fill="var(--surface-2)" opacity="0.72" />
          {/* dimension */}
          <g fill="var(--ink)" fontSize="15" fontWeight="500" fontFamily="inherit">
            <rect x={poleX + 56} y={topY} width="3" height={GROUND_Y - topY} />
            <rect x={poleX + 56} y={GROUND_Y} width="3" height={botY - GROUND_Y} fill="var(--muted)" />
            <text x={poleX + 68} y={(topY + GROUND_Y) / 2}>{above.toFixed(2).replace(/\.?0+$/, "")} m</text>
            <text x={poleX + 68} y={(GROUND_Y + botY) / 2 + 5}>{spec.embedM} m</text>
          </g>
          <g fontSize="13" fill="var(--muted)" fontFamily="inherit">
            <text x="40" y={GROUND_Y - 3.5 * SCALE - 10}>{t.house}</text>
            <text x="12" y={GROUND_Y + 22}>{t.ground}</text>
          </g>
        </svg>
        <p id="sizer-cap" className="sr-only">
          {p.name[lang]}: {above} m {t.above}, {spec.embedM} m {t.below}, {spec.loadKg} kg {t.load}. {t.person}.
        </p>
      </div>
    </div>
  );
}
