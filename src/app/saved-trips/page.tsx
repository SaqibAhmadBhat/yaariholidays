"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, Download, Trash2, Compass } from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { PackageCard } from "@/components/packages/PackageCard";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { downloadCustomPlanPdf } from "@/lib/pdf";

export default function SavedTripsPage() {
  const { savedPackageSlugs, savedPlans, removeCustomPlan, isHydrated } = useSavedTrips();

  const savedPackages = isHydrated
    ? TOUR_PACKAGES.filter((p) => savedPackageSlugs.includes(p.slug))
    : [];

  return (
    <div className="editorial-container py-10 sm:py-14 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Your Kashmir Shortlist
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate mt-1">
            Saved Trips &amp; Custom Plans
          </h1>
          <p className="text-sm sm:text-base text-muted-slate mt-2">
            Packages and bespoke routes you saved on this device while planning with Yaari Holidays.
          </p>
        </div>
        <Link
          href="/plan-my-trip"
          className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white self-start"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Create Another Custom Plan</span>
        </Link>
      </div>

      {/* Saved Custom Itineraries */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-ink-slate">
          Custom Planner Itineraries ({isHydrated ? savedPlans.length : 0})
        </h2>
        {isHydrated && savedPlans.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-warm-ivory p-6 text-sm text-muted-slate">
            No custom itineraries saved yet. Use the{" "}
            <Link href="/plan-my-trip" className="text-kashmir-blue font-semibold hover:underline">
              Smart Trip Planner
            </Link>{" "}
            to generate and save a route.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {savedPlans.map((plan) => (
              <div
                key={plan.id}
                className="rounded-2xl border border-hairline bg-snow-white p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                      {plan.durationDays}D / {plan.durationNights}N &bull; {plan.season}
                    </p>
                    <h3 className="font-serif text-xl text-ink-slate mt-0.5">{plan.title}</h3>
                    <p className="text-xs text-kashmir-blue font-medium mt-1">
                      {plan.routeSummary.join(" • ")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCustomPlan(plan.id)}
                    aria-label={`Remove ${plan.title}`}
                    className="p-2 rounded-lg text-muted-slate hover:text-logo-crimson hover:bg-warm-ivory"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-hairline">
                  <button
                    type="button"
                    onClick={() => downloadCustomPlanPdf(plan)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-1.5 text-xs font-semibold text-ink-slate"
                  >
                    <Download className="h-3.5 w-3.5 text-kashmir-blue" />
                    <span>Download PDF</span>
                  </button>
                  <Link
                    href={`/contact?service=${encodeURIComponent(plan.title)}`}
                    className="inline-flex items-center rounded-full bg-royal-navy px-4 py-1.5 text-xs font-semibold text-snow-white"
                  >
                    Request Quotation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Packages */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-ink-slate">
          Saved Tour Packages ({savedPackages.length})
        </h2>
        {isHydrated && savedPackages.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-warm-ivory p-8 text-center space-y-3">
            <Bookmark className="h-7 w-7 text-kashmir-blue mx-auto" aria-hidden="true" />
            <p className="text-sm text-muted-slate">
              Bookmark any Kashmir package while browsing to keep it ready here.
            </p>
            <Link
              href="/packages"
              className="inline-flex rounded-full bg-royal-navy px-5 py-2 text-xs font-semibold text-snow-white"
            >
              Explore Packages
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
