import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "lucide-react";
import { KashmirInteractiveMap } from "@/components/map/KashmirInteractiveMap";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BUSINESS_INFO } from "@/data/business";
import { DESTINATIONS } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Interactive Kashmir Travel Map | 18 Valleys, Lakes & Distances",
  description:
    "Explore Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, Gurez, and 12 more Kashmir destinations on our interactive route map with Google Maps directions.",
  alternates: { canonical: "/map" },
};

export default function KashmirMapPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-3 max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Interactive Map", path: "/map" },
            ]}
          />
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Spatial Discovery &amp; Route Planning
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            Interactive Kashmir Map
          </h1>
          <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
            Click any destination marker or valley pill to preview photographs, altitude, realistic driving times from Srinagar, and Google Maps directions—including our Humhama head office pin.
          </p>
        </div>
        <a
          href={BUSINESS_INFO.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue self-start"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Directions to Srinagar Office</span>
        </a>
      </div>

      <KashmirInteractiveMap
        initialSelectedSlug="srinagar"
        showRouteLine={false}
        heightClass="h-[440px] sm:h-[560px]"
      />

      <section className="space-y-4 pt-4 border-t border-hairline">
        <h2 className="text-2xl font-serif text-ink-slate">
          Quick Reference: Distance &amp; Altitude from Srinagar
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-hairline bg-snow-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-warm-ivory border-b border-hairline text-xs uppercase tracking-wider text-muted-slate">
              <tr>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Region / District</th>
                <th className="px-4 py-3">Altitude</th>
                <th className="px-4 py-3">Road Distance</th>
                <th className="px-4 py-3">Best Season</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {DESTINATIONS.map((d) => (
                <tr key={d.slug} className="hover:bg-warm-ivory/40">
                  <td className="px-4 py-3 font-medium">
                    <Link href={`/destinations/${d.slug}`} className="text-kashmir-blue hover:underline">
                      {d.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-slate">{d.region} ({d.district})</td>
                  <td className="px-4 py-3 text-ink-slate">~{d.altitudeMeters}m</td>
                  <td className="px-4 py-3 text-muted-slate">{d.distanceFromSrinagarKm} km</td>
                  <td className="px-4 py-3 text-muted-slate">{d.bestTimeToVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
