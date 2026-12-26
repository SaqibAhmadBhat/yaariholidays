import type { TravelService } from "@/types";

export const TRAVEL_SERVICES: TravelService[] = [
  {
    slug: "airport-transfers",
    title: "Srinagar Airport Pickup & Drop",
    shortTitle: "Airport Transfers",
    category: "Transport",
    summary:
      "Meet-and-greet pickups from Sheikh ul-Alam International Airport (SXR) coordinated from our nearby Humhama office.",
    details:
      "Because our Humhama head office sits minutes from Srinagar International Airport, our local transport coordinators monitor arrival schedules and provide timely private pickups directly to your Srinagar hotel, Dal/Nigeen houseboat ghat, or onward valley route.",
    importantAdvisory:
      "Srinagar Airport approach roads involve outer perimeter security checkpoints; allow buffer time for departures.",
    enquiryDefaults: {
      selectedPackage: "Airport Pickup & Drop Service",
      specialRequirementsPrompt: "Flight number, arrival/departure date, number of passengers, and luggage count.",
    },
  },
  {
    slug: "private-cabs",
    title: "Private Cab & Chauffeur Arrangements",
    shortTitle: "Private Cabs",
    category: "Transport",
    summary:
      "Dedicated mountain-experienced drivers with Sedans, Innova/Crysta SUVs, or Tempo Travellers for Kashmir itineraries.",
    details:
      "Navigate Kashmir comfortably with clean, inspected private vehicles driven by local Kashmiri chauffeurs familiar with Zabarwan, Gulmarg, Pahalgam, and Sonamarg routes. Available on full-tour or point-to-point basis.",
    importantAdvisory:
      "Per local transport union regulations, outside cabs cannot operate inside Pahalgam's Aru/Betaab/Chandanwari valleys or Tangmarg–Gulmarg snow-chain zones; we brief every guest transparently in advance.",
    enquiryDefaults: {
      selectedPackage: "Private Cab Enquiry",
      specialRequirementsPrompt: "Preferred vehicle (Sedan / Innova / Tempo Traveller), pickup point, and travel dates.",
    },
  },
  {
    slug: "hotel-accommodation",
    title: "Curated Hotel Accommodation",
    shortTitle: "Hotels & Resorts",
    category: "Stays",
    summary:
      "Handpicked valley hotels across Srinagar, Gulmarg, and Pahalgam vetted for heating, location, and hospitality.",
    details:
      "From comfortable family-run boutique properties in Rajbagh to lakeside resorts and pine-valley retreats in Pahalgam and Gulmarg, we match stays to your season, group size, and room requirements.",
    importantAdvisory:
      "Central heating availability varies by property tier during December–March; we confirm winter heating specifics on every quotation.",
    enquiryDefaults: {
      selectedPackage: "Hotel Accommodation Enquiry",
      specialRequirementsPrompt: "Preferred destination(s), room count, meal plan (CP/MAP), and star category.",
    },
  },
  {
    slug: "luxury-stays",
    title: "Luxury & Heritage Stays",
    shortTitle: "Luxury Stays",
    category: "Stays",
    summary:
      "Five-star palace heritage properties, boutique luxury cottages, and high-altitude alpine retreats.",
    details:
      "Designed for discerning travellers seeking heated mountain suites, private lakeside dining, curated concierge logistics, and unhurried pacing across Srinagar, Gulmarg, and Pahalgam.",
    importantAdvisory:
      "Peak spring (April) and winter snow (Dec–Feb) luxury inventory books months ahead; early quotation requests are advised.",
    enquiryDefaults: {
      selectedPackage: "Luxury Kashmir Stay Enquiry",
      specialRequirementsPrompt: "Preferred stay style, special occasion details, and flexibility of travel dates.",
    },
  },
  {
    slug: "houseboat-accommodation",
    title: "Dal & Nigeen Houseboat Stays",
    shortTitle: "Houseboat Stays",
    category: "Stays",
    summary:
      "Traditional carved cedarwood houseboats on Dal Lake and tranquil Nigeen Lake.",
    details:
      "Experience classic Kashmiri hospitality aboard authentic walnut-panelled houseboats complete with verandah decks, home-style Kashmiri meals, and direct ghat shikara transfers.",
    importantAdvisory:
      "We help guests select between lively Dal Lake locations and quieter Nigeen Lake moorings, and confirm heating facilities in cooler months.",
    enquiryDefaults: {
      selectedPackage: "Houseboat Accommodation Enquiry",
      specialRequirementsPrompt: "Preference for Dal Lake or Nigeen Lake, number of rooms, and dates.",
    },
  },
  {
    slug: "shikara-rides",
    title: "Shikara Rides & Lake Experiences",
    shortTitle: "Shikara Rides",
    category: "Experiences",
    summary:
      "Sunrise floating-market circuits, lotus canal paddles, and golden-hour sunset cruises on Dal and Nigeen lakes.",
    details:
      "We arrange reliable ghat boarding and recommend ideal morning or sunset windows so you enjoy calm water reflections and historic Char Chinar vistas without guesswork.",
    importantAdvisory:
      "Standard ghat durations and routes are clearly agreed before departure.",
    enquiryDefaults: {
      selectedPackage: "Shikara Ride Arrangement",
      specialRequirementsPrompt: "Preferred time (Sunrise / Sunset), lake (Dal / Nigeen), and group size.",
    },
  },
  {
    slug: "local-sightseeing",
    title: "Guided Local Sightseeing",
    shortTitle: "Local Sightseeing",
    category: "Experiences",
    summary:
      "Thoughtful day circuits covering Srinagar's Mughal Gardens, Old City heritage, Doodhpathri, Yusmarg, and South Kashmir.",
    details:
      "Move beyond rushed checklists with well-paced local sightseeing planned around opening hours, traffic patterns, and seasonal highlights like the April Tulip Garden or autumn Chinar parks.",
    importantAdvisory:
      "Dachigam National Park is closed Tuesdays and requires Wildlife Department permits; we advise on scheduling accordingly.",
    enquiryDefaults: {
      selectedPackage: "Local Sightseeing Enquiry",
      specialRequirementsPrompt: "Places of interest, hotel location, and preferred sightseeing pace.",
    },
  },
  {
    slug: "gulmarg-gondola-guidance",
    title: "Gulmarg Gondola Guidance",
    shortTitle: "Gondola Guidance",
    category: "Planning",
    summary:
      "Step-by-step official JKCCC booking guidance, slot planning, and weather/maintenance scheduling.",
    details:
      "Gulmarg Gondola tickets must be booked directly through the official Jammu & Kashmir Cable Car Corporation portal (jammukashmircablecar.com). We guide guests on morning vs. afternoon slot timing, Phase 1 to Phase 2 Transaction ID sequencing, and Tangmarg transfer timing.",
    importantAdvisory:
      "Yaari Holidays provides itinerary planning and official portal guidance; tickets are issued exclusively by JKCCC and remain subject to 2nd/4th Monday maintenance and wind conditions.",
    enquiryDefaults: {
      selectedPackage: "Gulmarg Gondola Planning Guidance",
      specialRequirementsPrompt: "Planned Gulmarg date, whether Phase 1 & Phase 2 are desired, and group size.",
    },
  },
  {
    slug: "honeymoon-arrangements",
    title: "Honeymoon Arrangements",
    shortTitle: "Honeymoon Holidays",
    category: "Planning",
    summary:
      "Private romantic itineraries combining Nigeen houseboats, riverside Pahalgam retreats, and unhurried pacing.",
    details:
      "Designed for privacy and unhurried beauty—late breakfasts on private houseboat decks, sunset shikara paddles, and handpicked scenic stays without rushed daily hotel hopping.",
    importantAdvisory:
      "Optional room decor or private dining requests are confirmed directly with partner properties per guest preferences.",
    enquiryDefaults: {
      selectedPackage: "Kashmir Honeymoon Enquiry",
      specialRequirementsPrompt: "Travel month, preferred trip length, and stay style.",
    },
  },
  {
    slug: "family-holidays",
    title: "Family & Multi-Generational Holidays",
    shortTitle: "Family Holidays",
    category: "Planning",
    summary:
      "Comfort-first family journeys tailored for young children, parents, and senior travellers.",
    details:
      "Balances accessible sights like Mughal Gardens, Betaab Valley, and Doodhpathri with sensible drive lengths, ground-floor/accessible room requests, and fewer hotel changes.",
    importantAdvisory:
      "High-altitude stops like Apharwat Peak (~3,980 m) or Razdan Pass (~3,550 m) are flagged carefully for guests with respiratory or mobility needs.",
    enquiryDefaults: {
      selectedPackage: "Family Holiday Enquiry",
      specialRequirementsPrompt: "Number of adults, children ages, seniors, and any mobility preferences.",
    },
  },
  {
    slug: "group-and-corporate-tours",
    title: "Group Tours & Corporate Retreats",
    shortTitle: "Group & Corporate",
    category: "Planning",
    summary:
      "Coordinated Tempo Travellers, multi-room hotel blocks, and structured conference or team retreats.",
    details:
      "End-to-end logistical coordination from Srinagar airport reception to multi-room hotel allocations, curated team excursions, and formal quotation documentation.",
    importantAdvisory:
      "Group allotments require advance lead time—especially during peak April, May–June, and winter months.",
    enquiryDefaults: {
      selectedPackage: "Group / Corporate Travel Enquiry",
      specialRequirementsPrompt: "Group headcount, room configuration (twin/double), and meeting/conference needs.",
    },
  },
  {
    slug: "adventure-and-custom-itineraries",
    title: "Adventure & Customised Itineraries",
    shortTitle: "Custom & Adventure",
    category: "Planning",
    summary:
      "Enquiry support for offbeat valleys (Gurez, Bangus, Aharbal), photography loops, and custom seasonal routes.",
    details:
      "Tell our Srinagar planners your dates, interests, and preferred pace—whether chasing autumn Chinar light, winter snowfields, or quiet frontier valleys—and receive a tailored day-by-day plan.",
    importantAdvisory:
      "Specialized outdoor activities and frontier routes remain subject to seasonal weather, BRO pass openings, and district administration permits.",
    enquiryDefaults: {
      selectedPackage: "Customised Kashmir Itinerary",
      specialRequirementsPrompt: "Preferred offbeat valleys, photography interests, and travel window.",
    },
  },
];
