import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactBar } from "@/components/layout/FloatingContactBar";
import { SavedTripsProvider } from "@/components/providers/SavedTripsProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildTravelAgencySchema, buildWebSiteSchema, SEO_DEFAULTS } from "@/data/seo";
import { BUSINESS_INFO, SITE_URL } from "@/data/business";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_DEFAULTS.defaultTitle,
    template: "%s | Yaari Holidays",
  },
  description: SEO_DEFAULTS.defaultDescription,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BUSINESS_INFO.name,
    title: "Yaari Holidays | Kashmir, Your Way.",
    description:
      "Local Srinagar travel agency near Srinagar Airport offering curated Kashmir family, honeymoon, and offbeat valley itineraries.",
    images: [
      {
        url: SEO_DEFAULTS.defaultOgImage,
        width: 1400,
        height: 787,
        alt: "Char Chinar and calm waters on Dal Lake, Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaari Holidays | Kashmir, Your Way.",
    description:
      "Local Srinagar travel agency offering tailored Kashmir holiday packages, houseboats, and transparent itinerary planning.",
    images: [SEO_DEFAULTS.defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-snow-white text-ink-slate">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-royal-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-snow-white"
        >
          Skip to main content
        </a>
        <JsonLd data={buildTravelAgencySchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <SavedTripsProvider>
          <LanguageProvider>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingContactBar />
          </LanguageProvider>
        </SavedTripsProvider>
      </body>
    </html>
  );
}
