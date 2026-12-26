"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flower2, Sun, Leaf, Snowflake, ArrowRight, AlertCircle } from "lucide-react";
import type { SeasonKey } from "@/types";

const SEASONS: {
  key: SeasonKey;
  name: string;
  kashmiriName: string;
  months: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  imageAlt: string;
  headline: string;
  summary: string;
  highlights: string[];
  advisory: string;
  bestRoutes: { label: string; href: string }[];
}[] = [
  {
    key: "spring",
    name: "Spring",
    kashmiriName: "Sont",
    months: "March – May",
    icon: Flower2,
    image: "/images/hero/hero-tulips.jpg",
    imageAlt: "Spring tulips beneath the Zabarwan mountains in Srinagar",
    headline: "Blossoms on the valley floor, lingering snow on higher ridges.",
    summary:
      "Almond orchards bloom across Badamwari in March, followed by terraced tulips in Srinagar (typically late March–April) and lush green awakening in Pahalgam and Gulmarg.",
    highlights: [
      "Indira Gandhi Memorial Tulip Garden & Nishat/Shalimar flower beds",
      "Snow often persists on Gulmarg Phase 2 (Apharwat) through May",
      "Mild daytime weather (12°C–24°C) suited for family sightseeing",
    ],
    advisory:
      "Tulip bloom dates shift yearly by 1–2 weeks depending on winter temperatures; Gurez via Razdan Pass usually clears only in May.",
    bestRoutes: [
      { label: "Srinagar & Mughal Gardens", href: "/destinations/mughal-gardens" },
      { label: "Pahalgam Valley", href: "/destinations/pahalgam" },
    ],
  },
  {
    key: "summer",
    name: "Summer",
    kashmiriName: "Grishm",
    months: "June – August",
    icon: Sun,
    image: "/images/destinations/doodhpathri.jpg",
    imageAlt: "Lush emerald green pastures of Doodhpathri in summer",
    headline: "Every meadow, waterfall, and frontier pass opens wide.",
    summary:
      "While mainland India faces summer heat, Kashmir's upper valleys—Doodhpathri, Yusmarg, Sonamarg, Aru, Gurez, and Bangus—remain pleasantly cool with roaring glacial streams.",
    highlights: [
      "Full seasonal access to Gurez Valley (Razdan Pass) and Thajiwas Glacier",
      "Peak water volume at Aharbal Waterfall and Lidder streams",
      "Pink lotus blooms across Dal Lake interior canals in July–August",
    ],
    advisory:
      "Summer Amarnath Yatra dates (usually June–August) introduce traffic timing windows along the Pahalgam highway.",
    bestRoutes: [
      { label: "Gurez Valley", href: "/destinations/gurez-valley" },
      { label: "Doodhpathri", href: "/destinations/doodhpathri" },
    ],
  },
  {
    key: "autumn",
    name: "Autumn",
    kashmiriName: "Harud",
    months: "September – November",
    icon: Leaf,
    image: "/images/hero/hero-shalimar.jpg",
    imageAlt: "Shalimar Bagh pavilions framed by tall Chinar trees in Srinagar",
    headline: "Golden Chinar avenues, crimson leaves, and Pampore saffron.",
    summary:
      "Photographers and quiet travellers treasure Kashmir's autumn—crisp cerulean skies, reflections across calm lakes, and purple saffron fields blooming in Pampore between late October and November.",
    highlights: [
      "Flame-gold Chinar carpets across Nishat, Shalimar, Naseem Bagh & Verinag",
      "Lower Dachigam National Park wildlife excursions (closed Tuesdays)",
      "Unhurried resorts and clear mountain visibility before winter frost",
    ],
    advisory:
      "Razdan Pass (Gurez) and high mountain passes begin closing by late October/November once early snow arrives.",
    bestRoutes: [
      { label: "Mughal Gardens", href: "/destinations/mughal-gardens" },
      { label: "Dachigam National Park", href: "/destinations/dachigam" },
    ],
  },
  {
    key: "winter",
    name: "Winter",
    kashmiriName: "Wandeh",
    months: "December – February",
    icon: Snowflake,
    image: "/images/hero/hero-gulmarg-snow.jpg",
    imageAlt: "Snow-laden pines and historic alpine terrain in winter Gulmarg",
    headline: "Quiet frozen cascades, cozy heated stays, and snowy Gulmarg.",
    summary:
      "Srinagar grows serene and misty while Gulmarg turns into a premier snow plateau. Proper winter trips rely on centrally heated rooms and experienced local logistics.",
    highlights: [
      "Gulmarg Gondola & winter alpine snow slopes",
      "Frozen waterfall formations at Drung near Tangmarg",
      "Quiet heritage houseboats equipped with winter heating",
    ],
    advisory:
      "Snowfall on exact travel dates is never guaranteed. 4x4 snow-chained taxis are mandatory from Tangmarg to Gulmarg during snowfall; Gurez and Bangus remain closed.",
    bestRoutes: [
      { label: "Gulmarg", href: "/destinations/gulmarg" },
      { label: "Tangmarg & Drung", href: "/destinations/tangmarg" },
    ],
  },
];

export function SeasonalGuide() {
  const [selected, setSelected] = useState<SeasonKey>("spring");
  const current = SEASONS.find((s) => s.key === selected) ?? SEASONS[0]!;

  return (
    <section className="py-16 sm:py-20 bg-warm-ivory border-y border-hairline">
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              Interactive Seasonal Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
              Four Seasons of Kashmir
            </h2>
            <p className="text-sm sm:text-base text-muted-slate mt-2">
              Plan around real road access, seasonal blooms, and local weather realities—not generic brochures.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kashmir seasons">
            {SEASONS.map((season) => {
              const Icon = season.icon;
              const isActive = season.key === selected;
              return (
                <button
                  key={season.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(season.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-royal-navy text-snow-white shadow-sm"
                      : "bg-snow-white text-ink-slate border border-hairline hover:border-kashmir-blue"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{season.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-hairline bg-snow-white p-5 sm:p-8 shadow-sm">
          <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden">
            <Image
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-kashmir-blue">
                {current.name} ({current.kashmiriName}) &bull; {current.months}
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif text-ink-slate mt-1">
                {current.headline}
              </h3>
              <p className="text-sm sm:text-base text-muted-slate leading-relaxed mt-3">
                {current.summary}
              </p>
            </div>

            <ul className="space-y-2">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-slate">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-chinar-green shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-warm-ivory p-4 border border-hairline flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-logo-crimson shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-ink-slate leading-relaxed">
                <strong className="font-semibold">Honest Advisory:</strong> {current.advisory}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/plan-my-trip?month=${encodeURIComponent(current.months.split(" ")[0] || "April")}`}
                className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue transition-colors"
              >
                <span>Plan a {current.name} Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {current.bestRoutes.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="inline-flex items-center rounded-full border border-hairline px-4 py-2 text-xs sm:text-sm font-medium text-ink-slate hover:border-kashmir-blue"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
