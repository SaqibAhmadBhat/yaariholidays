# Content Management Guide (Zero-Database Architecture) — Yaari Holidays

This website uses a static-first TypeScript content architecture inside `src/data/` so you can update packages, destinations, contacts, photos, SEO metadata, and articles cleanly without maintaining any database or admin server.

---

## 1. File Map (`src/data/`)

| File | What It Controls |
|---|---|
| `src/data/business.ts` | Company name, Founder (`Mr. Ashiq Hussain`), Sales Manager (`Mr. Ruhaan Nazir Bhat`), phone numbers, Humhama address, Google Maps pin, and central WhatsApp configuration |
| `src/data/packages.ts` | All 12 holiday categories and suggested tour packages (3D/2N to 10D/9N) |
| `src/data/destinations.ts` | All 18 Kashmir destination guides (coordinates, altitude, seasonal notes, permits, FAQs) |
| `src/data/services.ts` | Travel services and dedicated `/services/[slug]` pages |
| `src/data/experiences.ts` | Curated Kashmir experiences shown on `/experiences` |
| `src/data/articles.ts` | All 15 Travel Journal guides shown on `/journal` and `/journal/[slug]` |
| `src/data/seasonal-guide.ts` | Four Seasons of Kashmir interactive homepage guide |
| `src/data/itineraries.ts` | Seasonal pass closure rules and interest guidance used by the Smart Trip Planner |
| `src/data/faqs.ts` | Homepage and Package FAQs (rendered visibly and mirrored in `FAQPage` JSON-LD) |
| `src/data/rates.ts` | Indicative Kashmir market budget ranges, cab/coach categories, Jammu pickup/drop & union rules shown on `/packages` and `/services` |
| `src/data/translations.ts` | 20-language UI switcher dictionary (12 Indian including RTL Urdu + 8 international including RTL Arabic) |
| `src/data/seo.ts` | Canonical site URL defaults and all JSON-LD structured data builders |
| `src/data/navigation.ts` | Primary navigation bar, mega-menu destination groups, and footer legal links |

---

## 2. Common Content Tasks

### How to Configure the Official WhatsApp Number
1. Open `.env.local` (or hosting environment variables) and set:
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=919797525630
   ```
   *(Digits with country code, no `+` or spaces.)*
2. Or edit the fallback string in `src/data/business.ts` inside `BUSINESS_INFO.whatsapp.number`.
3. Rebuild (`npm run build`). Once set, the Floating WhatsApp button, Sticky Mobile Contact Bar, Package Action Bars, and Enquiry Preview open `https://wa.me/...` directly with pre-filled messages.

### How to Change Contact Numbers or Address
Edit `BUSINESS_INFO` in `src/data/business.ts`. Every header utility bar, footer, contact page, PDF generator, and JSON-LD `ContactPoint` updates automatically on rebuild.

### How to Add or Edit Tour Packages
Edit `TOUR_PACKAGES` in `src/data/packages.ts` following the `TourPackage` interface in `src/types/index.ts`.
- Keep `"Request a personalised quote"` (from `BUSINESS_INFO.priceDisclaimer`) unless official published tariffs are added.
- Rebuilt static pages and `/sitemap.xml` pick up new package slugs automatically.

### How to Add a Destination
Append a `Destination` object to `DESTINATIONS` in `src/data/destinations.ts`, save an optimized `.webp` photo in `public/images/destinations/<slug>.webp`, log its license in `ASSET_CREDITS.md`, and optionally add its planning metadata in `src/lib/planner.ts`.

### How to Update Photography
Store WebP images (`1000px` wide for cards, `1400px` wide for heroes) inside `public/images/`, update the corresponding `image` path in `src/data/`, and record attribution in `ASSET_CREDITS.md`.

### How to Add Travel Journal Articles
Append a `JournalArticle` entry to `JOURNAL_ARTICLES` in `src/data/articles.ts` with `publishedAt` and `reviewedAt` ISO dates (`YYYY-MM-DD`). `src/app/sitemap.ts` reads `reviewedAt` automatically.

### How to Update SEO Metadata & Production Domain
- Set `NEXT_PUBLIC_SITE_URL=https://your-final-domain.com` in `.env` / hosting settings.
- Edit `SEO_DEFAULTS` and JSON-LD schema builders in `src/data/seo.ts`.
