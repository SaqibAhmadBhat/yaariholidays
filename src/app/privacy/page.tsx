import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Yaari Holidays handles customer enquiry data and privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 max-w-3xl space-y-6">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]} />
      <h1 className="text-3xl sm:text-4xl font-serif text-ink-slate">Privacy Policy</h1>
      <p className="text-xs text-muted-slate">Last updated: December 26, 2026</p>
      <div className="space-y-4 text-sm sm:text-base text-muted-slate leading-relaxed">
        <p>
          <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.address.full}) respects the privacy of every traveller visiting our website and requesting travel quotations.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">1. Information We Collect</h2>
        <p>
          When you submit an enquiry form, we collect only the details you choose to provide—such as your name, mobile number, optional email address, travel dates, group size, and trip preferences—solely to prepare your quotation and coordinate your Kashmir travel inquiry.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">2. Local Shortlists &amp; Cookies</h2>
        <p>
          Saved trips, package comparisons, and custom Smart Trip Planner drafts are stored locally in your browser&apos;s storage for your convenience. Administrative staff sessions use secure HTTP-only cookies.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">3. Data Sharing &amp; Deletion Requests</h2>
        <p>
          We never sell personal customer contact details to third-party marketing lists. Customer records are shared only with confirmed accommodation or ground transport partners necessary to fulfil a booked itinerary. To update or remove an enquiry record, contact {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone}) or {BUSINESS_INFO.salesManager.name} ({BUSINESS_INFO.salesManager.phones[0]}).
        </p>
      </div>
    </div>
  );
}
