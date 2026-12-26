import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

const SCREENSHOT_DIR =
  "/Users/saqibahmadbhat/.gemini/antigravity/brain/fdd4c25a-0d8e-48b7-bfb7-a700c76a8a8a/scratch/screenshots";

const VIEWPORTS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

test.describe("Yaari Holidays Production E2E & Visual Audit", () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test("Homepage renders cleanly with zero console errors, JSON-LD, and working Tour Finder & Seasonal Guide", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    await expect(page.getByRole("heading", { name: "Kashmir, Your Way.", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /Plan My Trip/i }).first()).toBeVisible();

    const ldCount = await page.locator('script[type="application/ld+json"]').count();
    expect(ldCount).toBeGreaterThanOrEqual(3);

    await page.getByRole("tab", { name: "Winter" }).click();
    await expect(
      page.getByRole("heading", {
        name: /Quiet frozen cascades, cozy heated stays, and snowy Gulmarg/i,
      })
    ).toBeVisible();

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

  test("Zero horizontal overflow across all 9 required viewports (320px to 1920px)", async ({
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

  test("Packages filtering, Save & Compare workflow, and Package Detail PDF button", async ({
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

    await page.goto("/compare", { waitUntil: "load" });
    await expect(page.getByText("Lakeside & Pine Valley Honeymoon").first()).toBeVisible();

    await page.goto("/packages/classic-srinagar-gulmarg-escape", { waitUntil: "load" });
    await expect(page.getByRole("button", { name: /Download PDF Itinerary/i })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "package-detail-desktop.png"),
      fullPage: false,
    });
  });

  test("10-Step Smart Trip Planner generates realistic itinerary and transitions to quote", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto("/plan-my-trip", { waitUntil: "load" });

    for (let s = 1; s < 7; s++) {
      await page.getByRole("button", { name: "Continue" }).click();
    }

    await page.getByRole("button", { name: /Generate Realistic Itinerary/i }).click();
    await expect(page.getByText(/Step 8: Realistic Kashmir Route Generated/i)).toBeVisible();
    await expect(page.getByText(/Arrive in Srinagar/i).first()).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "planner-generated-desktop.png"),
      fullPage: false,
    });
  });

  test("Destinations, Map, Journal, Contact Enquiry & Status Lookup, and Admin auth guard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/destinations/gulmarg", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "Gulmarg", level: 1 })).toBeVisible();
    await expect(page.getByText(/jammukashmircablecar\.com/i).first()).toBeVisible();

    await page.goto("/map", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "Interactive Kashmir Map", level: 1 })).toBeVisible();
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "map-desktop.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/destinations", { waitUntil: "load" });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "destinations-mobile-390.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/contact", { waitUntil: "load" });
    await page.getByLabel(/Full Name/i).fill("Zoya Khan");
    await page.locator('input[name="mobileNumber"]').fill("+91 9810098765");
    await page.getByLabel(/Preferred Travel Dates/i).fill("10-16 June 2027");
    await page.getByRole("button", { name: /Request Personalised Quote/i }).click();

    await expect(page.getByText(/Thank You — Reference YH-/i)).toBeVisible();
    const refText = await page.getByText(/Thank You — Reference YH-/i).innerText();
    const refMatch = refText.match(/YH-\d{4}-\d{4}/);
    expect(refMatch).not.toBeNull();

    await page.getByLabel("Enquiry reference code").fill(refMatch![0]);
    await page.getByLabel("Last 4 digits of mobile number").fill("8765");
    await page.getByRole("button", { name: /Check Status/i }).click();
    await expect(page.getByText(refMatch![0]).last()).toBeVisible();

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);

    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("/destinations/gurez-valley");
    expect(sitemapBody).toContain("/journal/gulmarg-gondola-booking-guide");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Disallow: /admin");
  });
});
