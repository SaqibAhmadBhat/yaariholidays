"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  FileText,
  Hotel,
  Car,
  BookOpen,
  Settings,
  Shield,
  LogOut,
  Download,
} from "lucide-react";
import type { AdminRole, EnquiryStage } from "@/types";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { BUSINESS_INFO } from "@/data/business";
import { TOUR_PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";

interface EnquiryRow {
  id: string;
  reference_code: string;
  customer_name: string;
  mobile_number: string;
  travel_dates: string;
  travellers_count: string;
  selected_package: string | null;
  stage: EnquiryStage;
  follow_up_at: string | null;
  internal_notes: string | null;
  created_at: string;
}

const STAGES: EnquiryStage[] = [
  "New",
  "Contacted",
  "Quotation Sent",
  "Follow-up",
  "Confirmed",
  "Completed",
  "Cancelled",
];

export function AdminDashboardClient({
  staffName,
  staffRole,
  initialEnquiries,
  allowedModules,
}: {
  staffName: string;
  staffRole: AdminRole;
  initialEnquiries: EnquiryRow[];
  allowedModules: string[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("enquiries");
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>(initialEnquiries);
  const [stageFilter, setStageFilter] = useState<string>("All");
  const [savingId, setSavingId] = useState<string | null>(null);

  // Quotation PDF Generator state
  const [quoteCustomer, setQuoteCustomer] = useState("");
  const [quotePackage, setQuotePackage] = useState(TOUR_PACKAGES[0]?.title || "");
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteNotes, setQuoteNotes] = useState("");

  const handleStageChange = async (id: string, stage: EnquiryStage) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, stage }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, stage } : row))
        );
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleGenerateQuotationPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(20, 56, 124);
    doc.text(`${BUSINESS_INFO.name} — Official Travel Quotation`, 44, 56);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(82, 96, 113);
    doc.text(BUSINESS_INFO.address.full, 44, 74);
    doc.text(
      `Contacts: ${BUSINESS_INFO.founder.name} (${BUSINESS_INFO.founder.phone}) | ${BUSINESS_INFO.salesManager.name} (${BUSINESS_INFO.salesManager.phones[0]})`,
      44,
      89
    );

    doc.setTextColor(28, 36, 48);
    doc.setFontSize(12);
    doc.text(`Prepared For: ${quoteCustomer || "Valued Guest"}`, 44, 130);
    doc.text(`Itinerary: ${quotePackage}`, 44, 150);
    doc.text(
      `Quoted Amount: ${quoteAmount ? `INR ${quoteAmount}` : "To be confirmed"}`,
      44,
      170
    );
    const notesLines = doc.splitTextToSize(
      `Inclusions & Notes: ${quoteNotes || "As per confirmed schedule."}`,
      500
    );
    doc.text(notesLines, 44, 200);
    doc.save(`yaari-quotation-${Date.now()}.pdf`);
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const filteredEnquiries =
    stageFilter === "All"
      ? enquiries
      : enquiries.filter((e) => e.stage === stageFilter);

  const navItems = [
    { id: "enquiries", label: "Enquiries & Follow-ups", icon: ClipboardList },
    { id: "quotations", label: "Quotation PDF Builder", icon: FileText },
    { id: "packages", label: "Packages & Destinations", icon: BookOpen },
    { id: "hotels", label: "Hotels & Vehicles", icon: Hotel },
    { id: "settings", label: "Business & SEO Settings", icon: Settings },
    { id: "staff", label: "Permissions & Audit", icon: Shield },
  ].filter((item) => allowedModules.includes(item.id) || item.id === "enquiries");

  return (
    <div className="editorial-container py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
            Role: {staffRole.replace("_", " ")}
          </p>
          <h1 className="text-3xl font-serif text-ink-slate">
            Welcome, {staffName}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-ivory px-4 py-2 text-xs font-semibold text-ink-slate hover:border-logo-crimson"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-hairline bg-snow-white p-4">
          <p className="text-xs text-muted-slate">Total Enquiries</p>
          <p className="font-serif text-2xl text-ink-slate mt-1">{enquiries.length}</p>
        </div>
        <div className="rounded-xl border border-hairline bg-snow-white p-4">
          <p className="text-xs text-muted-slate">New / Uncontacted</p>
          <p className="font-serif text-2xl text-logo-crimson mt-1">
            {enquiries.filter((e) => e.stage === "New").length}
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-snow-white p-4">
          <p className="text-xs text-muted-slate">Confirmed Bookings</p>
          <p className="font-serif text-2xl text-chinar-green mt-1">
            {enquiries.filter((e) => e.stage === "Confirmed").length}
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-snow-white p-4">
          <p className="text-xs text-muted-slate">Published Catalog</p>
          <p className="font-serif text-2xl text-kashmir-blue mt-1">
            {TOUR_PACKAGES.length} Pkgs / {DESTINATIONS.length} Dests
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border ${
                active
                  ? "bg-royal-navy border-royal-navy text-snow-white"
                  : "bg-warm-ivory border-hairline text-ink-slate"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab: Enquiries Pipeline */}
      {activeTab === "enquiries" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl text-ink-slate">Customer Enquiries</h2>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="rounded-lg border border-hairline bg-snow-white px-3 py-2 text-xs font-medium"
            >
              <option value="All">All Stages</option>
              {STAGES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-hairline bg-snow-white">
            <table className="w-full text-left text-xs sm:text-sm min-w-[760px]">
              <thead className="bg-warm-ivory border-b border-hairline text-xs uppercase text-muted-slate">
                <tr>
                  <th className="p-3.5">Ref</th>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Travel Dates</th>
                  <th className="p-3.5">Package</th>
                  <th className="p-3.5">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-muted-slate">
                      No enquiries recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((row) => (
                    <tr key={row.id}>
                      <td className="p-3.5 font-semibold text-kashmir-blue">{row.reference_code}</td>
                      <td className="p-3.5">
                        <p className="font-medium text-ink-slate">{row.customer_name}</p>
                        <p className="text-xs text-muted-slate">{row.mobile_number}</p>
                      </td>
                      <td className="p-3.5 text-muted-slate">
                        {row.travel_dates} ({row.travellers_count})
                      </td>
                      <td className="p-3.5 text-ink-slate">{row.selected_package || "Custom"}</td>
                      <td className="p-3.5">
                        <select
                          disabled={savingId === row.id}
                          value={row.stage}
                          onChange={(e) => handleStageChange(row.id, e.target.value as EnquiryStage)}
                          className="rounded-lg border border-hairline bg-warm-ivory px-2.5 py-1.5 text-xs font-medium"
                        >
                          {STAGES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Quotation PDF Builder */}
      {activeTab === "quotations" && (
        <form
          onSubmit={handleGenerateQuotationPdf}
          className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-4 max-w-2xl"
        >
          <h2 className="font-serif text-2xl text-ink-slate">Generate PDF Quotation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold block mb-1">Customer Name</span>
              <input
                type="text"
                required
                value={quoteCustomer}
                onChange={(e) => setQuoteCustomer(e.target.value)}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold block mb-1">Package / Route</span>
              <input
                type="text"
                required
                value={quotePackage}
                onChange={(e) => setQuotePackage(e.target.value)}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold block mb-1">Quoted Amount (INR)</span>
              <input
                type="text"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(e.target.value)}
                placeholder="e.g. 42,500"
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold block mb-1">Hotel &amp; Cab Inclusions / Cancellation Terms</span>
            <textarea
              rows={3}
              value={quoteNotes}
              onChange={(e) => setQuoteNotes(e.target.value)}
              className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-semibold text-snow-white"
          >
            <Download className="h-4 w-4" />
            <span>Download Quotation PDF</span>
          </button>
        </form>
      )}

      {/* Tab: Packages & Destinations */}
      {activeTab === "packages" && (
        <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-3">
          <h2 className="font-serif text-2xl text-ink-slate">Content Catalog Sync</h2>
          <p className="text-sm text-muted-slate">
            Currently serving <strong>{TOUR_PACKAGES.length}</strong> tour packages,{" "}
            <strong>{DESTINATIONS.length}</strong> destination guides, and 15 journal articles. Manage live Supabase rows via SQL / Table Editor or expand the CRUD drawer when connected.
          </p>
        </div>
      )}

      {activeTab === "hotels" && (
        <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-3">
          <h2 className="font-serif text-2xl text-ink-slate flex items-center gap-2">
            <Car className="h-5 w-5 text-kashmir-blue" />
            <span>Partner Hotels &amp; Fleet Directory</span>
          </h2>
          <p className="text-sm text-muted-slate">
            Backed by PostgreSQL tables <code>public.hotels</code> and <code>public.vehicles</code> with Row Level Security restricted to authenticated staff roles.
          </p>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-2 text-sm">
          <h2 className="font-serif text-2xl text-ink-slate">Business &amp; SEO Settings</h2>
          <p><strong>Company:</strong> {BUSINESS_INFO.name}</p>
          <p><strong>Founder:</strong> {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone})</p>
          <p><strong>Sales Manager:</strong> {BUSINESS_INFO.salesManager.name} ({BUSINESS_INFO.salesManager.phones.join(", ")})</p>
          <p><strong>Coordinates:</strong> {BUSINESS_INFO.maps.coordinates.lat}, {BUSINESS_INFO.maps.coordinates.lng}</p>
        </div>
      )}

      {activeTab === "staff" && (
        <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-2 text-sm">
          <h2 className="font-serif text-2xl text-ink-slate">Role-Based Access &amp; Audit Logs</h2>
          <p className="text-muted-slate">
            Permissions are enforced server-side and in PostgreSQL RLS across <code>owner</code>, <code>sales_manager</code>, <code>staff</code>, and <code>content_editor</code> roles. Every enquiry stage update writes an entry to <code>public.audit_logs</code>.
          </p>
        </div>
      )}
    </div>
  );
}
