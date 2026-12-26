"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

export function EnquiryStatusTracker() {
  const [reference, setReference] = useState("");
  const [phoneTail, setPhoneTail] = useState("");
  const [result, setResult] = useState<{
    loading: boolean;
    error?: string;
    data?: {
      reference: string;
      stage: string;
      createdAt: string;
      travelDates: string;
      selectedPackage: string;
    };
  }>({ loading: false });

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim() || !phoneTail.trim()) return;
    setResult({ loading: true });
    try {
      const res = await fetch(
        `/api/enquiries?reference=${encodeURIComponent(reference.trim())}&phoneLast4=${encodeURIComponent(phoneTail.trim())}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setResult({
          loading: false,
          error: data.error || "No matching enquiry found for that reference and phone suffix.",
        });
        return;
      }
      setResult({ loading: false, data: data.enquiry });
    } catch {
      setResult({
        loading: false,
        error: "Unable to check status right now. Please call our Srinagar office directly.",
      });
    }
  };

  return (
    <div className="rounded-2xl border border-hairline bg-warm-ivory p-5 sm:p-6 space-y-4">
      <div>
        <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
          Track Existing Enquiry
        </p>
        <h2 className="font-serif text-xl text-ink-slate mt-0.5">
          Check Enquiry Status
        </h2>
        <p className="text-xs text-muted-slate mt-1">
          Enter your YH reference ID and the last 4 digits of your mobile number.
        </p>
      </div>

      <form onSubmit={handleLookup} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder="e.g. YH-2026-4821"
          aria-label="Enquiry reference code"
          className="rounded-lg border border-hairline bg-snow-white px-3 py-2 text-sm"
        />
        <input
          type="text"
          value={phoneTail}
          onChange={(e) => setPhoneTail(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
          placeholder="Last 4 phone digits"
          aria-label="Last 4 digits of mobile number"
          className="rounded-lg border border-hairline bg-snow-white px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={result.loading}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-royal-navy px-4 py-2 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{result.loading ? "Checking..." : "Check Status"}</span>
        </button>
      </form>

      {result.error && (
        <p className="text-xs text-logo-crimson">{result.error}</p>
      )}
      {result.data && (
        <div className="rounded-xl border border-hairline bg-snow-white p-4 text-xs sm:text-sm space-y-1">
          <p>
            <strong>Reference:</strong> {result.data.reference} &bull;{" "}
            <span className="inline-block rounded-full bg-chinar-green/10 text-chinar-green px-2.5 py-0.5 font-semibold">
              {result.data.stage}
            </span>
          </p>
          <p className="text-muted-slate">
            Package: {result.data.selectedPackage || "Custom Kashmir Enquiry"} ({result.data.travelDates})
          </p>
        </div>
      )}
    </div>
  );
}
