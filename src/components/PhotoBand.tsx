import Image from "next/image";
import type { Locale } from "@/i18n";

// A row of yard photographs, each inside the tapered pole shape.
// Files are our own yard photographs, pre-cropped to the band's 3:4 frame.
const PHOTOS = {
  crane: { src: "/images/band-crane-road.webp", en: "The mobile crane on the yard road", ta: "முற்றச் சாலையில் நடமாடும் கிரேன்" },
  beds: { src: "/images/band-casting-beds.webp", en: "Pole casting beds and moulds under the gantry crane", ta: "கேன்ட்ரி கிரேனின் கீழ் கம்ப வார்ப்புப் படுகைகளும் அச்சுகளும்" },
  gate: { src: "/images/band-yard-gate.webp", en: "The casting yard gate, with the gantry and mobile crane inside", ta: "உள்ளே கேன்ட்ரி மற்றும் நடமாடும் கிரேனுடன் வார்ப்பு முற்ற வாயில்" },
  plates: { src: "/images/band-plate-yard.webp", en: "Concrete base plates stacked across the yard", ta: "முற்றம் முழுவதும் அடுக்கப்பட்ட கான்கிரீட் அடித்தளத் தகடுகள்" },
  yard: { src: "/images/band-yard.webp", en: "Precast stock waiting in the yard", ta: "முற்றத்தில் காத்திருக்கும் முன்வார்ப்புப் பொருட்கள்" },
} as const;

export type PhotoKey = keyof typeof PHOTOS;

// `eager`: the band sits on the first screen (products page), so its first photo is the LCP image.
export function PhotoBand({ lang, photos, eager = false }: { lang: Locale; photos: PhotoKey[]; eager?: boolean }) {
  return (
    <div className="photo-band" data-reveal>
      {photos.map((k, i) => {
        const p = PHOTOS[k];
        return (
          <figure key={k} className="photo-band-item">
            <div className="photo-band-img mask-taper-soft">
              <Image src={p.src} alt={p[lang]} fill sizes="(min-width: 900px) 25vw, 50vw" loading={eager && i < 2 ? "eager" : "lazy"} className="object-cover" />
            </div>
          </figure>
        );
      })}
    </div>
  );
}
