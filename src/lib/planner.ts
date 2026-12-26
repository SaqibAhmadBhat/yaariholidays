import type { GeneratedItinerary, PlannerInput, PlannedDay, SeasonKey } from "@/types";
import { DESTINATIONS } from "@/data/destinations";

const MONTH_TO_SEASON: Record<string, SeasonKey> = {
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
};

const SEASON_RESTRICTED_DESTINATIONS: Record<string, { closedSeasons: SeasonKey[]; note: string }> = {
  "gurez-valley": {
    closedSeasons: ["winter"],
    note: "Gurez Valley via Razdan Pass (11,600 ft) is closed from mid-November through April due to heavy snow.",
  },
  "bangus-valley": {
    closedSeasons: ["winter"],
    note: "Bangus Valley is snowbound in winter and subject to live Kupwara district administration advisories.",
  },
};

interface DestinationPlanMeta {
  driveFromSrinagar: string;
  recommendedOvernight: string;
  dayActivities: string[];
  advisories: string[];
}

const PLAN_META: Record<string, DestinationPlanMeta> = {
  srinagar: {
    driveFromSrinagar: "Local city loop (20–45 mins per leg)",
    recommendedOvernight: "Srinagar (Hotel or Heritage Houseboat)",
    dayActivities: [
      "Morning glide on Dal or Nigeen Lake",
      "Explore Old City craft heritage and Boulevard promenade",
    ],
    advisories: ["Out-of-state prepaid SIM cards do not work in J&K; carry postpaid connections."],
  },
  "dal-lake": {
    driveFromSrinagar: "15–30 mins to Boulevard Ghat",
    recommendedOvernight: "Dal Lake Heritage Houseboat",
    dayActivities: [
      "Sunrise shikara cruise past floating gardens and Char Chinar",
      "Relaxed evening on cedarwood houseboat deck",
    ],
    advisories: ["Confirm ghat shikara rates and winter houseboat heating if travelling Nov–Mar."],
  },
  "nigeen-lake": {
    driveFromSrinagar: "25–40 mins from city centre",
    recommendedOvernight: "Nigeen Lake Houseboat",
    dayActivities: [
      "Quiet morning shikara circuit around Nigeen and Naseem Bagh",
      "Unwind on secluded lakeside verandah",
    ],
    advisories: ["Ideal for travellers seeking quiet over busy Boulevard ghats."],
  },
  "mughal-gardens": {
    driveFromSrinagar: "25–45 mins along Boulevard Road",
    recommendedOvernight: "Srinagar",
    dayActivities: [
      "Terraced walks through Nishat Bagh, Shalimar Bagh, and Chashme Shahi",
      "Late afternoon panoramic views from Pari Mahal overlooking Dal Lake",
    ],
    advisories: ["Nominal garden entry tickets payable at official counters."],
  },
  gulmarg: {
    driveFromSrinagar: "1.5–2.5 hrs via Tangmarg (52 km)",
    recommendedOvernight: "Gulmarg (or return to Srinagar)",
    dayActivities: [
      "Morning Gulmarg Gondola Phase 1 (Kongdoori) & weather-permitting Phase 2 (Apharwat)",
      "Gentle pine meadow walks and scenic mountain views",
    ],
    advisories: [
      "Book Gondola tickets exclusively on jammukashmircablecar.com (closed 2nd & 4th Mondays).",
      "Winter snow requires 4x4 snow-chained cabs beyond Tangmarg; snowfall cannot be guaranteed.",
    ],
  },
  tangmarg: {
    driveFromSrinagar: "1–1.5 hrs via Magam (40 km)",
    recommendedOvernight: "Tangmarg or Gulmarg",
    dayActivities: [
      "Scenic detour to Drung Waterfall gorge",
      "Refreshment stop en route to Gulmarg plateau",
    ],
    advisories: ["Mandatory winter snow-chain transfer point for Gulmarg climbs."],
  },
  pahalgam: {
    driveFromSrinagar: "2.5–3 hrs via Pampore & Avantipura (92 km)",
    recommendedOvernight: "Pahalgam (Riverside Resort)",
    dayActivities: [
      "En-route stop at Avantipura 9th-century temple ruins and Pampore saffron fields",
      "Unhurried evening walk along the rushing Lidder River",
    ],
    advisories: ["Inner valleys (Aru, Betaab, Chandanwari) require local Pahalgam Union cabs at fixed stand rates."],
  },
  "aru-valley": {
    driveFromSrinagar: "35–45 mins from Pahalgam via local union taxi",
    recommendedOvernight: "Pahalgam or Aru Eco-Lodge",
    dayActivities: [
      "Morning meadow walk and riverside views in serene Aru Valley",
      "Paired seamlessly with Betaab Valley in one local union cab loop",
    ],
    advisories: ["Operated strictly by Pahalgam Taxi Union vehicles."],
  },
  "betaab-valley": {
    driveFromSrinagar: "20 mins from Pahalgam via local union taxi",
    recommendedOvernight: "Pahalgam",
    dayActivities: [
      "Flat riverside lawn walks and wooden bridge views in Betaab Valley",
      "Family-friendly picnic time beside East Lidder streams",
    ],
    advisories: ["Separate gate entry ticket + local Pahalgam Union taxi required."],
  },
  sonamarg: {
    driveFromSrinagar: "2.5–3 hrs via Ganderbal & Kangan (81 km)",
    recommendedOvernight: "Srinagar (day trip) or Sonamarg (Apr–Oct)",
    dayActivities: [
      "Drive along turquoise Sindh River gorge into Meadow of Gold",
      "Excursion toward Thajiwas Glacier trail (by walk or local union pony)",
    ],
    advisories: ["Start by 8:00 AM; verify winter highway & avalanche status before Dec–Mar travel."],
  },
  doodhpathri: {
    driveFromSrinagar: "1.5–2 hrs via Budgam & Khansahib (42 km)",
    recommendedOvernight: "Srinagar",
    dayActivities: [
      "Unhurried meadow walk beside frothy Shaliganga stream",
      "Relaxed picnic across open Pir Panjal grasslands",
    ],
    advisories: ["Pack water/snacks as dining options inside the meadow are limited."],
  },
  yusmarg: {
    driveFromSrinagar: "1.5–2 hrs via Chadoora & Charar-i-Sharief (47 km)",
    recommendedOvernight: "Srinagar or Yusmarg Cottages",
    dayActivities: [
      "Conifer forest walk toward Doodhganga stream",
      "Peaceful afternoon overlooking Nilnag forest clearings",
    ],
    advisories: ["Wear sturdy walking shoes for forest paths."],
  },
  "gurez-valley": {
    driveFromSrinagar: "5–6 hrs via Bandipora & Razdan Pass (125 km)",
    recommendedOvernight: "Dawar, Gurez Valley (2 nights recommended)",
    dayActivities: [
      "Cross 11,600-ft Razdan Pass into Kishenganga gorge",
      "View Habba Khatoon peak and explore traditional Dard-Shina log villages",
    ],
    advisories: [
      "Open seasonally May–Oct only; daylight transit mandatory.",
      "Original photo ID required at checkpoints; foreign nationals need DC Bandipora permit.",
    ],
  },
  "bangus-valley": {
    driveFromSrinagar: "3.5–4.5 hrs via Handwara & Mawer (112 km)",
    recommendedOvernight: "Srinagar or Handwara/Kupwara base",
    dayActivities: [
      "Full-day exploration of Bodh & Lokut Bangus alpine pastures",
      "Quiet botanical photography far from crowds",
    ],
    advisories: ["Verify Kupwara district e-Pass & live local security advisories prior to travel."],
  },
  aharbal: {
    driveFromSrinagar: "2–2.5 hrs via Pulwama & Shopian (73 km)",
    recommendedOvernight: "Srinagar or South Kashmir",
    dayActivities: [
      "Observe the 25-metre Veshaw River cascade from fenced gorge overlooks",
      "Gentle pine forest stroll near Kungwattan trailhead",
    ],
    advisories: ["Verify current Kulgam local advisories before departure."],
  },
  kokernag: {
    driveFromSrinagar: "2–2.5 hrs via Anantnag & Achabal (80 km)",
    recommendedOvernight: "Pahalgam or Srinagar",
    dayActivities: [
      "Stroll rose-lined botanical gardens and natural springs",
      "Visit historic trout hatchery and Achabal Garden en route",
    ],
    advisories: ["Easy flat garden terrain ideal for families and seniors."],
  },
  verinag: {
    driveFromSrinagar: "2 hrs via NH-44 (80 km)",
    recommendedOvernight: "Pahalgam or Srinagar",
    dayActivities: [
      "Visit Emperor Jahangir's octagonal spring arcade—traditional source of the Jhelum",
      "Pair seamlessly with Kokernag spring circuit",
    ],
    advisories: ["Small garden entry fee at gate."],
  },
  dachigam: {
    driveFromSrinagar: "40–55 mins via Harwan (22 km)",
    recommendedOvernight: "Srinagar",
    dayActivities: [
      "Early-morning Lower Dachigam forest excursion with official wildlife guide",
      "Combine with Harwan Reservoir and Shalimar Bagh",
    ],
    advisories: [
      "Closed every Tuesday; advance J&K Wildlife Department permit required.",
      "Wildlife sightings (including Hangul) depend on season and luck.",
    ],
  },
};

const DEFAULT_PLAN_META: DestinationPlanMeta = {
  driveFromSrinagar: "Local Kashmir valley route",
  recommendedOvernight: "Srinagar",
  dayActivities: ["Guided sightseeing and unhurried valley leisure"],
  advisories: ["Confirm live weather and road conditions before departure."],
};

function meta(slug: string): DestinationPlanMeta {
  return PLAN_META[slug] ?? DEFAULT_PLAN_META;
}

export function inferSeasonFromMonth(month: string): SeasonKey {
  return MONTH_TO_SEASON[month] ?? "spring";
}

/**
 * Deterministic Kashmir itinerary generator grounded in real driving distances,
 * hotel-base minimization, seasonal pass closures, and arrival/departure timing.
 */
export function generateDeterministicItinerary(input: PlannerInput): GeneratedItinerary {
  const season = inferSeasonFromMonth(input.travelMonth);
  const durationDays = Math.min(Math.max(input.durationDays, 3), 12);
  const hasChildrenOrRelaxed = input.children > 0 || input.pace === "Relaxed";

  const requestedSlugs =
    input.selectedDestinations.length > 0
      ? input.selectedDestinations
      : ["srinagar", "gulmarg", "pahalgam", "sonamarg"];

  const excludedDueToSeason: string[] = [];
  const activeSlugs: string[] = [];

  for (const slug of requestedSlugs) {
    const restriction = SEASON_RESTRICTED_DESTINATIONS[slug];
    if (restriction && restriction.closedSeasons.includes(season)) {
      excludedDueToSeason.push(restriction.note);
    } else {
      activeSlugs.push(slug);
    }
  }

  // Group nearby Pahalgam valleys together so we don't allocate redundant transit days
  const wantsPahalgamCluster = activeSlugs.some((s) =>
    ["pahalgam", "aru-valley", "betaab-valley", "kokernag", "verinag"].includes(s)
  );
  const wantsGulmargCluster = activeSlugs.some((s) => ["gulmarg", "tangmarg"].includes(s));
  const wantsSonamarg = activeSlugs.includes("sonamarg");
  const wantsGurez = activeSlugs.includes("gurez-valley");
  const wantsDoodhpathri = activeSlugs.includes("doodhpathri");
  const wantsYusmarg = activeSlugs.includes("yusmarg");
  const wantsAharbal = activeSlugs.includes("aharbal");
  const wantsBangus = activeSlugs.includes("bangus-valley");
  const wantsDachigam = activeSlugs.includes("dachigam");
  const wantsNigeen = activeSlugs.includes("nigeen-lake");

  const days: PlannedDay[] = [];
  const operationalNotes = new Set<string>([
    "All itineraries remain flexible suggestions until confirmed with our Srinagar desk; no prices or hotel rooms are auto-booked online.",
    "Postpaid mobile SIM cards are required across Jammu & Kashmir.",
  ]);

  const stayLabel =
    input.accommodationTier === "Heritage Houseboat & 4-Star"
      ? "4-Star Boutique Hotel in"
      : `${input.accommodationTier} in`;

  // Day 1: Arrival in Srinagar calibrated to arrivalWindow
  const day1Activities =
    input.arrivalWindow === "Morning (Before 12:00 PM)"
      ? [
          "Private airport reception at Srinagar (SXR) near our Humhama office",
          "Check in to your Srinagar stay and enjoy warm Kashmiri Kahwa",
          "Afternoon visit to Nishat Bagh, Shalimar Bagh, or Pari Mahal",
          "Sunset shikara glide on calm lake waters",
        ]
      : input.arrivalWindow === "Afternoon (12:00 PM – 4:00 PM)"
        ? [
            "Airport pickup and unhurried transfer to your lakeside hotel or houseboat",
            "Late afternoon sunset shikara cruise across Dal or Nigeen Lake",
          ]
        : [
            "Evening airport pickup and direct transfer to heated/comfortable Srinagar accommodation",
            "Relaxed dinner and early rest ahead of your first full valley morning",
          ];

  days.push({
    day: 1,
    dateLabel: `Day 1 (${input.travelMonth})`,
    title: "Arrive in Srinagar & Lakeside Welcome",
    baseLocation: "Srinagar",
    overnightStay:
      input.accommodationTier === "Heritage Houseboat & 4-Star"
        ? wantsNigeen
          ? "Nigeen Lake Heritage Houseboat"
          : "Dal Lake Heritage Houseboat"
        : `${input.accommodationTier} — Srinagar`,
    estimatedDrive: "25–45 mins from Srinagar Airport",
    activities: day1Activities,
    advisories: [
      hasChildrenOrRelaxed
        ? "Arrival day is intentionally kept light for altitude settling (1,585 m) and rest."
        : "Morning arrivals allow optional Mughal Gardens sightseeing on Day 1.",
    ],
  });

  // Allocate middle days intelligently (Day 2 .. durationDays - 1)
  const availableMiddleSlots = durationDays - 2;
  const allocatedBlocks: Omit<PlannedDay, "day" | "dateLabel">[] = [];

  if (wantsPahalgamCluster && availableMiddleSlots >= 2) {
    allocatedBlocks.push({
      title: "Srinagar to Pahalgam via Pampore & Lidder Valley",
      baseLocation: "Pahalgam",
      overnightStay: `${stayLabel === "Heritage Houseboat & 4-Star" ? "4-Star Riverside Hotel in" : stayLabel} Pahalgam`,
      estimatedDrive: "Approx. 2.5–3 hrs (92 km)",
      activities: [
        "Morning drive south past Pampore saffron fields and Avantipura ruins",
        "Check in beside the Lidder River with afternoon riverside stroll",
      ],
      advisories: ["Start around 9:00 AM for smooth highway passage."],
    });
    const innerStops = [
      activeSlugs.includes("aru-valley") || true ? "Aru Valley alpine meadows" : "",
      activeSlugs.includes("betaab-valley") || true ? "Betaab Valley riverside lawns" : "",
    ]
      .filter(Boolean)
      .join(" & ");
    allocatedBlocks.push({
      title: `Pahalgam Local Valleys (${innerStops})`,
      baseLocation: "Pahalgam",
      overnightStay: `${stayLabel === "Heritage Houseboat & 4-Star" ? "4-Star Riverside Hotel in" : stayLabel} Pahalgam`,
      estimatedDrive: "Local Union Cab circuit (12–16 km sectors)",
      activities: [
        "Morning excursion to Aru Valley and Betaab Valley via local Pahalgam Union cab",
        activeSlugs.includes("kokernag") || activeSlugs.includes("verinag")
          ? "Optional afternoon extension to Kokernag Botanical Springs or Verinag"
          : "Unfussy afternoon beside the Lidder River or gentle pine walks",
      ],
      advisories: [
        "Pahalgam Taxi Union rules mandate local union vehicles for Aru, Betaab & Chandanwari.",
      ],
    });
    operationalNotes.add(
      "Pahalgam side-valleys (Aru, Betaab, Chandanwari) operate strictly on local Pahalgam Union taxis paid separately or arranged on request."
    );
  } else if (wantsPahalgamCluster && availableMiddleSlots >= 1) {
    allocatedBlocks.push({
      title: "Pahalgam Valley & Betaab Excursion",
      baseLocation: "Pahalgam",
      overnightStay: `${stayLabel === "Heritage Houseboat & 4-Star" ? "4-Star Hotel in" : stayLabel} Pahalgam`,
      estimatedDrive: "Approx. 2.5–3 hrs from Srinagar",
      activities: meta("pahalgam").dayActivities.concat(meta("betaab-valley").dayActivities),
      advisories: meta("pahalgam").advisories,
    });
  }

  if (wantsGulmargCluster && allocatedBlocks.length < availableMiddleSlots) {
    const stayOvernightInGulmarg =
      availableMiddleSlots - allocatedBlocks.length >= 2 && !hasChildrenOrRelaxed;
    allocatedBlocks.push({
      title: "Gulmarg Alpine Meadows & Gondola Experience",
      baseLocation: stayOvernightInGulmarg ? "Gulmarg" : "Srinagar",
      overnightStay: stayOvernightInGulmarg
        ? `${input.accommodationTier} — Gulmarg`
        : `${input.accommodationTier} — Srinagar`,
      estimatedDrive: stayOvernightInGulmarg
        ? "1.5–2.5 hrs via Tangmarg"
        : "3–4.5 hrs round trip via Tangmarg",
      activities: [
        "Early departure via Tangmarg (optional Drung Waterfall stop)",
        "Gulmarg Gondola Phase 1 to Kongdoori & weather-permitting Phase 2 to Apharwat",
        "Pine-forest circular walk and snow/meadow leisure",
      ],
      advisories: meta("gulmarg").advisories,
    });
    operationalNotes.add(
      "Gulmarg Gondola tickets must be booked directly on jammukashmircablecar.com; closed every 2nd and 4th Monday."
    );
  }

  if (wantsSonamarg && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Sonamarg & Sindh River Glacial Valley",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "2.5–3 hrs each way (81 km)",
      activities: meta("sonamarg").dayActivities,
      advisories: meta("sonamarg").advisories,
    });
  }

  if (wantsGurez && allocatedBlocks.length + 1 < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Srinagar to Gurez Valley over Razdan Pass",
      baseLocation: "Gurez Valley",
      overnightStay: "Homestay / Tourist Lodge — Dawar, Gurez",
      estimatedDrive: "5–6 hrs via Bandipora & Razdan Pass (125 km)",
      activities: [
        "Morning departure via Wular Lake viewpoints and Bandipora",
        "Cross 11,600-ft Razdan Pass into Dawar with sunset views of Habba Khatoon peak",
      ],
      advisories: meta("gurez-valley").advisories,
    });
    allocatedBlocks.push({
      title: "Tulail & Kishenganga Exploration, Return toward Srinagar",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "5–6 hrs return over Razdan Pass",
      activities: [
        "Morning walk along Kishenganga river and Dard-Shina log villages",
        "Daylight return crossing over Razdan Pass back to Srinagar",
      ],
      advisories: ["Daylight mountain transit only; carry original photo IDs."],
    });
    operationalNotes.add(
      "Gurez requires original photo ID for Indian citizens at checkpoints and prior DC Bandipora clearance for foreign nationals."
    );
  }

  if (wantsDoodhpathri && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Doodhpathri 'Valley of Milk' Meadow Day Trip",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "1.5–2 hrs each way via Budgam (42 km)",
      activities: meta("doodhpathri").dayActivities,
      advisories: meta("doodhpathri").advisories,
    });
  }

  if (wantsYusmarg && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Yusmarg Conifer Meadows & Doodhganga Trail",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "1.5–2 hrs each way via Charar-i-Sharief (47 km)",
      activities: meta("yusmarg").dayActivities,
      advisories: meta("yusmarg").advisories,
    });
  }

  if (wantsAharbal && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Aharbal Waterfall & South Kashmir Pine Gorge",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "2–2.5 hrs each way via Pulwama & Shopian",
      activities: meta("aharbal").dayActivities,
      advisories: meta("aharbal").advisories,
    });
  }

  if (wantsBangus && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Bangus Valley Wilderness Excursion (Advisory-Permitting)",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "3.5–4.5 hrs each way via Handwara",
      activities: meta("bangus-valley").dayActivities,
      advisories: meta("bangus-valley").advisories,
    });
  }

  if (wantsDachigam && allocatedBlocks.length < availableMiddleSlots) {
    allocatedBlocks.push({
      title: "Dachigam National Park & Mughal Gardens Heritage Loop",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "30–50 mins local loop",
      activities: [
        ...meta("dachigam").dayActivities,
        "Afternoon stroll through Nishat and Shalimar Mughal Gardens",
      ],
      advisories: meta("dachigam").advisories,
    });
  }

  // Fill any remaining middle days with balanced Srinagar leisure/Mughal Gardens/Rest
  const fallbackPool = [
    {
      title: "Srinagar Mughal Gardens, Pari Mahal & Artisan Studios",
      baseLocation: "Srinagar",
      overnightStay: `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "25–45 mins local sightseeing loop",
      activities: meta("mughal-gardens").dayActivities,
      advisories: ["Balanced pacing day with relaxed lakeside lunch."],
    },
    {
      title: "Unhurried Srinagar Heritage & Lake Leisure Day",
      baseLocation: "Srinagar",
      overnightStay:
        wantsNigeen
          ? "Nigeen Lake Heritage Houseboat"
          : `${input.accommodationTier} — Srinagar`,
      estimatedDrive: "Minimal transit (15–30 mins)",
      activities: [
        "Relaxed morning breakfast overlooking Dal or Nigeen Lake",
        "Optional Old City bazaar heritage walk and artisan craft visit",
      ],
      advisories: ["Buffer day prevents travel fatigue on longer trips."],
    },
  ];

  let fbIdx = 0;
  while (allocatedBlocks.length < availableMiddleSlots) {
    const fb = fallbackPool[fbIdx % fallbackPool.length]!;
    allocatedBlocks.push(fb);
    fbIdx++;
  }

  allocatedBlocks.slice(0, availableMiddleSlots).forEach((blk, idx) => {
    days.push({
      day: idx + 2,
      dateLabel: `Day ${idx + 2} (${input.travelMonth})`,
      ...blk,
    });
  });

  // Final Day: Departure from Srinagar Airport
  days.push({
    day: durationDays,
    dateLabel: `Day ${durationDays} (${input.travelMonth})`,
    title: "Srinagar Departure & Airport Transfer",
    baseLocation: "Srinagar Airport (SXR)",
    overnightStay: "Departure",
    estimatedDrive: "30–50 mins to Humhama / SXR Airport",
    activities: [
      "Final Kashmiri breakfast and check-out",
      "Private transfer to Srinagar International Airport (recommended 2.5–3 hours prior to flight due to security checks)",
    ],
    advisories: ["Allow ample airport approach buffer for baggage screening at outer airport perimeter."],
  });

  const uniqueBases = Array.from(
    new Set(
      days
        .filter((d) => d.overnightStay !== "Departure")
        .map((d) => d.baseLocation)
    )
  );

  const routeSummary = Array.from(
    new Set(
      activeSlugs
        .map((slug) => DESTINATIONS.find((d) => d.slug === slug)?.name)
        .filter((n): n is string => Boolean(n))
    )
  );

  const title = `${durationDays} Days / ${durationDays - 1} Nights Customised Kashmir Journey`;
  const summaryLines = [
    `${title} (${input.travelMonth}, ${season.toUpperCase()})`,
    `Travellers: ${input.adults} Adults, ${input.children} Children | Pace: ${input.pace}`,
    `Stay Preference: ${input.accommodationTier} | Transport: ${input.transportType}`,
    `Route Highlights: ${routeSummary.join(" • ") || "Srinagar • Gulmarg • Pahalgam"}`,
    "",
    ...days.map((d) => `Day ${d.day}: ${d.title} (${d.overnightStay})`),
  ];

  return {
    id: `plan-${durationDays}d-${season}-${activeSlugs.slice(0, 3).join("-") || "classic"}`,
    title,
    durationDays,
    durationNights: durationDays - 1,
    season,
    routeSummary: routeSummary.length > 0 ? routeSummary : ["Srinagar", "Gulmarg", "Pahalgam"],
    days,
    hotelBasesCount: uniqueBases.length,
    operationalNotes: Array.from(operationalNotes),
    excludedDueToSeason,
    summaryText: summaryLines.join("\n"),
  };
}
