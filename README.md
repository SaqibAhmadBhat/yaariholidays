# Yaari Holidays — Official Kashmir Travel Platform

A fast, static-first, SEO-focused commercial travel agency website built for **Yaari Holidays** (Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021).

## Architecture Overview
- **Zero Database / Zero Email / Zero Paid APIs:** Pure static Next.js App Router (`output: "export"`) powered by strongly typed local data modules in `src/data/`.
- **WhatsApp-First & Direct-Call Conversions:** Local validated enquiry builder generates formatted WhatsApp messages for review before sending, paired with sticky mobile call/WhatsApp actions, floating enquiry CTA, and one-tap copy fallback.
- **18 Destination Guides & Interactive Map:** Verified altitudes, distances, Gondola/union cab advisories, MapLibre GL JS discovery map, and Google Maps directions (`34.032953, 74.741196`).
- **Smart Trip Planner & Package Catalog:** 10-step deterministic route planner (edit days, add/remove stops, reorder activities, compare +1 day alternatives, export PDF) and filterable Kashmir tour packages across 12 categories and 3–10 day durations.
- **15-Article Travel Journal & Structured Data:** Comprehensive JSON-LD (`TravelAgency`, `Organization`, `WebSite`, `WebPage`, `TouristDestination`, `TouristTrip`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`).

## Documentation Index
- [CONTENT_MANAGEMENT.md](CONTENT_MANAGEMENT.md) — How to edit packages, destinations, contacts, WhatsApp, and SEO without a database
- [DEPLOYMENT.md](DEPLOYMENT.md) — Static export hosting options (Cloudflare Pages, GitHub Pages, Vercel Pro)
- [SEO_STRATEGY.md](SEO_STRATEGY.md) — Keyword research, Local SEO plan & 90-day growth roadmap
- [COMPETITOR_ANALYSIS.md](COMPETITOR_ANALYSIS.md) — International & regional Kashmir agency audit
- [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) — Lighthouse & Core Web Vitals verification
- [TEST_REPORT.md](TEST_REPORT.md) — Automated unit, E2E, multi-viewport & link-check verification
- [ASSET_CREDITS.md](ASSET_CREDITS.md) — Complete attribution & licensing log for all WebP photography
