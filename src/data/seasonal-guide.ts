import type { SeasonKey } from "@/types";

export interface SeasonalGuideEntry {
  key: SeasonKey;
  name: string;
  kashmiriName: string;
  months: string;
  image: string;
  imageAlt: string;
  headline: string;
  summary: string;
  highlights: string[];
  advisory: string;
  bestRoutes: { label: string; href: string }[];
}

export const SEASONAL_GUIDE_DATA: SeasonalGuideEntry[] = [
  {
    key: "spring",
    name: "Spring",
    kashmiriName: "Sont",
    months: "March – May",
    image: "/images/hero/kashmir-spring.webp",
    imageAlt: "Spring tulips blooming beneath the Zabarwan mountains in Srinagar",
    headline: "Blossoms on the valley floor, lingering snow on higher ridges.",
    summary:
      "Almond orchards bloom across Badamwari in March, followed by terraced tulips in Srinagar (typically late March–April) and lush green awakening in Pahalgam and Gulmarg.",
    highlights: [
      "Indira Gandhi Memorial Tulip Garden & Nishat/Shalimar flower beds",
      "Snow often persists on Gulmarg Phase 2 (Apharwat) through May",
      "Mild daytime weather (12°C–24°C) suited for family sightseeing",
    ],
    advisory:
      "Tulip bloom dates shift yearly by 1–2 weeks depending on winter temperatures; Gurez via Razdan Pass usually clears only in May.",
    bestRoutes: [
      { label: "Srinagar & Mughal Gardens", href: "/destinations/mughal-gardens" },
      { label: "Pahalgam Valley", href: "/destinations/pahalgam" },
    ],
  },
  {
    key: "summer",
    name: "Summer",
    kashmiriName: "Grishm",
    months: "June – August",
    image: "/images/destinations/doodhpathri.webp",
    imageAlt: "Lush emerald green pastures of Doodhpathri in summer",
    headline: "Every meadow, waterfall, and frontier pass opens wide.",
    summary:
      "While mainland India faces summer heat, Kashmir's upper valleys—Doodhpathri, Yusmarg, Sonamarg, Aru, Gurez, and Bangus—remain pleasantly cool with roaring glacial streams.",
    highlights: [
      "Full seasonal access to Gurez Valley (Razdan Pass) and Thajiwas Glacier",
      "Peak water volume at Aharbal Waterfall and Lidder streams",
      "Pink lotus blooms across Dal Lake interior canals in July–August",
    ],
    advisory:
      "Summer Amarnath Yatra dates (usually June–August) introduce traffic timing windows along the Pahalgam highway.",
    bestRoutes: [
      { label: "Gurez Valley", href: "/destinations/gurez-valley" },
      { label: "Doodhpathri", href: "/destinations/doodhpathri" },
    ],
  },
  {
    key: "autumn",
    name: "Autumn",
    kashmiriName: "Harud",
    months: "September – November",
    image: "/images/hero/kashmir-autumn.webp",
    imageAlt: "Golden autumn Chinar trees reflected along Nigeen Lake in Srinagar",
    headline: "Golden Chinar avenues, crimson leaves, and Pampore saffron.",
    summary:
      "Photographers and quiet travellers treasure Kashmir's autumn—crisp cerulean skies, reflections across calm lakes, and purple saffron fields blooming in Pampore between late October and November.",
    highlights: [
      "Flame-gold Chinar carpets across Nishat, Shalimar, Naseem Bagh & Verinag",
      "Lower Dachigam National Park wildlife excursions (closed Tuesdays)",
      "Unhurried resorts and clear mountain visibility before winter frost",
    ],
    advisory:
      "Razdan Pass (Gurez) and high mountain passes begin closing by late October/November once early snow arrives.",
    bestRoutes: [
      { label: "Mughal Gardens", href: "/destinations/mughal-gardens" },
      { label: "Dachigam National Park", href: "/destinations/dachigam" },
    ],
  },
  {
    key: "winter",
    name: "Winter",
    kashmiriName: "Wandeh",
    months: "December – February",
    image: "/images/hero/kashmir-snowfall.webp",
    imageAlt: "Gulmarg Gondola gliding over deep winter snow slopes in Kashmir",
    headline: "Quiet frozen cascades, cozy heated stays, and snowy Gulmarg.",
    summary:
      "Srinagar grows serene and misty while Gulmarg turns into a premier snow plateau. Proper winter trips rely on centrally heated rooms and experienced local logistics.",
    highlights: [
      "Gulmarg Gondola & winter alpine snow slopes",
      "Frozen waterfall formations at Drung near Tangmarg",
      "Quiet heritage houseboats equipped with winter heating",
    ],
    advisory:
      "Snowfall on exact travel dates is never guaranteed. 4x4 snow-chained taxis are mandatory from Tangmarg to Gulmarg during snowfall; Gurez and Bangus remain closed.",
    bestRoutes: [
      { label: "Gulmarg", href: "/destinations/gulmarg" },
      { label: "Tangmarg & Drung", href: "/destinations/tangmarg" },
    ],
  },
];
