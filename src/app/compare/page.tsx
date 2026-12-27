"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Scale, X } from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";

export default function ComparePackagesPage() {
  const { compareSlugs, toggleComparePackage, clearCompare, isHydrated } = useSavedTrips();

  const selected = isHydrated
    ? TOUR_PACKAGES.filter((p) => compareSlugs.includes(p.slug))
    : [];

  return (
    <div className="editorial-container py-10 sm:py-14 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Side-by-Side Comparison
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate mt-1">
            Compare Kashmir Packages
          </h1>
          <p className="text-sm sm:text-base text-muted-slate mt-2">
            Compare durations, route stops, seasonal suitability, and inclusions across up to three packages.
          </p>
        </div>

        {selected.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-full border border-hairline bg-warm-ivory px-4 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
          >
            Clear All
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="rounded-2xl border border-hairline bg-warm-ivory p-10 text-center space-y-4">
          <Scale className="h-8 w-8 text-kashmir-blue mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-ink-slate">
            No packages selected for comparison yet
          </h2>
          <p className="text-sm text-muted-slate max-w-md mx-auto">
            Browse our Kashmir packages and click the Compare scale icon on up to three itineraries to evaluate them side by side.
          </p>
          <Link
            href="/packages"
            className="inline-flex rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white"
          >
            Browse Kashmir Packages
          </Link>
        </div>
      ) : (
        <>
          {/* Mobile Stacked Comparison Cards */}
          <div className="md:hidden grid grid-cols-1 gap-5">
            {selected.map((pkg) => (
              <article
                key={pkg.slug}
                className="rounded-2xl border border-hairline bg-snow-white overflow-hidden"
              >
                <div className="relative h-44 w-full">
                  <Image src={pkg.heroImage} alt={pkg.title} fill sizes="100vw" className="object-cover" />
                  <button
                    type="button"
                    onClick={() => toggleComparePackage(pkg.slug)}
                    aria-label={`Remove ${pkg.title}`}
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-deep-navy/80 text-snow-white flex items-center justify-center"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-5 space-y-3">
                  <Link href={`/packages/${pkg.slug}`} className="font-serif text-xl text-ink-slate hover:text-kashmir-blue block">
                    {pkg.title}
                  </Link>
                  <dl className="divide-y divide-hairline text-xs border-t border-hairline">
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-semibold text-ink-slate">Duration</dt>
                      <dd className="text-muted-slate">{pkg.days} Days / {pkg.nights} Nights</dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-semibold text-ink-slate">Difficulty &amp; Pace</dt>
                      <dd className="text-muted-slate">{pkg.difficulty}</dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-semibold text-ink-slate">Best Months</dt>
                      <dd className="text-muted-slate text-right">{pkg.bestMonthsLabel}</dd>
                    </div>
                    <div className="py-2 space-y-1">
                      <dt className="font-semibold text-ink-slate">Route Stops</dt>
                      <dd className="text-kashmir-blue font-medium">{pkg.routeStops.join(" • ")}</dd>
                    </div>
                    <div className="py-2 space-y-1">
                      <dt className="font-semibold text-ink-slate">Stay Options</dt>
                      <dd className="text-muted-slate">{pkg.accommodationOptions.join(", ")}</dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-semibold text-ink-slate">Starting Rate</dt>
                      <dd className="font-semibold text-royal-navy text-right">
                        INR {pkg.indicativeRateInr.toLocaleString("en-IN")} / Per Person
                      </dd>
                    </div>
                  </dl>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="flex w-full items-center justify-center rounded-full bg-royal-navy px-4 py-2.5 text-xs font-semibold text-snow-white"
                  >
                    View &amp; Request Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Tablet & Desktop Side-by-Side Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-hairline bg-snow-white">
            <table className="w-full text-left text-sm">
            <thead className="border-b border-hairline bg-warm-ivory/60">
              <tr>
                <th className="p-4 w-48 text-xs uppercase tracking-wider text-muted-slate">
                  Feature
                </th>
                {selected.map((pkg) => (
                  <th key={pkg.slug} className="p-4 align-top">
                    <div className="relative h-32 w-full rounded-xl overflow-hidden mb-3">
                      <Image src={pkg.heroImage} alt={pkg.title} fill sizes="260px" className="object-cover" />
                      <button
                        type="button"
                        onClick={() => toggleComparePackage(pkg.slug)}
                        aria-label={`Remove ${pkg.title}`}
                        className="absolute top-2 right-2 h-7 w-7 rounded-full bg-deep-navy/80 text-snow-white flex items-center justify-center"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <Link href={`/packages/${pkg.slug}`} className="font-serif text-lg text-ink-slate hover:text-kashmir-blue">
                      {pkg.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Duration</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4 text-muted-slate">{p.days} Days / {p.nights} Nights</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Route Stops</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4 text-kashmir-blue font-medium">{p.routeStops.join(" • ")}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Difficulty &amp; Pace</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4 text-muted-slate">{p.difficulty}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Best Months</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4 text-muted-slate">{p.bestMonthsLabel}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Stay Options</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4 text-muted-slate">{p.accommodationOptions.join(", ")}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Indicative Rate</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4">
                    <span className="font-serif text-base font-semibold text-royal-navy">
                      INR {p.indicativeRateInr.toLocaleString("en-IN")}
                    </span>{" "}
                    <span className="text-xs text-muted-slate">/ Per Person*</span>
                    <p className="text-[11px] text-muted-slate mt-0.5">{p.rateBasisNote}</p>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-ink-slate">Action</td>
                {selected.map((p) => (
                  <td key={p.slug} className="p-4">
                    <Link
                      href={`/packages/${p.slug}`}
                      className="inline-flex rounded-full bg-royal-navy px-4 py-2 text-xs font-semibold text-snow-white"
                    >
                      View &amp; Request Quote
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          </div>
        </>
      )}
    </div>
  );
}
