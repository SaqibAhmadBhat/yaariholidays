export interface ItineraryRuleMetadata {
  monthToSeason: Record<string, "spring" | "summer" | "autumn" | "winter">;
  seasonalRestrictions: Record<
    string,
    { closedSeasons: ("spring" | "summer" | "autumn" | "winter")[]; note: string }
  >;
  interestHighlights: Record<string, string>;
}

export const ITINERARY_PLANNING_RULES: ItineraryRuleMetadata = {
  monthToSeason: {
    March: "spring",
    April: "spring",
    May: "spring",
    June: "summer",
    July: "summer",
    August: "summer",
    September: "autumn",
    October: "autumn",
    November: "autumn",
    December: "winter",
    January: "winter",
    February: "winter",
  },
  seasonalRestrictions: {
    "gurez-valley": {
      closedSeasons: ["winter"],
      note: "Gurez Valley via Razdan Pass (11,600 ft) is closed from mid-November through April due to heavy snow.",
    },
    "bangus-valley": {
      closedSeasons: ["winter"],
      note: "Bangus Valley is snowbound in winter and subject to live Kupwara district administration advisories.",
    },
  },
  interestHighlights: {
    "Lakes & Houseboats": "Include sunrise Dal/Nigeen shikara circuits and at least 1 heritage cedarwood houseboat night.",
    "Mughal Gardens & Heritage": "Group Nishat, Shalimar, Chashme Shahi & Pari Mahal in one Boulevard loop.",
    "Snow & Gondola": "Book Gulmarg Gondola slots early via jammukashmircablecar.com (closed 2nd & 4th Mondays).",
    "Family Meadows": "Prefer Betaab Valley, Doodhpathri & Mughal Gardens for gentle walking grades.",
    "Honeymoon Serenity": "Choose quieter Nigeen Lake moorings and two nights beside the Lidder River in Pahalgam.",
    "Offbeat Valleys": "Explore Doodhpathri, Yusmarg, Aharbal, or summer Gurez/Bangus routes.",
    "Wildlife & Birding": "Include early-morning Lower Dachigam excursion (closed Tuesdays; advance permit required).",
    "Landscape Photography": "Target sunrise Dal Lake mist, autumn Chinar groves, and Habba Khatoon golden hour.",
  },
};
