import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "18 Kashmir Destinations Guide | Lakes, Valleys & Offbeat Passes",
  description:
    "Explore 18 detailed Kashmir destination guides written by our Srinagar team—including Srinagar, Dal Lake, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, Gurez, and Bangus.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsIndexPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 space-y-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/destinations" },
          ]}
        />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              18 Verified Valley Guides
            </p>
            <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate mt-1">
              Kashmir Destinations
            </h1>
            <p className="text-sm sm:text-base text-muted-slate mt-3 leading-relaxed">
              Every guide below includes realistic Srinagar driving durations, altitude details, local taxi union rules, seasonal road openings, and accessibility guidance.
            </p>
          </div>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue self-start"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Open Interactive Kashmir Map</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DESTINATIONS.map((dest) => (
          <Link
            key={dest.slug}
            href={`/destinations/${dest.slug}`}
            className="group rounded-2xl border border-hairline bg-snow-white overflow-hidden hover:border-kashmir-blue transition-colors flex flex-col shadow-sm"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <Image
                src={dest.image}
                alt={dest.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-deep-navy/85 px-3 py-1 text-xs font-medium text-snow-white">
                {dest.altitudeMeters}m ASL &bull; {dest.distanceFromSrinagarKm} km from Srinagar
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {dest.region} &bull; {dest.district}
                </p>
                <h2 className="font-serif text-2xl text-ink-slate mt-1 group-hover:text-kashmir-blue transition-colors">
                  {dest.name}
                </h2>
                <p className="text-sm text-muted-slate mt-2 line-clamp-2 leading-relaxed">
                  {dest.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-navy pt-2 border-t border-hairline">
                Read full destination guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
