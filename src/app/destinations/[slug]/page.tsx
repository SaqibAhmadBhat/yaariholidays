import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  AlertCircle,
  Calendar,
  Car,
  Compass,
  Mountain,
  Navigation,
  Plane,
  Train,
} from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { PackageCard } from "@/components/packages/PackageCard";
import { KashmirInteractiveMap } from "@/components/map/KashmirInteractiveMap";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { buildDestinationSchema, buildFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} Travel Guide (${dest.district}, Kashmir)`,
    description: dest.summary,
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: {
      title: `${dest.name} Travel Guide | Yaari Holidays`,
      description: dest.summary,
      images: [{ url: dest.image, alt: dest.imageAlt }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) notFound();

  const relatedPackages = TOUR_PACKAGES.filter((p) =>
    p.destinationSlugs.includes(dest.slug)
  ).slice(0, 3);
  const nearbyDestinations = DESTINATIONS.filter((d) =>
    dest.nearbySlugs.includes(d.slug)
  );

  return (
    <>
      <JsonLd data={buildDestinationSchema(dest)} />
      <JsonLd data={buildFaqSchema(dest.faqs)} />

      {/* Editorial Hero Banner */}
      <section className="relative min-h-[380px] sm:min-h-[450px] flex items-end bg-deep-navy text-snow-white">
        <Image
          src={dest.image}
          alt={dest.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 640px) 480px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/45 to-deep-navy/20" />
        <div className="editorial-container relative z-10 py-10 sm:py-14 space-y-3">
          <p className="text-xs uppercase tracking-widest font-semibold text-warm-ivory/85">
            {dest.region} &bull; {dest.district} District
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif text-snow-white">
            {dest.name}
          </h1>
          <p className="text-base sm:text-lg text-warm-ivory/95 max-w-2xl">
            {dest.tagline}
          </p>
        </div>
      </section>

      <div className="editorial-container py-10 sm:py-14 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/destinations" },
            { name: dest.name, path: `/destinations/${dest.slug}` },
          ]}
        />

        {/* Quick Facts Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-hairline bg-warm-ivory p-4">
            <p className="text-xs uppercase tracking-wider text-muted-slate font-semibold flex items-center gap-1.5">
              <Mountain className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              Altitude
            </p>
            <p className="font-serif text-xl text-ink-slate mt-1">
              ~{dest.altitudeMeters.toLocaleString()} m ASL
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-warm-ivory p-4">
            <p className="text-xs uppercase tracking-wider text-muted-slate font-semibold flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              Distance &amp; Drive
            </p>
            <p className="text-sm font-medium text-ink-slate mt-1 leading-snug">
              {dest.driveDurationText}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-warm-ivory p-4">
            <p className="text-xs uppercase tracking-wider text-muted-slate font-semibold flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
              Best Time to Visit
            </p>
            <p className="text-sm font-medium text-ink-slate mt-1 leading-snug">
              {dest.bestTimeToVisit}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-warm-ivory p-4 flex flex-col justify-between">
            <p className="text-xs uppercase tracking-wider text-muted-slate font-semibold">
              Google Maps Directions
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${dest.coordinates.lat},${dest.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-kashmir-blue hover:underline"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Route ({dest.coordinates.lat.toFixed(3)}, {dest.coordinates.lng.toFixed(3)})</span>
            </a>
          </div>
        </div>

        {/* Main Editorial Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10">
            <section className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                Overview of {dest.name}
              </h2>
              <p className="text-base text-muted-slate leading-relaxed">
                {dest.introduction}
              </p>
            </section>

            {/* Major Attractions */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                Major Attractions &amp; Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.attractions.map((attr) => (
                  <div
                    key={attr.name}
                    className="rounded-xl border border-hairline bg-snow-white p-5 space-y-1.5"
                  >
                    <h3 className="font-serif text-lg text-ink-slate">{attr.name}</h3>
                    <p className="text-sm text-muted-slate leading-relaxed">{attr.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Seasonal Considerations */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                Seasonal Considerations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(["spring", "summer", "autumn", "winter"] as const).map((season) => (
                  <div
                    key={season}
                    className="rounded-xl border border-hairline bg-warm-ivory/60 p-4 space-y-1"
                  >
                    <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                      {season}
                    </p>
                    <p className="text-sm text-ink-slate leading-relaxed">
                      {dest.seasonalNotes[season]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* How to Reach */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                How to Reach {dest.name}
              </h2>
              <div className="space-y-3 rounded-2xl border border-hairline bg-snow-white p-5">
                <p className="text-sm text-ink-slate flex items-start gap-3">
                  <Plane className="h-4 w-4 text-kashmir-blue shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>By Air:</strong> {dest.howToReach.byAir}</span>
                </p>
                <p className="text-sm text-ink-slate flex items-start gap-3">
                  <Train className="h-4 w-4 text-kashmir-blue shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>By Rail:</strong> {dest.howToReach.byRail}</span>
                </p>
                <p className="text-sm text-ink-slate flex items-start gap-3">
                  <Car className="h-4 w-4 text-kashmir-blue shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>By Road:</strong> {dest.howToReach.byRoad}</span>
                </p>
              </div>
            </section>

            {/* Things to Do & Accommodation */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-serif text-ink-slate">Things to Do</h2>
                <ul className="space-y-2 text-sm text-muted-slate">
                  {dest.thingsToDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-chinar-green shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-serif text-ink-slate">Accommodation Guidance</h2>
                <p className="text-sm text-muted-slate leading-relaxed">
                  {dest.accommodationGuidance}
                </p>
              </div>
            </section>

            {/* Permits, Tips & Accessibility */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                Permits, Local Tips &amp; Accessibility
              </h2>
              <div className="rounded-xl border border-logo-crimson/35 bg-logo-crimson/5 p-5 space-y-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-logo-crimson-dark flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Permits, Road Rules &amp; Advisories
                </p>
                <p className="text-sm text-ink-slate leading-relaxed">{dest.permitsAndAccess}</p>
              </div>

              <div className="rounded-xl border border-hairline bg-warm-ivory/60 p-5 space-y-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue flex items-center gap-1.5">
                  <Accessibility className="h-4 w-4" aria-hidden="true" />
                  Accessibility Considerations
                </p>
                <p className="text-sm text-ink-slate leading-relaxed">{dest.accessibilityNotes}</p>
              </div>

              <ul className="space-y-2 text-sm text-muted-slate">
                {dest.localTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-kashmir-blue shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Enquiry Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-hairline bg-warm-ivory p-5 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                Include {dest.name}
              </p>
              <h3 className="font-serif text-2xl text-ink-slate">
                Plan a Trip to {dest.name}
              </h3>
              <p className="text-sm text-muted-slate">
                Get realistic hotel, cab, and seasonal routing advice from our Humhama, Srinagar desk.
              </p>
              <Link
                href={`/plan-my-trip?destination=${encodeURIComponent(dest.slug)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-navy px-4 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Add to Smart Trip Planner</span>
              </Link>
            </div>
            <EnquiryForm
              compact
              defaultDestinations={dest.name}
              sourcePage={`destination:${dest.slug}`}
            />
          </aside>
        </div>

        {/* Interactive Map Section */}
        <section className="space-y-4 pt-4 border-t border-hairline">
          <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
            {dest.name} &amp; Nearby Kashmir Locations
          </h2>
          <KashmirInteractiveMap
            initialSelectedSlug={dest.slug}
            highlightedSlugs={[dest.slug, ...dest.nearbySlugs]}
            heightClass="h-[380px] sm:h-[440px]"
          />
        </section>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <section className="space-y-6 pt-4 border-t border-hairline">
            <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
              Itineraries Featuring {dest.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </section>
        )}

        {/* Nearby Destinations */}
        {nearbyDestinations.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-hairline">
            <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
              Nearby Destinations to Combine
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {nearbyDestinations.map((nd) => (
                <Link
                  key={nd.slug}
                  href={`/destinations/${nd.slug}`}
                  className="rounded-xl border border-hairline bg-snow-white p-4 flex items-center gap-4 hover:border-kashmir-blue transition-colors"
                >
                  <div className="relative h-16 w-20 rounded-lg overflow-hidden shrink-0">
                    <Image src={nd.image} alt={nd.imageAlt} fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-ink-slate">{nd.name}</p>
                    <p className="text-xs text-muted-slate">{nd.altitudeMeters}m &bull; {nd.region}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {dest.faqs.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-hairline max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
              {dest.name} Travel FAQs
            </h2>
            <FaqAccordion faqs={dest.faqs} />
          </section>
        )}
      </div>
    </>
  );
}
