# Deployment & Static Hosting Guide — Yaari Holidays

## 1. Static Export Architecture (`output: "export"`)
This website is **100% statically exported** into `/out` during `npm run build` with:
- Zero server-side database connections
- Zero email servers or SMTP credentials
- Zero API routes or Node.js runtime requirements

Customer conversions occur directly via **Phone (`tel:`)**, **WhatsApp Enquiry Builder**, **Google Maps Directions**, and **Client-Side PDF Downloads**.

---

## 2. Free & Commercial-Permitting Static Hosting Options

Because the website is a commercial travel agency storefront, choose hosting whose terms explicitly permit commercial business sites:

### Option A: Cloudflare Pages (Recommended Free Commercial Static Host)
- **Commercial Use:** Permitted on the Free plan.
- **Setup:**
  1. Connect GitHub repository `SaqibAhmadBhat/yaariholidays` (`main`).
  2. Build command: `npm run build`
  3. Build output directory: `out`
  4. Security & cache headers in `public/_headers` apply automatically.
  5. Optional environment variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GA4_MEASUREMENT_ID`.

### Option B: GitHub Pages
- **Commercial Use:** Standard static business showcase sites are widely hosted via GitHub Actions `actions/upload-pages-artifact` from `./out` (verify GitHub Terms for your exact usage).

### Option C: AWS S3 + CloudFront / Azure Static Web Apps (Free Tier) / Vercel Pro
- Upload the generated `./out` folder directly to any CDN-backed object store or deploy on **Vercel Pro** (note: Vercel **Hobby** is strictly non-commercial and should not be used for a commercial agency).

---

## 3. Pre-Launch Checklist
1. Set `NEXT_PUBLIC_SITE_URL` to your verified domain.
2. Confirm `NEXT_PUBLIC_WHATSAPP_NUMBER` once official WhatsApp Business ownership is verified.
3. Submit `/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
