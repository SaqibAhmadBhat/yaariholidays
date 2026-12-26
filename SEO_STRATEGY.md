# SEO & Local Search Strategy — Yaari Holidays

**Prepared:** December 26, 2026
**Target Market:** Primary — Kashmir tourism; Secondary — Domestic India & International travellers
**Head Office:** Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021, India (`34.032953, 74.741196`)

---

## 1. Keyword Architecture & Topic Clusters

| Core Keyword Theme | Primary Landing Target | Supporting Topic Cluster |
|---|---|---|
| Kashmir tour packages / Kashmir trip packages | `/packages` | 8 dedicated package pages (3D/2N to 10D/9N) |
| Kashmir travel agency / Travel agency in Srinagar | `/` & `/about` | `/contact`, Humhama office schema |
| Kashmir honeymoon packages | `/packages?category=Honeymoon` | `/packages/romantic-nigeen-pahalgam-honeymoon`, `/journal/kashmir-honeymoon-guide` |
| Kashmir family tour packages | `/packages?category=Family` | `/packages/grand-kashmir-family-signature`, `/journal/kashmir-family-travel-guide` |
| Gulmarg tour packages & Gondola | `/destinations/gulmarg` | `/journal/gulmarg-gondola-booking-guide`, `/destinations/tangmarg` |
| Pahalgam tour packages | `/destinations/pahalgam` | `/destinations/aru-valley`, `/destinations/betaab-valley`, `/journal/kashmir-local-transportation-guide` |
| Srinagar tour packages & Sightseeing | `/destinations/srinagar` | `/destinations/dal-lake`, `/destinations/nigeen-lake`, `/destinations/mughal-gardens`, `/journal/places-to-visit-in-srinagar` |
| Kashmir itinerary (5 days / 7 days) | `/journal/kashmir-itinerary-for-five-days` | `/journal/kashmir-itinerary-for-seven-days`, `/plan-my-trip` |
| Kashmir cab services / local transport | `/services` | `/journal/kashmir-local-transportation-guide` |
| Kashmir travel planner | `/plan-my-trip` | `/map`, `/saved-trips`, `/compare` |

---

## 2. Technical SEO & Structured Data Implemented

- **Rendering & Metadata:** Server-rendered and statically pre-rendered Next.js App Router pages (`generateStaticParams` across all 18 destinations, all packages, and all 15 journal articles), unique `<title>`, meta descriptions, canonical URLs, Open Graph, and Twitter cards.
- **Crawl & Indexation:** `/sitemap.xml` (`src/app/sitemap.ts`) covering all public pages, `/robots.txt` (`src/app/robots.txt`) disallowing `/admin` and `/api/*`, custom `not-found.tsx`.
- **JSON-LD Structured Data:**
  - `TravelAgency` + `LocalBusiness` (`PostalAddress`, `GeoCoordinates` `34.032953, 74.741196`, `ContactPoint` for Ashiq Hussain and Ruhaan Nazir Bhat)
  - `WebSite` with `SearchAction`
  - `BreadcrumbList` on inner pages
  - `TouristDestination` on all 18 destination guides
  - `TouristTrip` on all tour package pages
  - `Article` on all 15 Travel Journal guides
  - `FAQPage` strictly matching visible FAQ accordions
- **Sitelinks Readiness:** Clear top-level navigation (`Kashmir Packages`, `Destinations`, `Experiences`, `Services`, `Travel Guide`, `About Us`, `Contact`, `Plan My Trip`), descriptive headings, and clean semantic URLs. *(Note: Google sitelinks and search rankings depend on Google indexing and search demand and are never guaranteed.)*

---

## 3. Local SEO Action Plan (Srinagar & Humhama)

1. **Google Business Profile (GBP) Optimisation:**
   - Ensure exact NAP consistency across GBP, website footer, and directories:
     - Name: `Yaari Holidays`
     - Address: `Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021, India`
     - Primary Phone: `+91 9797525630` | Sales: `+91 8899336617`, `+91 9149472642` | Landline: `+91 1951 457824`
     - Pin: `34.032953, 74.741196` (`https://maps.app.goo.gl/w1RWxrLwfribBH4f7`)
   - Set primary category to *Travel Agency* and secondary categories to *Tour Operator* / *Sightseeing Tour Agency*.
   - Upload verified original office, houseboat, and valley photography weekly (never stock spam).
2. **Authentic Review Collection:**
   - Share your GBP review link with guests only after completed trips; never buy or fabricate reviews.
   - Reply promptly to every genuine review citing the route/season travelled.
   - Once verified reviews are collected, publish approved entries via the Admin Dashboard (`reviews.verified = true AND published = true`).
3. **Search Console & Analytics Setup:**
   - Verify the production domain in **Google Search Console** and **Bing Webmaster Tools**; submit `/sitemap.xml`.
   - Configure `NEXT_PUBLIC_GA4_MEASUREMENT_ID` for **Google Analytics 4** tracking of enquiry completions and Smart Trip Planner funnels.
4. **Ethical Citations & Partnerships:**
   - Ensure consistent listing on Jammu & Kashmir Tourism official directories (with confirmed registration number), Justdial, TripAdvisor, and regional hospitality partner sites.

---

## 4. 90-Day Organic SEO & Content Calendar

### Days 1–30: Technical Foundation & Seasonal Spring/Summer Indexing
- **Week 1:** Verify Search Console, Bing Webmaster Tools, GA4, and GBP NAP alignment.
- **Week 2:** Publish original Humhama office + Dal/Nigeen photography updates on GBP; verify structured data via Rich Results Test.
- **Week 3:** Expand internal cross-links between `Best Time to Visit Kashmir`, `Srinagar`, `Mughal Gardens`, and `Indira Gandhi Tulip Garden` seasonal notes.
- **Week 4:** Publish real-world Srinagar Airport (SXR) arrival timing & postpaid SIM tips snippet across `Srinagar` and `Contact` pages.

### Days 31–60: High-Intent Commercial & Logistical Authority
- **Week 5:** Promote `Gulmarg Gondola Booking Guide` & `Kashmir Local Transportation Guide` targeting high-intent planning queries (JKCCC Phase 1/2 + Pahalgam ABC union cabs).
- **Week 6:** Feature `Houseboat vs Hotel in Kashmir` and `Nigeen Lake` guide for honeymoon searchers.
- **Week 7:** Update `Gurez Valley` and `Bangus Valley` seasonal opening advisories ahead of summer Razdan Pass clearance.
- **Week 8:** Audit Search Console query impressions; refine meta titles/descriptions on top 10 impressions pages.

### Days 61–90: Offbeat Clusters, Autumn/Winter Prep & Ethical PR
- **Week 9:** Publish fresh original photo essay updates for `Doodhpathri`, `Yusmarg`, and `Aharbal Waterfall`.
- **Week 10:** Refresh `Winter Travel in Kashmir` and `Tangmarg / Drung` snow-chain advisories ahead of winter bookings.
- **Week 11:** Partner with verified local houseboat owners and Kashmiri artisan cooperatives for reciprocal editorial mentions.
- **Week 12:** Review 90-day Search Console clicks, Core Web Vitals field data, and enquiry conversion rates by landing page.
