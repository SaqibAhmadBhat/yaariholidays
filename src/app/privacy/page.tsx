import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Yaari Holidays handles website privacy and direct WhatsApp/phone enquiries.",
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
          <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.address.full}) operates a static, privacy-respecting travel website with no customer accounts, no third-party ad trackers, and no server-side enquiry database.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">1. Direct WhatsApp &amp; Phone Enquiries</h2>
        <p>
          Our WhatsApp Enquiry Builder validates your trip preferences solely inside your own browser to format a message for your review. Personal enquiry details entered into the form are never stored in browser <code>localStorage</code>, analytics tools, or external databases.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">2. Optional Saved Shortlists</h2>
        <p>
          If you choose to bookmark packages, compare itineraries, or save a custom Smart Trip Planner route, those non-personal trip preferences are stored locally in your browser&apos;s storage and can be cleared anytime.
        </p>
        <h2 className="font-serif text-xl text-ink-slate pt-2">3. Contact for Questions</h2>
        <p>
          For any privacy questions or booking updates, contact {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone}) or {BUSINESS_INFO.salesManager.name} ({BUSINESS_INFO.salesManager.phones[0]}).
        </p>
      </div>
    </div>
  );
}
