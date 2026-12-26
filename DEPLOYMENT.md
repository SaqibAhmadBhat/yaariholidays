# Deployment Guide — Yaari Holidays

## Hosting Eligibility Note (Vercel)
The currently connected Vercel team (`saqib-ahmad-bhats-projects`) is on the **Hobby** plan. Vercel's Hobby plan is strictly for non-commercial personal projects and must not be used for a commercial travel agency website.

Do **not** deploy a commercial production storefront onto a Hobby team. Instead:

### Option A: Commercial Vercel Pro Deployment (Recommended)
1. Upgrade or select a **Vercel Pro** team inside the Vercel Dashboard (`https://vercel.com/dashboard`).
2. Import the GitHub repository `https://github.com/SaqibAhmadBhat/yaariholidays` (production branch: `main`).
3. Configure Environment Variables in **Project Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `ADMIN_NOTIFICATION_EMAIL`
   - `NEXT_PUBLIC_CONFIRMED_WHATSAPP_NUMBER` (optional, only if confirmed)
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID` (optional)
4. Trigger deployment from `main` (Vercel builds automatically via Git integration).
5. Attach the custom domain (e.g. `yaariholidays.in` / `www.yaariholidays.in`) and verify HTTPS + `/sitemap.xml` + `/robots.txt`.

### Option B: Post-Deployment Verification Checklist
- Verify `GET /api/enquiries` and `POST /api/enquiries` against live Supabase & Resend.
- Confirm `/admin/login` signs in an Owner user created in Supabase Auth + `staff_profiles`.
- Submit `/sitemap.xml` inside Google Search Console and Bing Webmaster Tools.
