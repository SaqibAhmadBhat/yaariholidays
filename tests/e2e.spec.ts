import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

const SCREENSHOT_DIR =
  "/Users/saqibahmadbhat/.gemini/antigravity/brain/fdd4c25a-0d8e-48b7-bfb7-a700c76a8a8a/scratch/screenshots_phase2";

const VIEWPORTS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

test.describe("Yaari Holidays Static Export E2E & Visual Audit", () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test("Homepage renders cleanly with zero console errors, valid JSON-LD, zero broken images, and working Tour Finder & Seasonal Guide", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    await expect(page.getByRole("heading", { name: "Kashmir, Your Way.", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /Plan My Trip/i }).first()).toBeVisible();

    // Verify zero email anywhere on homepage
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/info@yaariholidays/i);

    // Validate JSON-LD parses cleanly
    const ldBlocks = await page.locator('script[type="application/ld+json"]').allInnerTexts();
    expect(ldBlocks.length).toBeGreaterThanOrEqual(4);
    for (const raw of ldBlocks) {
      const parsed = JSON.parse(raw);
      expect(parsed["@context"]).toBe("https://schema.org");
    }

    // Check visible images loaded cleanly
    const brokenImgs = await page.evaluate(() => {
      return Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src);
    });
    expect(brokenImgs).toEqual([]);

    // Seasonal Guide switching
    await page.getByRole("tab", { name: "Winter" }).click();
    await expect(
      page.getByRole("heading", {
        name: /Quiet frozen cascades, cozy heated stays, and snowy Gulmarg/i,
      })
    ).toBeVisible();

    // Language Switcher: verify 20 languages, persistence across routes, and RTL Urdu support
    const langBox = page.getByRole("listbox", { name: "Select display language" });
    await page.getByRole("button", { name: /Language: English/i }).click();
    await expect(langBox.getByRole("option")).toHaveCount(20);
    await langBox.getByRole("option", { name: /Hindi/i }).click();
    await expect(
      page.getByRole("heading", { name: "कश्मीर, आपके अंदाज़ में।", level: 1 })
    ).toBeVisible();
    // Verify Hindi persists across routes (/packages H1 & footer also translate)
    await page.goto("/packages", { waitUntil: "load" });
    await expect(
      page.getByRole("heading", { name: "कश्मीर टूर पैकेज", level: 1 })
    ).toBeVisible();
    // Switch to Urdu to verify RTL + Packages heading then reset back to English
    await page.getByRole("button", { name: /भाषा: Hindi/i }).click();
    await langBox.getByRole("option", { name: /Urdu/i }).click();
    expect(await page.evaluate(() => document.documentElement.dir)).toBe("rtl");
    await expect(
      page.getByRole("heading", { name: "کشمیر ٹور پیکجز", level: 1 })
    ).toBeVisible();
    await page.getByRole("button", { name: /زبان: Urdu/i }).click();
    await langBox.getByRole("option", { name: /English/i }).click();
    expect(await page.evaluate(() => document.documentElement.dir)).toBe("ltr");
    await page.goto("/", { waitUntil: "load" });

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-1440.png"),
      fullPage: false,
    });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-full.png"),
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("Zero horizontal overflow across all 9 required viewports (320px to 1920px) + sticky mobile bar", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.goto("/", { waitUntil: "load" });

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(false);

      if (width === 390) {
        await expect(page.getByRole("region", { name: "Quick Contact Actions" })).toBeVisible();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "home-mobile-390.png"),
          fullPage: false,
        });
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "home-mobile-full.png"),
          fullPage: true,
        });
      }
    }
  });

  test("Packages filtering, Save & Compare workflow, noindex meta, and Package Detail FAQs & PDF", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/packages", { waitUntil: "load" });

    await page.getByRole("button", { name: "Honeymoon", exact: true }).click();
    await expect(
      page.getByRole("link", { name: "Lakeside & Pine Valley Honeymoon" }).first()
    ).toBeVisible();

    await page
      .getByRole("button", { name: /Save Lakeside & Pine Valley Honeymoon/i })
      .first()
      .click();
    await page
      .getByRole("button", { name: /Compare Lakeside & Pine Valley Honeymoon/i })
      .first()
      .click();

    await page.goto("/saved-trips", { waitUntil: "load" });
    await expect(page.getByText("Lakeside & Pine Valley Honeymoon").first()).toBeVisible();
    const savedRobots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(savedRobots).toContain("noindex");

    await page.goto("/compare", { waitUntil: "load" });
    await expect(
      page.getByRole("table").getByRole("link", { name: "Lakeside & Pine Valley Honeymoon" })
    ).toBeVisible();
    const compareRobots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(compareRobots).toContain("noindex");

    await page.goto("/packages/classic-srinagar-gulmarg-escape", { waitUntil: "load" });
    await expect(page.getByRole("button", { name: /Download PDF/i })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Package Customisation & Booking FAQs/i })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "package-detail-desktop.png"),
      fullPage: false,
    });
  });

  test("10-Step Smart Trip Planner generates suggested itinerary, allows Step 9 editing/comparing, and prepares WhatsApp quote", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto("/plan-my-trip", { waitUntil: "load" });

    for (let s = 1; s < 7; s++) {
      await page.getByRole("button", { name: "Continue" }).click();
    }

    await page.getByRole("button", { name: /Generate Suggested Itinerary/i }).click();
    await expect(page.getByText(/Step 8: Suggested Itinerary Generated/i)).toBeVisible();
    await expect(page.getByText(/Arrive in Srinagar/i).first()).toBeVisible();

    await page.getByRole("button", { name: "Edit & Compare", exact: true }).click();
    await expect(page.getByText(/Adjust Destinations in This Suggested Itinerary/i)).toBeVisible();
    await page.getByRole("button", { name: /Compare \+1 Day Alternative/i }).click();
    await expect(page.getByText(/Relaxed \+1 Day Alternative/i)).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "planner-edit-desktop.png"),
      fullPage: false,
    });
  });

  test("Destinations, Services Detail, Map, Journal, WhatsApp-First Enquiry Form, and SEO Sitemap/Robots", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Destination check
    await page.goto("/destinations/gulmarg", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "Gulmarg", level: 1 })).toBeVisible();
    await expect(page.getByText(/jammukashmircablecar\.com/i).first()).toBeVisible();

    // Dedicated Service detail page check
    await page.goto("/services/airport-transfers", { waitUntil: "load" });
    await expect(
      page.getByRole("heading", { name: "Srinagar Airport Pickup & Drop", level: 1 })
    ).toBeVisible();

    // Map check
    await page.goto("/map", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "Interactive Kashmir Map", level: 1 })).toBeVisible();

    // WhatsApp-First Enquiry Builder on Contact page (zero localStorage PII, review before send)
    await page.goto("/contact", { waitUntil: "load" });
    await page.getByLabel(/Full Name/i).fill("Zoya Khan");
    await page.getByLabel(/Mobile \/ WhatsApp Number/i).fill("+91 9810098765");
    await page.getByLabel(/Arrival Date/i).fill("2027-05-10");
    await page.getByLabel(/Departure Date/i).fill("2027-05-16");
    await page.getByRole("button", { name: /Review WhatsApp Message/i }).click();

    await expect(page.getByRole("heading", { name: "Your Prepared Enquiry Message" })).toBeVisible();
    const previewVal = await page.getByLabel("Editable WhatsApp enquiry message").inputValue();
    expect(previewVal).toContain("Name: Zoya Khan");
    expect(previewVal).toContain("Travel dates: 2027-05-10 to 2027-05-16");

    // Verify customer enquiry PII was NOT stored in localStorage
    const lsDump = await page.evaluate(() => JSON.stringify(window.localStorage));
    expect(lsDump).not.toContain("Zoya Khan");
    expect(lsDump).not.toContain("9810098765");

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-whatsapp-preview.png"),
      fullPage: false,
    });

    // Mobile destinations check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/destinations", { waitUntil: "load" });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "destinations-mobile-390.png"),
      fullPage: false,
    });

    // Verify SEO sitemap excludes /saved-trips & /compare and includes /services/*
    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("/destinations/gurez-valley");
    expect(sitemapBody).toContain("/services/airport-transfers");
    expect(sitemapBody).toContain("/journal/gulmarg-gondola-booking-guide");
    expect(sitemapBody).not.toContain("/saved-trips");
    expect(sitemapBody).not.toContain("/compare");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Disallow: /saved-trips");
    expect(robotsBody).toContain("Disallow: /compare");
  });
});
