"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Scale, ArrowRight } from "lucide-react";
import type { TourPackage } from "@/types";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const { savedPackageSlugs, compareSlugs, toggleSavePackage, toggleComparePackage, isHydrated } =
    useSavedTrips();
  const { ui } = useLanguage();

  const isSaved = isHydrated && savedPackageSlugs.includes(pkg.slug);
  const isCompared = isHydrated && compareSlugs.includes(pkg.slug);

  return (
    <article className="group rounded-2xl border border-hairline bg-snow-white overflow-hidden flex flex-col hover:border-kashmir-blue/60 transition-colors shadow-sm">
      <div className="relative h-56 w-full overflow-hidden bg-stone-sand">
        <Link href={`/packages/${pkg.slug}`} className="block h-full w-full">
          <Image
            src={pkg.heroImage}
            alt={pkg.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleSavePackage(pkg.slug)}
            aria-label={isSaved ? `Remove ${pkg.title} from saved trips` : `Save ${pkg.title}`}
            aria-pressed={isSaved}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md border transition-colors ${
              isSaved
                ? "bg-royal-navy border-royal-navy text-snow-white"
                : "bg-snow-white/90 border-hairline text-ink-slate hover:bg-snow-white"
            }`}
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleComparePackage(pkg.slug)}
            aria-label={isCompared ? `Remove ${pkg.title} from comparison` : `Compare ${pkg.title}`}
            aria-pressed={isCompared}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md border transition-colors ${
              isCompared
                ? "bg-chinar-green border-chinar-green text-snow-white"
                : "bg-snow-white/90 border-hairline text-ink-slate hover:bg-snow-white"
            }`}
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <span className="absolute bottom-3 left-3 rounded-full bg-deep-navy/85 backdrop-blur-sm px-3 py-1 text-xs font-medium text-snow-white">
          {pkg.days} {ui.days} / {pkg.nights} {ui.nights}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-chinar-green">
            <span>{pkg.category}</span>
            <span className="text-muted-slate font-normal normal-case">{pkg.difficulty} {ui.pace}</span>
          </div>
          <h3 className="text-xl font-serif text-ink-slate mt-1.5">
            <Link href={`/packages/${pkg.slug}`} className="hover:text-kashmir-blue transition-colors">
              {pkg.title}
            </Link>
          </h3>
          <p className="text-xs font-medium text-kashmir-blue mt-1.5">
            {pkg.routeStops.join(" • ")}
          </p>
          <p className="text-sm text-muted-slate mt-2.5 line-clamp-2 leading-relaxed">
            {pkg.overview}
          </p>
        </div>

        <div className="pt-3 border-t border-hairline flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider font-medium text-muted-slate">
              {ui.startingFrom}
            </p>
            <p className="text-base sm:text-lg font-serif font-semibold text-royal-navy leading-tight">
              INR {pkg.indicativeRateInr.toLocaleString("en-IN")}
              <span className="text-xs font-sans font-normal text-muted-slate">
                {" "}/ {ui.perPerson}
              </span>
            </p>
            <p className="text-[11px] text-muted-slate mt-0.5 line-clamp-1">
              {pkg.rateBasisNote}
            </p>
          </div>
          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-warm-ivory border border-hairline px-4 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue hover:text-kashmir-blue transition-colors"
          >
            <span>{ui.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
