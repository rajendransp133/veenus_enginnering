// ─────────────────────────────────────────────────────────────
// Company details, taken from the Veenus Engineering Works letterhead
// and the "Website Details" sheet supplied by the firm (data/).
// ─────────────────────────────────────────────────────────────

export type AddressKey = "site" | "head" | "branch";

export const site = {
  name: "Veenus Engineering Works",
  shortName: "Veenus",
  // Live domain (used for SEO, sitemap and social previews). No trailing slash.
  url: "https://veenusengineering.co.in",

  // Primary number (from the sheet) — used for call buttons and WhatsApp
  phoneDisplay: "+91 96293 12994",
  phoneE164: "+919629312994",
  whatsapp: "919629312994",

  // Every number on the letterhead
  phones: [
    { display: "+91 96293 12994", e164: "+919629312994", kind: "mobile" },
    { display: "+91 99526 96403", e164: "+919952696403", kind: "mobile" },
    { display: "04322 222838", e164: "+914322222838", kind: "landline" },
  ],

  email: "veenusengg2017@gmail.com",

  addresses: [
    {
      key: "site" as AddressKey,
      label: { en: "Casting yard", ta: "வார்ப்பு முற்றம்" },
      lines: {
        en: [
          "480A, Chettipatti Panchayat",
          "Kayampatti Village",
          "Pudukkottai, Tamil Nadu 622504",
        ],
        ta: [
          "480A, செட்டிப்பட்டி ஊராட்சி",
          "காயம்பட்டி கிராமம்",
          "புதுக்கோட்டை, தமிழ்நாடு 622504",
        ],
      },
    },
    {
      key: "head" as AddressKey,
      label: { en: "Head office", ta: "தலைமை அலுவலகம்" },
      lines: {
        en: [
          "T.S. No. 5443/1, Opp. to KVB",
          "Marthandapuram 1st Street",
          "Pudukkottai, Tamil Nadu 622001",
        ],
        ta: [
          "டி.எஸ். எண் 5443/1, கே.வி.பி. எதிரில்",
          "மார்த்தாண்டபுரம் 1வது தெரு",
          "புதுக்கோட்டை, தமிழ்நாடு 622001",
        ],
      },
    },
    {
      key: "branch" as AddressKey,
      label: { en: "Branch office", ta: "கிளை அலுவலகம்" },
      lines: {
        en: [
          "No. 1, Ground Floor, L.R Complex, 4th Cross",
          "Renga Nagar, Sundar Nagar",
          "Trichy, Tamil Nadu 620021",
        ],
        ta: [
          "எண் 1, தரைத்தளம், எல்.ஆர் காம்ப்ளக்ஸ், 4வது குறுக்குத் தெரு",
          "ரெங்கா நகர், சுந்தர் நகர்",
          "திருச்சி, தமிழ்நாடு 620021",
        ],
      },
    },
  ],

  // The casting yard, used for the embedded map on the contact page
  mapQuery: "Kayampatti, Pudukkottai, Tamil Nadu 622504",
  // Google Maps pin supplied by the firm
  mapLink: "https://maps.app.goo.gl/wLcsTT2CuW3tfQjk7",

  // TODO: confirm working hours (not in the supplied details)
  hours: {
    en: "Monday to Saturday, 8 am – 6 pm",
    ta: "திங்கள் முதல் சனி வரை, காலை 8 – மாலை 6",
  },

  founded: 1992,

  // Partnership firm
  partners: {
    en: "Shanthi Subramanium  & SP. Sambantham",
    ta: "சாந்தி சுப்பிரமணியம் & எஸ்.பி. சம்பந்தம்",
  },

  gstin: "33AAPFV5494A1ZZ",
} as const;

export const address = (key: AddressKey) =>
  site.addresses.find((a) => a.key === key)!;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
