// ─────────────────────────────────────────────────────────────
// Product catalogue — the five products listed by Veenus Engineering
// Works. Specs below are typical values for this class of product —
// TODO: confirm every figure against the firm's own test certificates.
// ─────────────────────────────────────────────────────────────

export type L = { en: string; ta: string };

export type Drawing = "pole-psc" | "pole-rcc" | "base-plate" | "fencing-post";

export type Category = "poles" | "precast";

export type Product = {
  slug: string;
  category: Category;
  drawing: Drawing;
  name: L;
  /** One line shown in lists */
  summary: L;
  /** Paragraph on the detail page */
  body: L;
  /** Short facts shown as chips */
  keyFacts: string[];
  specs: { label: L; value: L | string }[];
  uses: { en: string[]; ta: string[] };
  standard?: string;
  /** Only for poles: used by the pole sizer */
  pole?: { lengthM: number; loadKg: number; embedM: number; type: "PSC" | "RCC" };
};

const lbl = (en: string, ta: string): L => ({ en, ta });

const L_LENGTH = lbl("Overall length", "மொத்த நீளம்");
const L_LOAD = lbl("Working load", "பணிச் சுமை");
const L_FOS = lbl("Factor of safety", "பாதுகாப்புக் காரணி");
const L_EMBED = lbl("Depth in ground", "தரையில் புதைக்கும் ஆழம்");
const L_SECTION = lbl("Section", "குறுக்குவெட்டு");
const L_GRADE = lbl("Concrete grade", "கான்கிரீட் தரம்");
const L_STEEL = lbl("Reinforcement", "கம்பி வலுவூட்டல்");
const L_CURING = lbl("Curing", "பதப்படுத்தல்");
const L_SIZE = lbl("Size", "அளவு");
const L_STANDARD = lbl("Standard", "தரநிலை");

const poleUsesPSC = {
  en: [
    "11 kV and LT overhead distribution lines",
    "Rural electrification and new service lines",
    "Street lighting along roads and town streets",
    "Agricultural pump-set feeders",
  ],
  ta: [
    "11 கி.வோ. மற்றும் தாழ்வழுத்த மேல்நிலை மின் விநியோகக் கம்பிகள்",
    "கிராம மின்மயமாக்கல் மற்றும் புதிய இணைப்புகள்",
    "சாலை மற்றும் தெரு விளக்குகள்",
    "விவசாய மின் மோட்டார் இணைப்புகள்",
  ],
};

export const products: Product[] = [
  {
    slug: "psc-pole-9m",
    category: "poles",
    drawing: "pole-psc",
    name: lbl("9 m PSC pole", "9 மீ பிஎஸ்சி மின்கம்பம்"),
    summary: lbl(
      "Our heaviest pole: 300 kg working load for 11 kV lines.",
      "எங்கள் அதிக வலிமையான கம்பம்: 11 கி.வோ. கம்பிகளுக்கு 300 கிலோ பணிச் சுமை.",
    ),
    body: lbl(
      "A prestressed concrete pole cast on long-line beds with high-tensile steel wires stretched before the concrete is poured. The prestress keeps the concrete in compression, so the pole bends under load and springs back without cracking. This is the pole TNEB specifies for most 11 kV and LT lines.",
      "கான்கிரீட் ஊற்றுவதற்கு முன் இழுத்து வைக்கப்பட்ட உயர் இழுவிசை எஃகு கம்பிகளுடன் வார்க்கப்படும் முன்னழுத்தக் கான்கிரீட் கம்பம். முன்னழுத்தம் கான்கிரீட்டை அழுத்தத்தில் வைத்திருப்பதால், சுமையின் கீழ் வளைந்து விரிசல் இல்லாமல் மீண்டும் நேராகிறது. பெரும்பாலான 11 கி.வோ. மற்றும் தாழ்வழுத்தக் கம்பிகளுக்கு மின்வாரியம் குறிப்பிடும் கம்பம் இதுவே.",
    ),
    keyFacts: ["9 m", "300 kg", "M42"],
    specs: [
      { label: L_LENGTH, value: "9.0 m" },
      { label: L_LOAD, value: "300 kg" },
      { label: L_FOS, value: "2.0" },
      { label: L_EMBED, value: "1.5 m" },
      { label: L_SECTION, value: lbl("Tapered rectangular", "குறுகும் செவ்வக வடிவம்") },
      { label: L_GRADE, value: "M42" },
      { label: L_STEEL, value: lbl("4 mm HT wire, prestressed", "4 மி.மீ உயர் இழுவிசைக் கம்பி, முன்னழுத்தம்") },
      { label: L_CURING, value: lbl("Water cured, 28 days", "நீர்ப் பதப்படுத்தல், 28 நாட்கள்") },
      { label: L_STANDARD, value: "IS 1678 · TNEB" },
    ],
    uses: poleUsesPSC,
    standard: "IS 1678",
    pole: { lengthM: 9, loadKg: 300, embedM: 1.5, type: "PSC" },
  },
  {
    slug: "psc-pole-8m",
    category: "poles",
    drawing: "pole-psc",
    name: lbl("8 m PSC pole", "8 மீ பிஎஸ்சி மின்கம்பம்"),
    summary: lbl(
      "The everyday LT pole: 200 kg working load, light enough for quick erection.",
      "அன்றாடத் தாழ்வழுத்தக் கம்பம்: 200 கிலோ பணிச் சுமை, எளிதாக நிறுவலாம்.",
    ),
    body: lbl(
      "The most ordered pole in village and town distribution. Lighter than the 9 m pole, so a small crew can erect it, while the prestressed wires give it the same crack-free behaviour under wind and conductor load.",
      "கிராம மற்றும் நகர மின் விநியோகத்தில் அதிகம் வாங்கப்படும் கம்பம். 9 மீ கம்பத்தை விட இலகுவானதால் சிறிய குழுவே நிறுவலாம்; முன்னழுத்தக் கம்பிகள் காற்று மற்றும் கம்பிச் சுமையின் கீழ் விரிசல் வராமல் காக்கின்றன.",
    ),
    keyFacts: ["8 m", "200 kg", "M42"],
    specs: [
      { label: L_LENGTH, value: "8.0 m" },
      { label: L_LOAD, value: "200 kg" },
      { label: L_FOS, value: "2.5" },
      { label: L_EMBED, value: "1.5 m" },
      { label: L_SECTION, value: lbl("Tapered rectangular", "குறுகும் செவ்வக வடிவம்") },
      { label: L_GRADE, value: "M42" },
      { label: L_STEEL, value: lbl("4 mm HT wire, prestressed", "4 மி.மீ உயர் இழுவிசைக் கம்பி, முன்னழுத்தம்") },
      { label: L_CURING, value: lbl("Water cured, 28 days", "நீர்ப் பதப்படுத்தல், 28 நாட்கள்") },
      { label: L_STANDARD, value: "IS 1678 · TNEB" },
    ],
    uses: poleUsesPSC,
    standard: "IS 1678",
    pole: { lengthM: 8, loadKg: 200, embedM: 1.5, type: "PSC" },
  },
  {
    slug: "rcc-pole-9m",
    category: "poles",
    drawing: "pole-rcc",
    name: lbl("9 m RCC pole", "9 மீ ஆர்சிசி மின்கம்பம்"),
    summary: lbl(
      "Reinforced concrete pole, 150 kg working load, for LT and lighting lines.",
      "வலுவூட்டப்பட்ட கான்கிரீட் கம்பம், 150 கிலோ பணிச் சுமை.",
    ),
    body: lbl(
      "Cast with deformed steel bars instead of prestressed wire. A dependable, economical pole for LT lines, street lighting and private campus distribution.",
      "முன்னழுத்தக் கம்பிக்குப் பதிலாக முறுக்குக் கம்பிகளுடன் வார்க்கப்படுகிறது. தாழ்வழுத்தக் கம்பிகள், தெரு விளக்குகள், தனியார் வளாக விநியோகத்துக்கு நம்பகமான, சிக்கனமான கம்பம்.",
    ),
    keyFacts: ["9 m", "150 kg", "M25"],
    specs: [
      { label: L_LENGTH, value: "9.0 m" },
      { label: L_LOAD, value: "150 kg" },
      { label: L_FOS, value: "2.0" },
      { label: L_EMBED, value: "1.5 m" },
      { label: L_SECTION, value: lbl("Tapered rectangular", "குறுகும் செவ்வக வடிவம்") },
      { label: L_GRADE, value: "M25" },
      { label: L_STEEL, value: lbl("HYSD Fe500 bars with stirrups", "Fe500 முறுக்குக் கம்பிகள், வளையங்களுடன்") },
      { label: L_CURING, value: lbl("Water cured, 28 days", "நீர்ப் பதப்படுத்தல், 28 நாட்கள்") },
      { label: L_STANDARD, value: "IS 785" },
    ],
    uses: {
      en: ["LT overhead lines", "Street and campus lighting", "Telecom and cable TV lines"],
      ta: ["தாழ்வழுத்த மேல்நிலைக் கம்பிகள்", "தெரு மற்றும் வளாக விளக்குகள்", "தொலைத்தொடர்பு, கேபிள் டிவி கம்பிகள்"],
    },
    standard: "IS 785",
    pole: { lengthM: 9, loadKg: 150, embedM: 1.5, type: "RCC" },
  },
  {
    slug: "rcc-base-plate",
    category: "precast",
    drawing: "base-plate",
    name: lbl("RCC base plate", "ஆர்சிசி அடித்தளத் தகடு"),
    summary: lbl(
      "450 × 450 × 75 mm footing that spreads the pole's load into soft ground.",
      "மென்மையான மண்ணில் கம்பத்தின் சுமையைப் பரப்பும் 450 × 450 × 75 மி.மீ அடித்தளம்.",
    ),
    body: lbl(
      "Set at the bottom of the pit before the pole goes in, the base plate stops the pole sinking or leaning in wet, black-cotton or sandy soil.",
      "கம்பத்தை நடுவதற்கு முன் குழியின் அடியில் வைக்கப்படும் இந்தத் தகடு, ஈரமான, கரிசல் அல்லது மணல் மண்ணில் கம்பம் இறங்குவதையும் சாய்வதையும் தடுக்கிறது.",
    ),
    keyFacts: ["450 × 450", "75 mm", "M20"],
    specs: [
      { label: L_SIZE, value: "450 × 450 × 75 mm" },
      { label: L_GRADE, value: "M20" },
      { label: L_STEEL, value: lbl("8 mm bars, both ways", "8 மி.மீ கம்பிகள், இரு திசைகளிலும்") },
    ],
    uses: {
      en: ["Under PSC and RCC poles", "Stay and strut footings"],
      ta: ["பிஎஸ்சி, ஆர்சிசி கம்பங்களின் அடியில்", "தாங்கு கம்பி அடித்தளங்கள்"],
    },
  },
  {
    slug: "fencing-post",
    category: "precast",
    drawing: "fencing-post",
    name: lbl("Concrete fencing post", "கான்கிரீட் வேலிக் கம்பம்"),
    summary: lbl(
      "Drilled for barbed wire or chain link, in 6, 7 and 8 ft lengths.",
      "முள்கம்பி அல்லது சங்கிலி வலைக்குத் துளையிடப்பட்டது; 6, 7, 8 அடி நீளங்களில்.",
    ),
    body: lbl(
      "For farms, plots, factories and highway boundaries. Posts come drilled at even spacing for barbed wire, with an angled top on request for an outward overhang.",
      "பண்ணைகள், மனைகள், தொழிற்சாலைகள், நெடுஞ்சாலை எல்லைகளுக்கு. முள்கம்பிக்கு சம இடைவெளியில் துளையிடப்பட்டவை; வேண்டுமெனில் சாய்ந்த முனையுடன்.",
    ),
    keyFacts: ["6–8 ft", "100 × 100", "M20"],
    specs: [
      { label: L_LENGTH, value: lbl("6 ft, 7 ft, 8 ft", "6, 7, 8 அடி") },
      { label: L_SECTION, value: "100 × 100 mm / 125 × 125 mm" },
      { label: L_GRADE, value: "M20" },
      { label: L_STEEL, value: lbl("4 × 6 mm bars", "4 × 6 மி.மீ கம்பிகள்") },
    ],
    uses: {
      en: ["Farm and plot boundaries", "Factory and solar-park fencing", "Road and rail boundaries"],
      ta: ["பண்ணை, மனை எல்லைகள்", "தொழிற்சாலை, சோலார் பூங்கா வேலிகள்", "சாலை, ரயில் எல்லைகள்"],
    },
  },
];

export const poles = products.filter((p) => p.pole).sort((a, b) => a.pole!.lengthM - b.pole!.lengthM);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const tx = (v: L | string, lang: "en" | "ta") => (typeof v === "string" ? v : v[lang]);
