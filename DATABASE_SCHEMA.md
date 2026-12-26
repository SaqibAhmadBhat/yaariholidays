# Database Schema Documentation — Yaari Holidays

**Database Engine:** PostgreSQL (Supabase)
**Migrations:**
- `supabase/migrations/001_initial_schema.sql`
- `supabase/migrations/002_seed_reference_data.sql`

---

## Tables Overview

| Table | Purpose | Public Read | Staff Write Roles |
|---|---|---|---|
| `staff_profiles` | Links `auth.users` to CRM roles (`owner`, `sales_manager`, `staff`, `content_editor`) | No | `owner` |
| `business_settings` | Official NAP, coordinates, optional verified email/WhatsApp/registration | Yes | `owner` |
| `destinations` | 18 Kashmir destinations (coordinates, altitude, permits, seasonal notes) | Published only | `owner`, `sales_manager`, `content_editor` |
| `tour_packages` | Tour packages, route stops, day-by-day JSON itinerary, inclusions | Published only | `owner`, `sales_manager`, `content_editor` |
| `hotels` | Partner hotels/houseboats directory with central-heating flags | No | `owner`, `sales_manager`, `staff` |
| `vehicles` | Fleet inventory (Sedan, Innova/Crysta, Tempo Traveller, 4x4 capability) | No | `owner`, `sales_manager`, `staff` |
| `enquiries` | Customer leads, `YH-YYYY-XXXX` ref, 7 CRM stages, follow-ups, fingerprint | No (Server API lookup by ref+last4 only) | `owner`, `sales_manager`, `staff` |
| `quotations` | Formal customer quotations & cancellation terms linked to enquiries | No | `owner`, `sales_manager`, `staff` |
| `bookings` | Confirmed itineraries linked to hotel & vehicle allocations | No | `owner`, `sales_manager`, `staff` |
| `journal_posts` | Travel Journal articles with review dates | Published only | `owner`, `content_editor` |
| `gallery_items` | Curated Kashmir photography with license & attribution | Published only | `owner`, `content_editor` |
| `reviews` | Customer testimonials shown **only** when `verified = true AND published = true` | Verified & published only | `owner`, `sales_manager` |
| `seo_metadata` | Per-route custom title, description, canonical overrides | Yes | `owner`, `content_editor` |
| `audit_logs` | Immutable trail of administrative mutations | No | `owner`, `sales_manager` read; staff insert |

---

## Row Level Security (RLS)

Every table in `public` has `ENABLE ROW LEVEL SECURITY`. Access checks delegate to `public.get_staff_role()`, a `SECURITY DEFINER` function querying `staff_profiles` for `auth.uid()` where `active = true`. Customer PII tables (`enquiries`, `quotations`, `bookings`, `staff_profiles`, `audit_logs`) have **zero** public anonymous `SELECT` policies.
