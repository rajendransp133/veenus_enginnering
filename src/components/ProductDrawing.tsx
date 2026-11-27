import type { Drawing } from "@/data/products";

// Flat isometric drawings of each product, in concrete greys and brand red.
// They stand in for product photography until real photographs exist.

const C30 = Math.cos(Math.PI / 6);
const S30 = 0.5;

type Pt = [number, number];
const pt = (x: number, y: number, z: number, cx: number, cy: number): Pt => [
  cx + (x - y) * C30,
  cy - (x + y) * S30 - z,
];
const pts = (p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

// Concrete greys, with the brand's deep red for holes and recesses
const TOP = "#e4dcda";
const LEFT = "#8e8587";
const RIGHT = "#5d5557";
const HOLE = "#b11e26";
const ARM = "#262223";

/** Iso box with its near-bottom corner at (cx, cy) */
function Box({ w, d, h, cx, cy, top = TOP, left = LEFT, right = RIGHT }: { w: number; d: number; h: number; cx: number; cy: number; top?: string; left?: string; right?: string }) {
  const P = (x: number, y: number, z: number) => pt(x, y, z, cx, cy);
  // x runs to the right-back, y to the left-back; origin at the front corner
  return (
    <g>
      <polygon points={pts([P(0, 0, 0), P(0, d, 0), P(0, d, h), P(0, 0, h)])} fill={left} />
      <polygon points={pts([P(0, 0, 0), P(w, 0, 0), P(w, 0, h), P(0, 0, h)])} fill={right} />
      <polygon points={pts([P(0, 0, h), P(w, 0, h), P(w, d, h), P(0, d, h)])} fill={top} />
    </g>
  );
}

function Pole({ recesses }: { recesses: boolean }) {
  // Side elevation of a tapered pole, tip at the top
  return (
    <svg viewBox="0 0 120 400" aria-hidden="true">
      <polygon points="48,8 72,8 84,392 36,392" fill={RIGHT} />
      <polygon points="48,8 60,8 60,392 36,392" fill={LEFT} />
      {recesses &&
        Array.from({ length: 16 }, (_, i) => {
          const y = 60 + i * 20;
          const half = 7 + (y / 400) * 6;
          return <rect key={i} x={60 - half / 2} y={y} width={half} height={11} fill={HOLE} />;
        })}
      <rect x="20" y="40" width="80" height="6" fill={ARM} />
    </svg>
  );
}

export function ProductDrawing({ kind, className }: { kind: Drawing; className?: string }) {
  const svg = (children: React.ReactNode, vb = "0 0 240 200") => (
    <svg viewBox={vb} className={className} aria-hidden="true">
      {children}
    </svg>
  );

  switch (kind) {
    case "pole-psc":
      return <div className={className}><Pole recesses /></div>;
    case "pole-rcc":
      return <div className={className}><Pole recesses={false} /></div>;
    case "base-plate":
      return svg(
        <Box w={110} d={110} h={22} cx={120} cy={150} />,
      );
    case "fencing-post":
      return svg(
        <g>
          <Box w={16} d={16} h={170} cx={104} cy={188} />
          {Array.from({ length: 6 }, (_, i) => {
            const [x, y] = pt(8, 0, 30 + i * 24, 104, 188);
            return <ellipse key={i} cx={x} cy={y} rx={2.6} ry={3.2} fill={HOLE} />;
          })}
          <Box w={16} d={16} h={150} cx={150} cy={170} />
          {Array.from({ length: 5 }, (_, i) => {
            const [x, y] = pt(8, 0, 30 + i * 24, 150, 170);
            return <ellipse key={i} cx={x} cy={y} rx={2.6} ry={3.2} fill={HOLE} />;
          })}
        </g>,
      );
  }
}
