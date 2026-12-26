# Local Setup Guide — Yaari Holidays

## Prerequisites
- Node.js 20+ (tested on Node v22.23.3)
- npm 10+
- Optional for full backend persistence & CRM: Supabase project + Resend account

## 1. Install Dependencies
```bash
npm install
```

## 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Key variables:
- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (e.g. `https://yaariholidays.in`)
- `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase project keys
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only service key for enquiry inserts
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL`: For admin email alerts
- `NEXT_PUBLIC_CONFIRMED_WHATSAPP_NUMBER`: Set only with a confirmed WhatsApp Business number (digits with country code)

## 3. Apply Database Migrations
In your Supabase SQL Editor (or via `supabase db push`):
1. Execute `supabase/migrations/001_initial_schema.sql`
2. Execute `supabase/migrations/002_seed_reference_data.sql`
3. Create staff users in **Supabase Auth -> Users**, then insert matching rows into `public.staff_profiles` with their assigned role (`owner`, `sales_manager`, `staff`, or `content_editor`).

## 4. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.

## 5. Run Verification Commands
```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run test:e2e
```
