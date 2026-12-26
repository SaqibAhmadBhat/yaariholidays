# Performance & Core Web Vitals Report — Yaari Holidays

**Verified Date:** December 26, 2026
**Architecture:** Pure Static Export (`output: "export"` -> `out/`, 73 static/SSG routes)
**Audit Environment:** Static `out/` server (`scripts/serve-static.mjs` with gzip compression) + Headless Google Chrome Lighthouse

---

## 1. Lighthouse Scores Across 4 Representative Routes

| Page | Mode | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` (Homepage) | Mobile | **98** | **100** | **100** | **100** | 2.4 s | 0 | 20 ms |
| `/` (Homepage) | Desktop | **100** | **100** | **100** | **100** | 0.5 s | 0 | 0 ms |
| `/packages/classic-srinagar-gulmarg-escape` | Mobile | **97** | **100** | **100** | **100** | 2.6 s | 0 | 20 ms |
| `/packages/classic-srinagar-gulmarg-escape` | Desktop | **100** | **100** | **100** | **100** | 0.5 s | 0 | 0 ms |
| `/destinations/gulmarg` | Mobile | **100** | **100** | **100** | **100** | 1.9 s | 0 | 20 ms |
| `/destinations/gulmarg` | Desktop | **100** | **100** | **100** | **100** | 0.4 s | 0 | 0 ms |
| `/plan-my-trip` | Mobile | **100** | **100** | **100** | **100** | 0.9 s | 0 | 10 ms |
| `/plan-my-trip` | Desktop | **100** | **100** | **100** | **100** | 0.3 s | 0.015 | 0 ms |

---

## 2. Key Performance Optimisations Implemented

1. **Pure Static Export (`output: "export"`):** Pre-renders all 73 HTML pages, sitemap, and robots.txt at build time with zero cold-start backend latency.
2. **Responsive Static WebP Loader (`src/lib/image-loader.ts`):** Every Kashmir photo has both full desktop (`1000px`/`1400px`) and lightweight `640px` mobile (`-sm.webp`, ~20–45KB) variants served automatically without a server image proxy.
3. **Hero Slide Mounting Optimization:** Only the primary LCP slide (`fetchPriority="high"`) renders on SSR; subsequent slides preload lazily on the client rather than competing for initial mobile bandwidth.
4. **Viewport-Triggered MapLibre Lazy Loading:** Both `maplibre-gl` JS and `maplibre-gl.css` are dynamically imported inside an `IntersectionObserver` (`rootMargin: "250px"`), eliminating render-blocking map CSS and reducing Mobile TBT from `660 ms` to `20 ms`.
5. **Zero-CLS Planner Skeleton:** Added a fixed-height (`min-h-[540px]`) `<Suspense>` fallback on `/plan-my-trip`, bringing Mobile CLS from `0.309` down to `0`.
6. **Self-Hosted Optimized Typography:** `Lora` and `DM Sans` via `next/font/google` bundled cleanly with `font-display: swap`.
