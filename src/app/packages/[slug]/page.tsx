import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Check, Info, X } from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { BUSINESS_INFO } from "@/data/business";
import { PACKAGE_GENERAL_FAQS } from "@/data/faqs";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { PackageActionBar } from "@/components/packages/PackageActionBar";
import { PackageCard } from "@/components/packages/PackageCard";
import { KashmirInteractiveMap } from "@/components/map/KashmirInteractiveMap";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { buildFaqSchema, buildPackageSchema, buildWebPageSchema } from "@/data/seo";

export async function generateStaticParams() {
  return TOUR_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = TOUR_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.title} (${pkg.days}D/${pkg.nights}N)`,
    description: pkg.overview,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} | Yaari Holidays`,
      description: pkg.overview,
      images: [{ url: pkg.heroImage, alt: pkg.title }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = TOUR_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();

  const related = TOUR_PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildPackageSchema(pkg)} />
      <JsonLd
        data={buildWebPageSchema({
          title: `${pkg.title} (${pkg.days}D/${pkg.nights}N) | Yaari Holidays`,
          description: pkg.overview,
          path: `/packages/${pkg.slug}`,
        })}
      />
      <JsonLd data={buildFaqSchema(PACKAGE_GENERAL_FAQS)} />

      <div className="editorial-container py-10 sm:py-14 space-y-10">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Kashmir Packages", path: "/packages" },
            { name: pkg.title, path: `/packages/${pkg.slug}` },
          ]}
        />

        {/* Editorial Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-chinar-green">
            <span>{pkg.days} Days / {pkg.nights} Nights</span>
            <span>&bull;</span>
            <span>{pkg.categories.join(" / ")}</span>
            <span>&bull;</span>
            <span>{pkg.difficulty} Pace</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            {pkg.title}
          </h1>
          <p className="text-sm sm:text-base font-medium text-kashmir-blue">
            Route: {pkg.routeStops.join("  •  ")}
          </p>
          <PackageActionBar pkg={pkg} />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-hairline">
            <Image
              src={pkg.galleryImages[0]?.src || pkg.heroImage}
              alt={pkg.galleryImages[0]?.alt || pkg.title}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 480px, 66vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
            {pkg.galleryImages.slice(1, 3).map((img) => (
              <div
                key={img.src}
                className="relative h-36 sm:h-44 md:h-[184px] rounded-2xl overflow-hidden border border-hairline"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content + Enquiry Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10">
            {/* At-a-Glance Summary */}
            <section className="rounded-2xl border border-hairline bg-warm-ivory p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                    {pkg.rateLabel} &bull; Indicative Package Rate
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-royal-navy mt-0.5">
                    INR {pkg.indicativeRateInr.toLocaleString("en-IN")}{" "}
                    <span className="text-sm font-sans font-normal text-muted-slate">
                      / Per Person
                    </span>
                  </p>
                  <p className="text-xs text-muted-slate mt-0.5">
                    {pkg.rateBasisNote} &bull; {BUSINESS_INFO.priceDisclaimer}
                  </p>
                </div>
                <span className="rounded-full bg-snow-white border border-hairline px-3.5 py-1 text-xs font-medium text-ink-slate">
                  Requires Confirmation
                </span>
              </div>
              <p className="text-sm sm:text-base text-ink-slate leading-relaxed">
                {pkg.overview}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm pt-2">
                <div>
                  <strong className="text-ink-slate">Seasonal Suitability:</strong>{" "}
                  <span className="text-muted-slate">{pkg.bestMonthsLabel}</span>
                </div>
                <div>
                  <strong className="text-ink-slate">Meals:</strong>{" "}
                  <span className="text-muted-slate">{pkg.mealPlanSummary}</span>
                </div>
                <div>
                  <strong className="text-ink-slate">Stay Tiers:</strong>{" "}
                  <span className="text-muted-slate">{pkg.accommodationOptions.join(", ")}</span>
                </div>
                <div>
                  <strong className="text-ink-slate">Transport:</strong>{" "}
                  <span className="text-muted-slate">{pkg.transportOptions.join(", ")}</span>
                </div>
              </div>
            </section>

            {/* Day-by-Day Itinerary */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                Day-by-Day Suggested Itinerary
              </h2>
              <div className="space-y-4">
                {pkg.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-2xl border border-hairline bg-snow-white p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-kashmir-blue">
                        Day {day.day} &bull; {day.driveSummary}
                      </span>
                      <span className="rounded-full bg-warm-ivory border border-hairline px-3 py-1 text-xs font-medium text-ink-slate">
                        Overnight: {day.overnight}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ink-slate">
                      {day.title}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-muted-slate">
                      {day.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-chinar-green shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-muted-slate">
                      <span>Meals: {day.meals}</span>
                      {day.notes && (
                        <span className="inline-flex items-center gap-1 text-logo-crimson">
                          <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          {day.notes}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-3">
                <h2 className="font-serif text-2xl text-ink-slate">Inclusions</h2>
                <ul className="space-y-2 text-sm text-muted-slate">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-chinar-green shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-3">
                <h2 className="font-serif text-2xl text-ink-slate">Exclusions &amp; Local Fees</h2>
                <ul className="space-y-2 text-sm text-muted-slate">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <X className="h-4 w-4 text-logo-crimson shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Optional Activities & Notes */}
            <section className="rounded-2xl border border-hairline bg-warm-ivory/60 p-6 space-y-3">
              <h2 className="font-serif text-2xl text-ink-slate">
                Optional Add-ons &amp; Planning Notes
              </h2>
              <p className="text-sm text-muted-slate">
                <strong>Optional Experiences:</strong> {pkg.optionalActivities.join(" • ")}
              </p>
              <ul className="space-y-1.5 text-sm text-ink-slate">
                {pkg.importantNotes.map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <Info className="h-4 w-4 text-kashmir-blue shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Quote Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-royal-navy/25 bg-warm-ivory p-5 space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                Request Quotation
              </p>
              <h3 className="font-serif text-2xl text-ink-slate">
                Personalise This Package
              </h3>
              <p className="text-xs sm:text-sm text-muted-slate">
                All packages are tailored around your dates and confirmed individually with no hidden charges.
              </p>
            </div>
            <EnquiryForm
              compact
              defaultPackage={`${pkg.title} (${pkg.days}D/${pkg.nights}N)`}
              defaultDestinations={pkg.routeStops.join(", ")}
              sourcePage={`package:${pkg.slug}`}
            />
          </aside>
        </div>

        {/* Route Map */}
        <section className="space-y-4 pt-6 border-t border-hairline">
          <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
            Interactive Route Map
          </h2>
          <KashmirInteractiveMap
            highlightedSlugs={pkg.destinationSlugs}
            initialSelectedSlug={pkg.destinationSlugs[0] || "srinagar"}
            showRouteLine
            heightClass="h-[380px] sm:h-[440px]"
          />
        </section>

        {/* Related Packages */}
        <section className="space-y-6 pt-6 border-t border-hairline">
          <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
            Related Kashmir Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </section>

        {/* Package FAQs */}
        <section className="space-y-4 pt-6 border-t border-hairline max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
            Package Customisation &amp; Booking FAQs
          </h2>
          <FaqAccordion faqs={PACKAGE_GENERAL_FAQS} />
        </section>
      </div>
    </>
  );
}
