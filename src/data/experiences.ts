export interface KashmirExperience {
  slug: string;
  title: string;
  location: string;
  image: string;
  alt: string;
  description: string;
  href: string;
}

export const KASHMIR_EXPERIENCES: KashmirExperience[] = [
  {
    slug: "sunrise-shikara-dal-lake",
    title: "Sunrise Shikara & Floating Gardens",
    location: "Dal Lake & Nigeen Lake",
    image: "/images/experiences/kashmir-shikara.webp",
    alt: "Shikara boats gliding across Dal Lake waters in Srinagar",
    description:
      "Glide across glassy morning waters before midday boat traffic builds—visiting Char Chinar island, lotus canals, and Srinagar's historic floating vegetable market.",
    href: "/destinations/dal-lake",
  },
  {
    slug: "heritage-cedarwood-houseboats",
    title: "Heritage Cedarwood Houseboat Stays",
    location: "Nigeen & Dal Lakes",
    image: "/images/experiences/kashmir-houseboats.webp",
    alt: "Traditional carved cedarwood houseboats moored on Dal Lake",
    description:
      "Unwind on carved walnut verandahs over calm lake channels with warm Kashmiri hospitality, home-style cuisine, and winter heating where required.",
    href: "/destinations/nigeen-lake",
  },
  {
    slug: "gulmarg-gondola-snow",
    title: "Gulmarg Gondola & Alpine Snow Plateaus",
    location: "Gulmarg & Tangmarg",
    image: "/images/hero/kashmir-snowfall.webp",
    alt: "Gulmarg Gondola above snow-covered pine mountains",
    description:
      "Ascend through conifer forests to Kongdoori (~3,050 m) and Apharwat (~3,980 m, weather permitting) with transparent official JKCCC booking guidance.",
    href: "/destinations/gulmarg",
  },
  {
    slug: "mughal-gardens-heritage",
    title: "Mughal Gardens & Mountain Springs",
    location: "Nishat, Shalimar & Chashme Shahi",
    image: "/images/experiences/kashmir-mughal-springs.webp",
    alt: "Terraced lawns and spring channels at Chashme Shahi Mughal Garden",
    description:
      "Trace 17th-century Persian-style Chinar terraces, natural mountain springs, and historic wooden craft neighbourhoods across Srinagar.",
    href: "/destinations/mughal-gardens",
  },
  {
    slug: "lidder-aru-betaab-meadows",
    title: "Lidder River & Aru–Betaab Meadow Days",
    location: "Pahalgam, South Kashmir",
    image: "/images/destinations/aru-valley.webp",
    alt: "Pine-framed alpine village and pastures in Aru Valley near Pahalgam",
    description:
      "Unhurried riverside mornings and pine-framed meadow picnics coordinated seamlessly with Pahalgam Union cabs.",
    href: "/destinations/aru-valley",
  },
  {
    slug: "kashmir-autumn-countryside",
    title: "Autumn Chinar Avenues & Frontier Valleys",
    location: "Nigeen, Gurez & Verinag Countryside",
    image: "/images/hero/kashmir-autumn.webp",
    alt: "Golden Chinar foliage reflected along quiet Srinagar lakefront",
    description:
      "Experience fiery Chinar leaves in October, terraced countryside in Verinag, or cross Razdan Pass (May–Oct) to Habba Khatoon peak in Gurez.",
    href: "/destinations/gurez-valley",
  },
];
