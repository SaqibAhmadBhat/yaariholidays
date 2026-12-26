# Security & Privacy Architecture — Yaari Holidays

## 1. HTTP Security Headers (`next.config.ts`)
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Frame-Options`: `SAMEORIGIN`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: restricts camera, microphone, FLoC
- `Content-Security-Policy`: restricts script/style/img/connect/frame origins explicitly (`self`, Supabase, MapLibre OpenStreetMap tiles, Google Maps embeds)
- `poweredByHeader: false`

## 2. Input Validation, Spam & Abuse Protection
- **Zod Schema Validation** on both client (`react-hook-form` + `zodResolver`) and server (`/api/enquiries` and `/api/admin/enquiries`).
- **Honeypot Field** rejects automated bot submissions silently.
- **Sliding-Window Rate Limiting** (`src/lib/rate-limit.ts`) caps submissions per client IP (8 requests per 10 minutes, returning HTTP `429` with `retryAfterSeconds`).
- **Duplicate Enquiry Prevention** computes SHA-256 fingerprint of normalized mobile number + travel dates + selected package within a 15-minute window (HTTP `409`).
- **HTML Output Escaping** in transactional emails (`src/lib/email.ts`) prevents HTML injection.

## 3. Authentication, Least Privilege & Secrets
- **No hardcoded default admin credentials** anywhere in source code or migrations.
- **Supabase Auth + RBAC (`src/lib/auth.ts`)** verifies session cookies server-side and checks `staff_profiles.role` (`owner`, `sales_manager`, `staff`, `content_editor`).
- **Row Level Security** prevents public client queries from reading customer enquiries, quotations, bookings, or audit logs.
- **Data Minimization:** Enquiry status lookup (`GET /api/enquiries`) requires both `reference` and `phoneLast4` and returns only non-sensitive stage metadata (`reference`, `stage`, `travelDates`, `selectedPackage`).
- **Environment Protection:** `.gitignore` excludes `.env*` while keeping `.env.example` tracked; `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` remain strictly server-only.

## 4. Backup & Recovery Guidance
1. Enable **Point-in-Time Recovery (PITR)** or daily automated backups inside Supabase Project Settings -> Database -> Backups.
2. Export schema migrations (`supabase/migrations/`) and keep all changes versioned in Git.
3. Rotate `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` immediately if team membership changes.
