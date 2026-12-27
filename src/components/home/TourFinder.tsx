"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Compass, MapPin, Search, Users } from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";
import { inferSeasonFromMonth } from "@/lib/planner";
import { useLanguage } from "@/components/providers/LanguageProvider";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DURATIONS = [
  { label: "Any Duration", value: "all" },
  { label: "3–4 Days (Short Break)", value: "short" },
  { label: "5–6 Days (Classic)", value: "classic" },
  { label: "7–10 Days (Extended)", value: "extended" },
];

const STYLES = [
  "All Styles",
  "Family",
  "Honeymoon",
  "Luxury",
  "Budget",
  "Winter",
  "Summer",
  "Adventure",
  "Group",
  "Corporate",
  "Photography",
  "Cultural",
];

export function TourFinder() {
  const { t, ui } = useLanguage();
  const [destination, setDestination] = useState("all");
  const [month, setMonth] = useState("April");
  const [duration, setDuration] = useState("all");
  const [travellers, setTravellers] = useState("2 Adults");
  const [style, setStyle] = useState("All Styles");
  const [budgetNote, setBudgetNote] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const matches = useMemo(() => {
    const season = inferSeasonFromMonth(month);
    return TOUR_PACKAGES.filter((pkg) => {
      if (destination !== "all" && !pkg.destinationSlugs.includes(destination)) {
        return false;
      }
      if (duration === "short" && pkg.days > 4) return false;
      if (duration === "classic" && (pkg.days < 5 || pkg.days > 6)) return false;
      if (duration === "extended" && pkg.days < 7) return false;
      if (style !== "All Styles" && !pkg.categories.includes(style as never)) {
        return false;
      }
      if (hasSearched && !pkg.bestSeasons.includes(season)) {
        return false;
      }
      return true;
    });
  }, [destination, month, duration, style, hasSearched]);

  const displayed = matches.slice(0, 3);

  return (
    <section id="tour-finder" className="editorial-container -mt-8 relative z-20">
      <div className="rounded-2xl border border-hairline bg-snow-white shadow-xl p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
              {t.finder.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate mt-0.5">
              {t.finder.title}
            </h2>
          </div>
          <Link
            href="/plan-my-trip"
            className="text-sm font-medium text-kashmir-blue hover:underline inline-flex items-center gap-1"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{ui.openPlanner}</span>
          </Link>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setHasSearched(true);
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5"
        >
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-slate mb-1.5">
              <MapPin className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              {t.finder.destination}
            </span>
            <select
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setHasSearched(true);
              }}
              className="w-full rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate"
            >
              <option value="all">{ui.allValleys}</option>
              {DESTINATIONS.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-slate mb-1.5">
              <Calendar className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              {t.finder.month}
            </span>
            <select
              value={month}
              onChange={(e) => {
                setMonth(e.target.value);
                setHasSearched(true);
              }}
              className="w-full rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate"
            >
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-medium text-muted-slate mb-1.5">
              {t.finder.duration}
            </span>
            <select
              value={duration}
              onChange={(e) => {
                setDuration(e.target.value);
                setHasSearched(true);
              }}
              className="w-full rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate"
            >
              {DURATIONS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.value === "all" ? ui.anyDuration : d.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-slate mb-1.5">
              <Users className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              {t.finder.travellers}
            </span>
            <select
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="w-full rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate"
            >
              <option>2 Adults</option>
              <option>2 Adults, 1 Child</option>
              <option>2 Adults, 2 Children</option>
              <option>4 Adults (Family)</option>
              <option>6+ Travellers (Group)</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-medium text-muted-slate mb-1.5">
              {t.finder.style}
            </span>
            <select
              value={style}
              onChange={(e) => {
                setStyle(e.target.value);
                setHasSearched(true);
              }}
              className="w-full rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate"
            >
              {STYLES.map((s) => (
                <option key={s} value={s}>
                  {s === "All Styles" ? ui.allStyles : s}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-medium text-muted-slate mb-1.5">
              {t.finder.budget}
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={budgetNote}
                onChange={(e) => setBudgetNote(e.target.value)}
                placeholder="e.g. Comfort / Luxury"
                aria-label="Optional budget preference"
                className="w-full min-w-0 rounded-lg border border-hairline bg-warm-ivory/60 px-3 py-2.5 text-sm text-ink-slate placeholder:text-muted-slate/70"
              />
              <button
                type="submit"
                aria-label={ui.findItineraries}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-royal-navy px-3.5 py-2.5 text-snow-white hover:bg-kashmir-blue transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </label>
        </form>

        {/* Live Matching Results Strip */}
        <div className="mt-6 pt-5 border-t border-hairline">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-sm text-muted-slate">
              Showing <strong className="text-ink-slate">{matches.length}</strong> suggested{" "}
              {matches.length === 1 ? "itinerary" : "itineraries"} for{" "}
              <span className="font-medium text-ink-slate">{month}</span> ({travellers}
              {budgetNote ? ` • ${budgetNote}` : ""})
            </p>
            <Link
              href={`/packages?month=${encodeURIComponent(month)}`}
              className="text-xs font-semibold text-kashmir-blue hover:underline"
            >
              {ui.viewAllPackages} &rarr;
            </Link>
          </div>

          {displayed.length === 0 ? (
            <div className="rounded-xl bg-warm-ivory p-5 border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg text-ink-slate">
                  No pre-set itinerary matches that exact combination for {month}.
                </p>
                <p className="text-sm text-muted-slate mt-1">
                  Some high mountain routes close seasonally in winter. Use our Smart Trip Planner to generate a tailored {month} itinerary.
                </p>
              </div>
              <Link
                href={`/plan-my-trip?month=${encodeURIComponent(month)}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue"
              >
                Create Custom Itinerary
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {displayed.map((pkg) => (
                <Link
                  key={pkg.slug}
                  href={`/packages/${pkg.slug}`}
                  className="group rounded-xl border border-hairline bg-snow-white overflow-hidden hover:border-kashmir-blue transition-colors flex flex-col"
                >
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-chinar-green uppercase tracking-wider">
                        {pkg.days} {ui.days} / {pkg.nights} {ui.nights} • {pkg.category}
                      </p>
                      <h3 className="font-serif text-lg text-ink-slate mt-1 group-hover:text-kashmir-blue transition-colors">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-muted-slate mt-1.5 line-clamp-1">
                        {pkg.routeStops.join(" • ")}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-hairline flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-muted-slate block">
                          {ui.startingFrom}
                        </span>
                        <span className="text-sm font-serif font-semibold text-royal-navy">
                          INR {pkg.indicativeRateInr.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[11px] text-muted-slate"> / {ui.perPerson}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-kashmir-blue shrink-0">
                        {ui.viewDetails} &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
