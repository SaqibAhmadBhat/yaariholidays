import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { JOURNAL_ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-26");

  const staticRoutes = [
    "",
    "/packages",
    "/destinations",
    "/plan-my-trip",
    "/map",
    "/experiences",
    "/services",
    "/journal",
    "/about",
    "/contact",
    "/saved-trips",
    "/compare",
    "/privacy",
    "/terms",
    "/cancellation-refund",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1.0 : 0.8,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${SITE_URL}/destinations/${dest.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const packageRoutes = TOUR_PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((art) => ({
    url: `${SITE_URL}/journal/${art.slug}`,
    lastModified: new Date(art.reviewedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...destinationRoutes,
    ...packageRoutes,
    ...journalRoutes,
  ];
}
