import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "General planning and itinerary terms for Yaari Holidays.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 max-w-3xl space-y-6">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms & Conditions", path: "/terms" }]} />
      <h1 className="text-3xl sm:text-4xl font-serif text-ink-slate">Terms &amp; Conditions</h1>
      <p className="text-xs text-muted-slate">Last updated: December 26, 2026</p>
      <div className="space-y-4 text-sm sm:text-base text-muted-slate leading-relaxed">
        <p>
          Itineraries presented on this website are suggested travel blueprints and remain subject to written confirmation, hotel room availability, and seasonal mountain road conditions at the time of booking with <strong>{BUSINESS_INFO.name}</strong>.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">1. Quotations &amp; Confirmations</h2>
        <p>
          No automated binding bookings or online card payments are processed through this website. Final pricing, hotel categories, meal plans, and vehicle inclusions are provided individually in a written quotation from our Srinagar office.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">2. Regional Rules, Weather &amp; Permits</h2>
        <p>
          Mountain weather, snowfall, road clearances (including Razdan Pass for Gurez and winter snow chains from Tangmarg to Gulmarg), local taxi union regulations (such as Pahalgam Aru/Betaab union cabs), and government wildlife or border permits operate under local authorities and cannot be overridden by any tour operator.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">3. Third-Party Ticketed Attractions</h2>
        <p>
          Attractions such as the Gulmarg Gondola are operated exclusively by official bodies (JKCCC) and remain subject to official ticketing terms, wind safety pauses, and scheduled maintenance closures.
        </p>
      </div>
    </div>
  );
}
