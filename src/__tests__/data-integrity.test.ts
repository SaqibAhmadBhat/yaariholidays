import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES, PACKAGE_CATEGORIES } from "@/data/packages";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { BUSINESS_INFO } from "@/data/business";

describe("Kashmir Content & Business Data Integrity", () => {
  it("contains all 18 required Kashmir destinations with valid local images", () => {
    expect(DESTINATIONS.length).toBe(18);
    const slugs = new Set(DESTINATIONS.map((d) => d.slug));
    expect(slugs.size).toBe(18);

    for (const dest of DESTINATIONS) {
      const fullPath = path.join(process.cwd(), "public", dest.image);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(dest.coordinates.lat).toBeGreaterThan(33);
      expect(dest.coordinates.lng).toBeGreaterThan(73);
    }
  });

  it("contains all 12 package categories and 3-to-10-day itineraries with zero fake prices", () => {
    expect(PACKAGE_CATEGORIES.length).toBe(12);
    const daysCovered = new Set(TOUR_PACKAGES.map((p) => p.days));
    expect(daysCovered.has(3)).toBe(true);
    expect(daysCovered.has(4)).toBe(true);
    expect(daysCovered.has(5)).toBe(true);
    expect(daysCovered.has(6)).toBe(true);
    expect(daysCovered.has(7)).toBe(true);
    expect(daysCovered.has(8)).toBe(true);
    expect(daysCovered.has(10)).toBe(true);
    expect(BUSINESS_INFO.priceDisclaimer).toBe("Request a personalised quote");
  });

  it("contains all 15 practical Kashmir travel journal articles", () => {
    expect(JOURNAL_ARTICLES.length).toBe(15);
    for (const art of JOURNAL_ARTICLES) {
      const fullPath = path.join(process.cwd(), "public", art.coverImage);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(art.sections.length).toBeGreaterThan(0);
    }
  });

  it("matches official verified business contacts and Humhama coordinates", () => {
    expect(BUSINESS_INFO.founder.name).toBe("Mr. Ashiq Hussain");
    expect(BUSINESS_INFO.founder.phone).toBe("+91 9797525630");
    expect(BUSINESS_INFO.salesManager.name).toBe("Mr. Ruhaan Nazir Bhat");
    expect(BUSINESS_INFO.salesManager.phones).toContain("+91 8899336617");
    expect(BUSINESS_INFO.salesManager.phones).toContain("+91 9149472642");
    expect(BUSINESS_INFO.landline.display).toBe("+91 1951 457824");
    expect(BUSINESS_INFO.maps.coordinates.lat).toBeCloseTo(34.032953, 5);
    expect(BUSINESS_INFO.maps.coordinates.lng).toBeCloseTo(74.741196, 5);
  });
});
