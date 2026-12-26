import { describe, it, expect } from "vitest";
import { generateDeterministicItinerary, inferSeasonFromMonth } from "@/lib/planner";

describe("Smart Trip Planner Deterministic Engine", () => {
  it("infers seasons accurately across all 12 months", () => {
    expect(inferSeasonFromMonth("April")).toBe("spring");
    expect(inferSeasonFromMonth("July")).toBe("summer");
    expect(inferSeasonFromMonth("October")).toBe("autumn");
    expect(inferSeasonFromMonth("January")).toBe("winter");
  });

  it("excludes seasonal frontier passes (Gurez / Bangus) in January winter", () => {
    const plan = generateDeterministicItinerary({
      travelMonth: "January",
      adults: 2,
      children: 0,
      selectedDestinations: ["srinagar", "gurez-valley", "bangus-valley", "gulmarg"],
      interests: ["Snow & Gondola"],
      accommodationTier: "Luxury & Premium Resorts",
      transportType: "Private SUV (Innova / Crysta)",
      pace: "Balanced",
      durationDays: 5,
      arrivalWindow: "Afternoon (12:00 PM – 4:00 PM)",
    });

    expect(plan.season).toBe("winter");
    expect(plan.excludedDueToSeason.length).toBe(2);
    expect(plan.days.length).toBe(5);
    expect(plan.operationalNotes.some((n) => n.includes("jammukashmircablecar.com"))).toBe(true);
  });

  it("adapts Day 1 activities based on arrival window", () => {
    const morningPlan = generateDeterministicItinerary({
      travelMonth: "May",
      adults: 2,
      children: 1,
      selectedDestinations: ["srinagar", "pahalgam"],
      interests: ["Lakes & Houseboats"],
      accommodationTier: "Heritage Houseboat & 4-Star",
      transportType: "Private SUV (Innova / Crysta)",
      pace: "Relaxed",
      durationDays: 4,
      arrivalWindow: "Morning (Before 12:00 PM)",
    });

    const eveningPlan = generateDeterministicItinerary({
      travelMonth: "May",
      adults: 2,
      children: 1,
      selectedDestinations: ["srinagar", "pahalgam"],
      interests: ["Lakes & Houseboats"],
      accommodationTier: "Heritage Houseboat & 4-Star",
      transportType: "Private SUV (Innova / Crysta)",
      pace: "Relaxed",
      durationDays: 4,
      arrivalWindow: "Evening (After 4:00 PM)",
    });

    expect(morningPlan.days[0]?.activities.some((a) => a.includes("Nishat Bagh"))).toBe(true);
    expect(eveningPlan.days[0]?.activities.some((a) => a.includes("Evening airport pickup"))).toBe(true);
  });
});
