/**
 * Indicative Kashmir Tourism Market Benchmarks & Transfer Tariff Reference
 *
 * NOTE: Yaari Holidays does not publish fixed binding online prices. Every itinerary is
 * quoted transparently after confirming exact travel dates, hotel category, central heating
 * needs, group size, and pickup hub (Srinagar Airport or Jammu Railway Station/Airport).
 *
 * Market benchmark bands below reflect regional Kashmir operator published ranges
 * reviewed during research (April 2026) and official local transport union rules so
 * travellers can budget realistically before requesting a personalised quote.
 */

export interface IndicativePackageRate {
  id: string;
  duration: string;
  circuitTitle: string;
  pickupDrop: string;
  mealPlan: "MAP (Breakfast & Dinner)" | "AP (All 3 Meals)" | "CP / MAP Options";
  indicativeRangeInr: string;
  stayTierNote: string;
  excludesNote: string;
  suggestedSlug?: string;
}

export interface VehicleTransferBenchmark {
  id: string;
  vehicleClass: string;
  seatingCapacity: string;
  bestFor: string;
  routeCoverage: string;
  tariffBasis: string;
  localUnionNote: string;
}

export interface RegulatedAddonGuidance {
  id: string;
  title: string;
  authorityOrRule: string;
  planningGuidance: string;
}

export const RATE_GUIDE_META = {
  heading: "Indicative Kashmir Budget & Transfer Reference",
  subheading:
    "Typical regional Kashmir market ranges by duration, pickup point, and vehicle class—so you can plan realistically before requesting an exact Yaari Holidays quotation.",
  lastReviewed: "2026-04-19",
  disclaimer:
    "Indicative regional market benchmarks for budgeting orientation only. Not a binding tariff—rates vary significantly with travel month (spring Tulip bloom, peak May–June summer, and Dec–Feb heated winter stays), hotel category, group size, and pickup hub.",
} as const;

export const INDICATIVE_PACKAGE_RATES: IndicativePackageRate[] = [
  {
    id: "budget-4n5d",
    duration: "4 Nights / 5 Days",
    circuitTitle: "Value Kashmir Valley & Houseboat Sampler",
    pickupDrop: "Srinagar Airport (SXR) Pickup & Drop",
    mealPlan: "AP (All 3 Meals)",
    indicativeRangeInr: "₹8,000 – ₹12,500",
    stayTierNote: "Standard / 2-star to 3-star category stays & shared group or twin-sharing basis",
    excludesNote: "Excludes Gulmarg Gondola tickets, Pahalgam ABC union cab & garden entry fees",
  },
  {
    id: "classic-3n4d",
    duration: "3 Nights / 4 Days",
    circuitTitle: "Express Srinagar, Gulmarg & Pahalgam Highlights",
    pickupDrop: "Srinagar Airport (SXR) Pickup & Drop",
    mealPlan: "MAP (Breakfast & Dinner)",
    indicativeRangeInr: "₹9,500 – ₹13,000",
    stayTierNote: "Deluxe 3-star category hotels + private cab transfers across core valleys",
    excludesNote: "Excludes Gondola Phase 1/2, local pony/sledging & union sight-seeing cabs",
    suggestedSlug: "kashmir-essential-tri-valley",
  },
  {
    id: "honeymoon-4n5d",
    duration: "4 Nights / 5 Days",
    circuitTitle: "Honeymoon Valley Retreat & Nigeen/Dal Houseboat",
    pickupDrop: "Srinagar Airport (SXR) Pickup & Drop",
    mealPlan: "MAP (Breakfast & Dinner)",
    indicativeRangeInr: "₹13,000 – ₹19,500+",
    stayTierNote: "Deluxe / boutique couple stays, houseboat night & evening shikara cruise",
    excludesNote: "Custom candlelight dining, flower decor & Gondola tickets quoted per choice",
    suggestedSlug: "romantic-nigeen-pahalgam-honeymoon",
  },
  {
    id: "jammu-circuit-5n6d",
    duration: "5 Nights / 6 Days",
    circuitTitle: "Jammu Pickup & Drop Comprehensive Kashmir Loop",
    pickupDrop: "Jammu Railway Station / Airport (NH-44 Highway)",
    mealPlan: "MAP (Breakfast & Dinner)",
    indicativeRangeInr: "₹14,000 – ₹18,000+",
    stayTierNote: "Covers Srinagar, Gulmarg, Pahalgam & Sonamarg with full highway road transfers",
    excludesNote: "Long-drive highway meals, Gondola cable car & local ABC valley union vehicles",
    suggestedSlug: "grand-kashmir-family-signature",
  },
  {
    id: "extended-6n7d",
    duration: "6 Nights / 7 Days",
    circuitTitle: "Extended Valley + Aharbal / Doodhpathri Circuit",
    pickupDrop: "Srinagar (SXR) or Jammu Pickup & Drop",
    mealPlan: "MAP (Breakfast & Dinner)",
    indicativeRangeInr: "₹16,500 – ₹34,000+",
    stayTierNote: "Wide range from 3-star family circuits (~₹16.5k) to 4-star/premium honeymoon tiers",
    excludesNote: "Heated winter 4-star/5-star resorts, Gondola Phase 2 & private guide upgrades vary",
    suggestedSlug: "hidden-valleys-offbeat-kashmir",
  },
];

export const VEHICLE_TRANSFER_BENCHMARKS: VehicleTransferBenchmark[] = [
  {
    id: "sedan-cab",
    vehicleClass: "AC Sedan (Swift Dzire / Toyota Etios)",
    seatingCapacity: "Up to 3 Guests + 2–3 Suitcases",
    bestFor: "Couples, solo travellers, and compact airport transfers",
    routeCoverage:
      "Srinagar Airport (SXR) transfers, Mughal Gardens, Doodhpathri, Yusmarg, Tangmarg base & Pahalgam town",
    tariffBasis:
      "Quoted per day on full-itinerary basis or point-to-point SXR transfer (driver allowance & toll/parking detailed upfront)",
    localUnionNote:
      "Pahalgam ABC valley (Aru/Betaab/Chandanwari) and Tangmarg–Gulmarg winter snow zones require separate local union vehicles.",
  },
  {
    id: "innova-suv",
    vehicleClass: "Innova / Innova Crysta (6+1 SUV)",
    seatingCapacity: "4 to 6 Guests + Roof Carrier Luggage",
    bestFor: "Families, senior travellers, and Jammu–Srinagar NH-44 highway trips",
    routeCoverage:
      "Full valley & Jammu Railway Station pickup/drop loops including Sonamarg & Aharbal hill ascents",
    tariffBasis:
      "Ideal per-person value for 4–6 travellers when split across a multi-day itinerary; hill-experienced Kashmiri driver included",
    localUnionNote:
      "Sonamarg Zero Point / Zojila seasonal excursions above Sonamarg stand require local union cabs.",
  },
  {
    id: "tempo-traveller",
    vehicleClass: "Tempo Traveller / Tourist Coach (12–17+ Seater)",
    seatingCapacity: "7 to 17+ Guests (Push-Back Seating)",
    bestFor: "Extended families, group tours, student/corporate retreats & Delhi/Jammu hubs",
    routeCoverage:
      "Jammu–Srinagar highway, Srinagar sightseeing, Pahalgam, Sonamarg & Gulmarg base (Tangmarg parking)",
    tariffBasis:
      "Quoted per vehicle-day including interstate/highway tolls, driver bata & dedicated luggage bay",
    localUnionNote:
      "Large coaches park at valley entry bases; local union taxis or shuttle transfers handle narrow spur roads.",
  },
];

export const REGULATED_ADDON_GUIDANCE: RegulatedAddonGuidance[] = [
  {
    id: "gondola-jkccc",
    title: "Gulmarg Gondola (Phase 1 Kongdoori & Phase 2 Apharwat)",
    authorityOrRule: "J&K Cable Car Corporation (jammukashmircablecar.com)",
    planningGuidance:
      "Booked strictly online by the traveller at official JKCCC government portal rates; Phase 2 requires the Phase 1 Transaction ID and operates subject to wind and 2nd/4th Monday maintenance.",
  },
  {
    id: "pahalgam-abc-union",
    title: "Pahalgam Aru, Betaab & Chandanwari Union Cab",
    authorityOrRule: "Pahalgam Local Taxi Union Tariff Stand",
    planningGuidance:
      "Outside tourist cabs stop at the main Pahalgam stand; guests hire regulated local union vehicles on fixed stand tariffs for the 3-valley ABC loop unless pre-arranged.",
  },
  {
    id: "meal-plan-terms",
    title: "Meal Plans (CP vs. MAP vs. AP) & Winter Heating",
    authorityOrRule: "Property & Seasonal Inventory Standards",
    planningGuidance:
      "Most Kashmir packages run on MAP (Room + Breakfast + Dinner) so lunches stay flexible mid-excursion. Confirm central heating or bukhari inclusions in writing for December–March bookings.",
  },
  {
    id: "booking-advance-terms",
    title: "Transparent Advance, Retention & Cancellation Terms",
    authorityOrRule: "Provided in Writing Before Every Confirmation",
    planningGuidance:
      "Before paying any booking advance, guests receive written hotel names, room categories, cab class, and retention/refund timelines based on days prior to arrival.",
  },
];
