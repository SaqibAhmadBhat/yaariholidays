import type { MetadataRoute } from "next";
import { BUSINESS_INFO, SITE_URL } from "@/data/business";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { TRAVEL_SERVICES } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseModified = new Date(BUSINESS_INFO.lastUpdated);

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/packages", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/destinations", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/plan-my-trip", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/map", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/experiences", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/journal", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cancellation-refund", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: baseModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${SITE_URL}/destinations/${dest.slug}`,
    lastModified: baseModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const packageRoutes = TOUR_PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified: baseModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const serviceRoutes = TRAVEL_SERVICES.map((svc) => ({
    url: `${SITE_URL}/services/${svc.slug}`,
    lastModified: baseModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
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
    ...serviceRoutes,
    ...journalRoutes,
  ];
}
