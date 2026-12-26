"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Scale, Search, SlidersHorizontal, X } from "lucide-react";
import { PACKAGE_CATEGORIES, TOUR_PACKAGES } from "@/data/packages";
import { PackageCard } from "@/components/packages/PackageCard";
import { IndicativeRatesSection } from "@/components/shared/IndicativeRatesSection";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { inferSeasonFromMonth } from "@/lib/planner";

function PackageSearchParamsSync({
  onSync,
}: {
  onSync: (params: { category: string; q: string; month: string }) => void;
}) {
  const searchParams = useSearchParams();
  const cat = searchParams.get("category") || "All";
  const q = searchParams.get("q") || "";
  const month = searchParams.get("month") || "";

  useEffect(() => {
    onSync({ category: cat, q, month });
  }, [cat, q, month, onSync]);

  return null;
}

export default function PackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [durationFilter, setDurationFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const handleSyncParams = React.useCallback(
    ({ category, q, month }: { category: string; q: string; month: string }) => {
      setSelectedCategory(category);
      setSearchQuery(q);
      setSelectedMonth(month);
    },
    []
  );

  const { compareSlugs, clearCompare, isHydrated } = useSavedTrips();

  const filtered = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      if (
        selectedCategory !== "All" &&
        !pkg.categories.includes(selectedCategory as never)
      ) {
        return false;
      }
      if (durationFilter === "3-4" && pkg.days > 4) return false;
      if (durationFilter === "5-6" && (pkg.days < 5 || pkg.days > 6)) return false;
      if (durationFilter === "7+" && pkg.days < 7) return false;
      if (difficultyFilter !== "all" && pkg.difficulty !== difficultyFilter) {
        return false;
      }
      if (selectedMonth) {
        const s = inferSeasonFromMonth(selectedMonth);
        if (!pkg.bestSeasons.includes(s)) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [
          pkg.title,
          pkg.subtitle,
          pkg.overview,
          ...pkg.routeStops,
          ...pkg.categories,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, durationFilter, difficultyFilter, selectedMonth, searchQuery]);

  return (
    <div className="editorial-container py-10 sm:py-14 space-y-8">
      <Suspense fallback={null}>
        <PackageSearchParamsSync onSync={handleSyncParams} />
      </Suspense>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            3 Days to 10 Days &bull; 12 Holiday Styles
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate mt-1">
            Kashmir Tour Packages
          </h1>
          <p className="text-sm sm:text-base text-muted-slate mt-2 leading-relaxed">
            Every itinerary below is a suggested blueprint crafted by our Srinagar team—request a personalised quote to tailor hotels, vehicle type, and dates.
          </p>
        </div>

        <Link
          href="/plan-my-trip"
          className="inline-flex items-center rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue self-start"
        >
          Customise With Smart Planner
        </Link>
      </div>

      {/* Category Filter Pills (single scrollable ribbon on mobile, wrapping grid on sm+) */}
      <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`shrink-0 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
            selectedCategory === "All"
              ? "bg-royal-navy border-royal-navy text-snow-white"
              : "bg-warm-ivory border-hairline text-ink-slate hover:border-kashmir-blue"
          }`}
        >
          All Categories ({TOUR_PACKAGES.length})
        </button>
        {PACKAGE_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setSelectedCategory(cat.label)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
              selectedCategory === cat.label
                ? "bg-royal-navy border-royal-navy text-snow-white"
                : "bg-snow-white border-hairline text-ink-slate hover:border-kashmir-blue"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Secondary Controls */}
      <div className="rounded-2xl border border-hairline bg-warm-ivory/60 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-center">
        <label className="relative block">
          <Search className="h-4 w-4 text-muted-slate absolute left-3 top-3" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Srinagar, Gulmarg, Gurez..."
            aria-label="Search packages"
            className="w-full rounded-lg border border-hairline bg-snow-white pl-9 pr-3 py-2 text-sm"
          />
        </label>

        <select
          value={durationFilter}
          onChange={(e) => setDurationFilter(e.target.value)}
          aria-label="Filter by duration"
          className="rounded-lg border border-hairline bg-snow-white px-3 py-2 text-sm"
        >
          <option value="all">All Durations (3–10 Days)</option>
          <option value="3-4">Short Escapes (3–4 Days)</option>
          <option value="5-6">Classic Circuits (5–6 Days)</option>
          <option value="7+">Extended &amp; Offbeat (7–10 Days)</option>
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          aria-label="Filter by travel difficulty"
          className="rounded-lg border border-hairline bg-snow-white px-3 py-2 text-sm"
        >
          <option value="all">All Travel Paces</option>
          <option value="Relaxed">Relaxed Pace</option>
          <option value="Moderate">Moderate Pace</option>
          <option value="Active">Active / Frontier</option>
        </select>

        <div className="flex items-center justify-between gap-2 text-xs text-muted-slate px-1">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Showing {filtered.length} itineraries</span>
          </span>
          {(selectedCategory !== "All" || durationFilter !== "all" || difficultyFilter !== "all" || searchQuery || selectedMonth) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setDurationFilter("all");
                setDifficultyFilter("all");
                setSearchQuery("");
                setSelectedMonth("");
              }}
              className="font-semibold text-kashmir-blue hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-hairline bg-warm-ivory p-8 text-center space-y-3">
          <h2 className="font-serif text-2xl text-ink-slate">
            No preset itinerary matches those filters
          </h2>
          <p className="text-sm text-muted-slate max-w-md mx-auto">
            Let our Smart Trip Planner generate a custom day-by-day route tailored to your exact preferences.
          </p>
          <Link
            href="/plan-my-trip"
            className="inline-flex rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white"
          >
            Build Custom Itinerary
          </Link>
        </div>
      ) : (
        <section aria-labelledby="catalog-itineraries-heading">
          <h2 id="catalog-itineraries-heading" className="sr-only">
            Curated Kashmir Holiday Itineraries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>
      )}

      {/* Indicative Market Benchmarks & Transfer Tariff Reference */}
      <IndicativeRatesSection variant="full" />

      {/* Floating Compare Bar */}
      {isHydrated && compareSlugs.length > 0 && (
        <div className="sticky bottom-4 z-30 mx-auto max-w-2xl rounded-full border border-royal-navy/30 bg-deep-navy text-snow-white px-5 py-3 shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Scale className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
            <span>
              <strong>{compareSlugs.length}</strong>{" "}
              {compareSlugs.length === 1 ? "package" : "packages"} selected to compare (up to 3)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/compare"
              className="rounded-full bg-snow-white px-4 py-1.5 text-xs font-semibold text-royal-navy hover:bg-warm-ivory"
            >
              Compare Now
            </Link>
            <button
              type="button"
              onClick={clearCompare}
              aria-label="Clear comparison list"
              className="rounded-full p-1 text-warm-ivory/80 hover:text-snow-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
