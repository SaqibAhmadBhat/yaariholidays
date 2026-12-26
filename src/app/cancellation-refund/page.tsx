import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: "Quotation-specific cancellation and refund guidance from Yaari Holidays Srinagar.",
  alternates: { canonical: "/cancellation-refund" },
};

export default function CancellationRefundPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 max-w-3xl space-y-6">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Cancellation & Refund", path: "/cancellation-refund" },
        ]}
      />
      <h1 className="text-3xl sm:text-4xl font-serif text-ink-slate">
        Cancellation &amp; Refund Guidance
      </h1>
      <p className="text-xs text-muted-slate">Last updated: December 26, 2026</p>
      <div className="space-y-4 text-sm sm:text-base text-muted-slate leading-relaxed">
        <p>
          Because every Kashmir itinerary involves distinct hotels, heritage houseboats, and peak-season inventory across Srinagar, Gulmarg, and Pahalgam, exact cancellation slabs and refund timelines are specified transparently in writing on each individual booking quotation issued by <strong>{BUSINESS_INFO.name}</strong> prior to deposit payment.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">1. Written Policy Per Booking</h2>
        <p>
          Before confirming any advance payment, guests receive hotel-specific and season-specific cancellation deadlines directly on their quotation document.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">2. Weather or Highway Disruptions</h2>
        <p>
          In the event of verified highway closures, severe snow advisories, or flight cancellations, our Srinagar desk works directly with partner properties and transport providers to arrange rescheduling or pass along recoverable supplier refunds wherever permitted by property policy.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">3. Contact for Amendments</h2>
        <p>
          To request date modifications or cancellations for a confirmed booking, contact {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone}) or {BUSINESS_INFO.salesManager.name} ({BUSINESS_INFO.salesManager.phones[0]}) with your booking reference.
        </p>
      </div>
    </div>
  );
}
