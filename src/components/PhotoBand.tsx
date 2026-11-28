import Image from "next/image";
import type { Locale } from "@/i18n";

// A row of yard photographs, each inside the tapered pole shape.
// Files are pre-cropped to the band's 3:4 frame.
const PHOTOS = {
  cages: { src: "/images/band-cages.webp", en: "Steel reinforcement cages laid out beside the casting beds", ta: "வார்ப்புப் படுகைகளின் அருகே வைக்கப்பட்ட எஃகு வலுவூட்டல் கூடுகள்" },
  beds: { src: "/images/band-beds.webp", en: "Pole moulds on the casting beds under the gantry crane", ta: "கேன்ட்ரி கிரேனின் கீழ் வார்ப்புப் படுகைகளில் கம்ப அச்சுகள்" },
  stacks: { src: "/images/band-stacks.webp", en: "Finished poles stacked near the gantry crane", ta: "கேன்ட்ரி கிரேன் அருகே அடுக்கப்பட்ட முடிந்த கம்பங்கள்" },
  plates: { src: "/images/band-plates.webp", en: "Concrete base plates laid out in front of stacked poles", ta: "அடுக்கப்பட்ட கம்பங்களின் முன் வைக்கப்பட்ட கான்கிரீட் அடித்தளத் தகடுகள்" },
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
