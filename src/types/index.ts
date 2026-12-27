export type SeasonKey = "spring" | "summer" | "autumn" | "winter";

export type PackageCategory =
  | "Family"
  | "Honeymoon"
  | "Luxury"
  | "Budget"
  | "Winter"
  | "Summer"
  | "Adventure"
  | "Group"
  | "Corporate"
  | "Photography"
  | "Cultural"
  | "Customised";

export type EnquiryStage =
  | "New"
  | "Contacted"
  | "Quotation Sent"
  | "Follow-up"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type AdminRole =
  | "owner"
  | "sales_manager"
  | "staff"
  | "content_editor";

export interface Destination {
  slug: string;
  name: string;
  region: string;
  district: string;
  tagline: string;
  summary: string;
  introduction: string;
  altitudeMeters: number;
  distanceFromSrinagarKm: number;
  driveDurationText: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  image: string;
  imageAlt: string;
  bestTimeToVisit: string;
  bestMonths: string[];
  seasonalNotes: Record<SeasonKey, string>;
  attractions: { name: string; description: string }[];
  thingsToDo: string[];
  howToReach: {
    byAir: string;
    byRail: string;
    byRoad: string;
  };
  accommodationGuidance: string;
  localTips: string[];
  permitsAndAccess: string;
  accessibilityNotes: string;
  nearbySlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  overnight: string;
  driveSummary: string;
  highlights: string[];
  meals: string;
  notes?: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  subtitle: string;
  category: PackageCategory;
  categories: PackageCategory[];
  days: number;
  nights: number;
  routeStops: string[];
  destinationSlugs: string[];
  heroImage: string;
  galleryImages: { src: string; alt: string }[];
  difficulty: "Relaxed" | "Moderate" | "Active";
  bestSeasons: SeasonKey[];
  bestMonthsLabel: string;
  accommodationOptions: string[];
  transportOptions: string[];
  mealPlanSummary: string;
  overview: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  optionalActivities: string[];
  importantNotes: string[];
  indicativeRateInr: number;
  rateLabel: string;
  rateBasisNote: string;
  isSuggestedItinerary: boolean;
  featured?: boolean;
}

export interface TravelService {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Transport" | "Stays" | "Experiences" | "Planning";
  summary: string;
  details: string;
  importantAdvisory: string;
  enquiryDefaults: {
    selectedPackage?: string;
    specialRequirementsPrompt: string;
  };
}

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTimeMinutes: number;
  publishedAt: string;
  reviewedAt: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  relatedDestinationSlugs: string[];
  relatedPackageSlugs: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs?: { question: string; answer: string }[];
}

export interface PlannerInput {
  travelMonth: string;
  startDate?: string;
  adults: number;
  children: number;
  selectedDestinations: string[];
  interests: string[];
  accommodationTier: "Comfort Boutique" | "Heritage Houseboat & 4-Star" | "Luxury & Premium Resorts" | "Budget & Homestay";
  transportType: "Private Sedan" | "Private SUV (Innova / Crysta)" | "Tempo Traveller (Group)" | "Cab on Point-to-Point Basis";
  pace: "Relaxed" | "Balanced" | "Active";
  durationDays: number;
  arrivalWindow: "Morning (Before 12:00 PM)" | "Afternoon (12:00 PM – 4:00 PM)" | "Evening (After 4:00 PM)";
  budgetNote?: string;
}

export interface PlannedDay {
  day: number;
  dateLabel: string;
  title: string;
  baseLocation: string;
  overnightStay: string;
  estimatedDrive: string;
  activities: string[];
  advisories: string[];
}

export interface GeneratedItinerary {
  id: string;
  title: string;
  durationDays: number;
  durationNights: number;
  season: SeasonKey;
  routeSummary: string[];
  days: PlannedDay[];
  hotelBasesCount: number;
  operationalNotes: string[];
  excludedDueToSeason: string[];
  summaryText: string;
}
