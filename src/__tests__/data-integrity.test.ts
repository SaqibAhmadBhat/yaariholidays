import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES, PACKAGE_CATEGORIES } from "@/data/packages";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { TRAVEL_SERVICES } from "@/data/services";
import { KASHMIR_EXPERIENCES } from "@/data/experiences";
import { SEASONAL_GUIDE_DATA } from "@/data/seasonal-guide";
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from "@/data/translations";
import { UI_PACKS } from "@/data/translations-ui";
import {
  INDICATIVE_PACKAGE_RATES,
  RATE_GUIDE_META,
  REGULATED_ADDON_GUIDANCE,
  VEHICLE_TRANSFER_BENCHMARKS,
} from "@/data/rates";
import { BUSINESS_INFO } from "@/data/business";

describe("Kashmir Static Content & Business Data Integrity", () => {
  it("contains all 18 Kashmir destinations with verified local WebP images", () => {
    expect(DESTINATIONS.length).toBe(18);
    const slugs = new Set(DESTINATIONS.map((d) => d.slug));
    expect(slugs.size).toBe(18);

    for (const dest of DESTINATIONS) {
      expect(dest.image.endsWith(".webp")).toBe(true);
      const fullPath = path.join(process.cwd(), "public", dest.image);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(dest.coordinates.lat).toBeGreaterThan(33);
      expect(dest.coordinates.lng).toBeGreaterThan(73);
    }
  });

  it("contains all 12 package categories and 3-to-10-day itineraries with calibrated indicative INR rates", () => {
    expect(PACKAGE_CATEGORIES.length).toBe(12);
    const daysCovered = new Set(TOUR_PACKAGES.map((p) => p.days));
    expect(daysCovered.has(3)).toBe(true);
    expect(daysCovered.has(4)).toBe(true);
    expect(daysCovered.has(5)).toBe(true);
    expect(daysCovered.has(6)).toBe(true);
    expect(daysCovered.has(7)).toBe(true);
    expect(daysCovered.has(8)).toBe(true);
    expect(daysCovered.has(10)).toBe(true);
    for (const pkg of TOUR_PACKAGES) {
      expect(pkg.indicativeRateInr).toBeGreaterThanOrEqual(8000);
      expect(pkg.indicativeRateInr).toBeLessThanOrEqual(40000);
      expect(pkg.rateLabel).toBe("Starting From");
      expect(pkg.rateBasisNote.length).toBeGreaterThan(5);
    }
    expect(BUSINESS_INFO.priceDisclaimer).toBe("Request a personalised quote");
  });

  it("contains 15 travel journal articles, 12 services, 6 experiences, and 4 seasonal guides with WebP assets", () => {
    expect(JOURNAL_ARTICLES.length).toBe(15);
    expect(TRAVEL_SERVICES.length).toBe(12);
    expect(KASHMIR_EXPERIENCES.length).toBe(6);
    expect(SEASONAL_GUIDE_DATA.length).toBe(4);

    for (const art of JOURNAL_ARTICLES) {
      expect(fs.existsSync(path.join(process.cwd(), "public", art.coverImage))).toBe(true);
    }
    for (const exp of KASHMIR_EXPERIENCES) {
      expect(fs.existsSync(path.join(process.cwd(), "public", exp.image))).toBe(true);
    }
    for (const s of SEASONAL_GUIDE_DATA) {
      expect(fs.existsSync(path.join(process.cwd(), "public", s.image))).toBe(true);
    }
  });

  it("matches official verified business contacts, Humhama coordinates, and displays zero email", () => {
    expect(BUSINESS_INFO.founder.name).toBe("Mr. Ashiq Hussain");
    expect(BUSINESS_INFO.founder.phone).toBe("+91 9797525630");
    expect(BUSINESS_INFO.salesManager.name).toBe("Mr. Ruhaan Nazir Bhat");
    expect(BUSINESS_INFO.salesManager.phones).toContain("+91 8899336617");
    expect(BUSINESS_INFO.salesManager.phones).toContain("+91 9149472642");
    expect(BUSINESS_INFO.landline.display).toBe("+91 1951 457824");
    expect(BUSINESS_INFO.maps.coordinates.lat).toBeCloseTo(34.032953, 5);
    expect(BUSINESS_INFO.maps.coordinates.lng).toBeCloseTo(74.741196, 5);
    expect("verifiedEmail" in BUSINESS_INFO).toBe(false);
  });

  it("supports 20 languages (12 Indian including top regional languages + 8 international)", () => {
    expect(SUPPORTED_LANGUAGES.length).toBe(20);
    const indian = SUPPORTED_LANGUAGES.filter((l) => l.group === "indian");
    const intl = SUPPORTED_LANGUAGES.filter((l) => l.group === "international");
    expect(indian.length).toBe(12);
    expect(intl.length).toBe(8);
    for (const lang of SUPPORTED_LANGUAGES) {
      expect(TRANSLATIONS[lang.code]).toBeDefined();
      expect(TRANSLATIONS[lang.code]?.hero.headline.length).toBeGreaterThan(3);
      expect(UI_PACKS[lang.code]).toBeDefined();
      expect(UI_PACKS[lang.code]?.packagesTitle.length).toBeGreaterThan(3);
      expect(UI_PACKS[lang.code]?.footerTagline.length).toBeGreaterThan(5);
    }
  });

  it("includes transparent indicative market benchmarks and cab transfer rules without binding fixed prices", () => {
    expect(INDICATIVE_PACKAGE_RATES.length).toBeGreaterThanOrEqual(5);
    expect(VEHICLE_TRANSFER_BENCHMARKS.length).toBeGreaterThanOrEqual(3);
    expect(REGULATED_ADDON_GUIDANCE.length).toBeGreaterThanOrEqual(4);
    expect(RATE_GUIDE_META.disclaimer.toLowerCase()).toContain("indicative");

    const packageSlugs = new Set(TOUR_PACKAGES.map((p) => p.slug));
    for (const row of INDICATIVE_PACKAGE_RATES) {
      expect(row.indicativeRangeInr).toContain("₹");
      if (row.suggestedSlug) {
        expect(packageSlugs.has(row.suggestedSlug)).toBe(true);
      }
    }
  });
});
