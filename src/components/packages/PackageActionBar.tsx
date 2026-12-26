"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Download, Scale, Share2 } from "lucide-react";
import type { TourPackage } from "@/types";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { downloadPackagePdf } from "@/lib/pdf";

export function PackageActionBar({ pkg }: { pkg: TourPackage }) {
  const { savedPackageSlugs, compareSlugs, toggleSavePackage, toggleComparePackage, isHydrated } =
    useSavedTrips();
  const [copied, setCopied] = useState(false);

  const isSaved = isHydrated && savedPackageSlugs.includes(pkg.slug);
  const isCompared = isHydrated && compareSlugs.includes(pkg.slug);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => toggleSavePackage(pkg.slug)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
          isSaved
            ? "bg-royal-navy border-royal-navy text-snow-white"
            : "bg-snow-white border-hairline text-ink-slate hover:border-kashmir-blue"
        }`}
      >
        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isSaved ? "Saved" : "Save Package"}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleComparePackage(pkg.slug)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
          isCompared
            ? "bg-chinar-green border-chinar-green text-snow-white"
            : "bg-snow-white border-hairline text-ink-slate hover:border-kashmir-blue"
        }`}
      >
        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isCompared ? "In Compare" : "Compare"}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-snow-white px-4 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-chinar-green" /> : <Share2 className="h-3.5 w-3.5" />}
        <span>{copied ? "Link Copied" : "Share"}</span>
      </button>

      <button
        type="button"
        onClick={() => downloadPackagePdf(pkg)}
        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-4 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
      >
        <Download className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
        <span>Download PDF Itinerary</span>
      </button>

      <Link
        href={`/plan-my-trip?month=${encodeURIComponent(pkg.bestSeasons[0] === "winter" ? "January" : "April")}`}
        className="inline-flex items-center gap-1.5 rounded-full bg-logo-crimson px-4 py-2 text-xs font-semibold text-snow-white hover:bg-logo-crimson-dark"
      >
        <span>Customise Itinerary</span>
      </Link>
    </div>
  );
}
