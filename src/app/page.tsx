import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { TourFinder } from "@/components/home/TourFinder";
import { SeasonalGuide } from "@/components/home/SeasonalGuide";
import { PackageCard } from "@/components/packages/PackageCard";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { TOUR_PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";
import { TRAVEL_SERVICES } from "@/data/services";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { BUSINESS_INFO } from "@/data/business";
import { buildFaqSchema } from "@/lib/seo";

const HOME_FAQS = [
  {
    question: "Why do Yaari Holidays packages say 'Request a personalised quote' instead of fixed prices?",
    answer:
      "Kashmir hotel tariffs, houseboat heating requirements, vehicle sizing, and seasonal demand vary markedly between spring tulips, summer peaks, autumn, and winter snow months. Rather than displaying misleading starting prices, our Srinagar team prepares a transparent, itemised quote tailored to your exact travel dates and room preferences.",
  },
  {
    question: "Are outside cabs allowed into Aru Valley, Betaab Valley, or snowy Gulmarg climbs?",
    answer:
      "No. Under local Kashmir transport union rules, Srinagar cabs drop guests at Pahalgam town, and local Pahalgam Union taxis handle Aru, Betaab, and Chandanwari at fixed stand rates. Similarly, during heavy Gulmarg winter snow, traffic police require 4x4 snow-chained cabs from Tangmarg.",
  },
  {
    question: "How do I book Gulmarg Gondola tickets safely?",
    answer:
      "Book directly on the official Jammu & Kashmir Cable Car Corporation portal (jammukashmircablecar.com). Phase 2 tickets require your Phase 1 Transaction ID for the same date, and the ropeway closes every 2nd and 4th Monday for scheduled maintenance.",
  },
  {
    question: "Do prepaid SIM cards from outside Jammu & Kashmir work in Srinagar?",
    answer:
      "No. Out-of-state prepaid mobile connections do not latch onto regional networks in Jammu & Kashmir. Bring an active postpaid mobile number for seamless calls, UPI, and maps throughout your stay.",
  },
  {
    question: "Where is the Yaari Holidays office located?",
    answer:
      "Our office is located near Srinagar International Airport in Humhama, Srinagar, Jammu and Kashmir – 190021, allowing quick personal coordination upon arrival and throughout your journey.",
  },
];

const FEATURED_DEST_SLUGS = [
  "srinagar",
  "gulmarg",
  "pahalgam",
  "sonamarg",
  "doodhpathri",
  "gurez-valley",
  "dal-lake",
  "aharbal",
];

export default function HomePage() {
  const featuredPackages = TOUR_PACKAGES.filter((p) => p.featured).slice(0, 6);
  const featuredDestinations = FEATURED_DEST_SLUGS.map((slug) =>
    DESTINATIONS.find((d) => d.slug === slug)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));
  const featuredArticles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <>
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* B. Cinematic Hero */}
      <HeroCarousel />

      {/* C. Intelligent Tour Finder */}
      <TourFinder />

      {/* D. Featured Kashmir Packages */}
      <section className="py-16 sm:py-20">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                Curated Suggested Itineraries
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
                Featured Kashmir Packages
              </h2>
              <p className="text-sm sm:text-base text-muted-slate mt-2">
                Thoughtfully paced journeys from 3 to 10 days—every itinerary is customisable around your arrival flight, hotel tier, and season.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-ivory px-5 py-2.5 text-sm font-medium text-ink-slate hover:border-kashmir-blue self-start md:self-auto"
            >
              <span>View All Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Explore Kashmir Destinations */}
      <section className="py-16 sm:py-20 bg-snow-white border-t border-hairline">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                18 Regional Destination Guides
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
                Explore Kashmir&apos;s Lakes, Valleys &amp; Passes
              </h2>
              <p className="text-sm sm:text-base text-muted-slate mt-2">
                From iconic houseboat channels in Srinagar to offbeat pine pastures in Doodhpathri and frontier passes in Gurez.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/map"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-4 py-2.5 text-sm font-medium text-ink-slate hover:border-kashmir-blue"
              >
                <MapPin className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
                <span>Interactive Map</span>
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-medium text-snow-white hover:bg-kashmir-blue"
              >
                <span>All 18 Destinations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDestinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group relative rounded-2xl overflow-hidden border border-hairline h-72 flex items-end bg-deep-navy"
              >
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/30 to-transparent" />
                <div className="relative z-10 p-5 text-snow-white">
                  <p className="text-[11px] uppercase tracking-wider text-warm-ivory/80 font-semibold">
                    {dest.region} &bull; {dest.altitudeMeters}m
                  </p>
                  <h3 className="text-xl font-serif mt-0.5">{dest.name}</h3>
                  <p className="text-xs text-warm-ivory/85 mt-1 line-clamp-2">
                    {dest.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. Interactive Seasonal Travel Guide */}
      <SeasonalGuide />

      {/* G. Personalised Itinerary Builder Callout */}
      <section className="py-16 sm:py-20 bg-deep-navy text-snow-white kashmir-lattice">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-warm-ivory/80">
              10-Step Smart Trip Planner
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-snow-white">
              Design a Realistic Kashmir Itinerary in Minutes
            </h2>
            <p className="text-sm sm:text-base text-warm-ivory/85 leading-relaxed max-w-2xl">
              Instead of guessing how far Gulmarg sits from Pahalgam or which passes close in winter, build a day-by-day route calibrated to your arrival timing, children or family pace, and seasonal road access—then send it straight to our Humhama desk for a formal quotation.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/plan-my-trip"
                className="inline-flex items-center gap-2 rounded-full bg-snow-white px-6 py-3 text-sm font-semibold text-royal-navy hover:bg-warm-ivory transition-colors"
              >
                <Compass className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
                <span>Launch Smart Trip Planner</span>
              </Link>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-full border border-snow-white/30 px-6 py-3 text-sm font-medium text-snow-white hover:bg-snow-white/10 transition-colors"
              >
                <span>Open Kashmir Route Map</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-sm">
            {[
              { label: "Flight-Aware Day 1", desc: "Adjusts Day 1 sightseeing to morning vs. evening Srinagar landings." },
              { label: "Pass & Permit Rules", desc: "Flags Gurez Razdan Pass closures, Dachigam Tuesdays & union cabs." },
              { label: "Minimal Hotel Moves", desc: "Clusters Aru, Betaab & Pahalgam together to reduce packing fatigue." },
              { label: "Save & Export PDF", desc: "Save shortlists locally, edit titles, or download a clean PDF brief." },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-snow-white/15 bg-snow-white/10 backdrop-blur-sm p-4"
              >
                <p className="font-serif text-base font-medium text-snow-white">{item.label}</p>
                <p className="text-xs text-warm-ivory/80 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Services & Experiences */}
      <section className="py-16 sm:py-20">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                On-Ground Kashmir Support
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
                Travel Services &amp; Experiences
              </h2>
              <p className="text-sm sm:text-base text-muted-slate mt-2">
                Enquire for full holiday coordination or individual arrangements—from Srinagar Airport pickups to houseboats and private valley cabs.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-kashmir-blue hover:underline"
            >
              <span>Explore all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRAVEL_SERVICES.slice(0, 6).map((svc) => (
              <div
                key={svc.slug}
                className="rounded-2xl border border-hairline bg-warm-ivory/50 p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                    {svc.category}
                  </p>
                  <h3 className="text-xl font-serif text-ink-slate mt-1">{svc.title}</h3>
                  <p className="text-sm text-muted-slate mt-2 leading-relaxed">{svc.summary}</p>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(svc.enquiryDefaults.selectedPackage || svc.title)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-navy hover:text-kashmir-blue"
                >
                  <span>Enquire for {svc.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Why Choose Yaari Holidays & J. Authentic Feedback */}
      <section className="py-16 sm:py-20 bg-warm-ivory border-y border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                Local Accountability in Humhama, Srinagar
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
                Why Travellers Plan With Yaari Holidays
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Users,
                  title: "Founder & Manager Direct Access",
                  text: `Speak directly with ${BUSINESS_INFO.founder.name} (${BUSINESS_INFO.founder.role}) or ${BUSINESS_INFO.salesManager.name} (${BUSINESS_INFO.salesManager.role})—never anonymous call centres.`,
                },
                {
                  icon: MapPin,
                  title: "Steps from Srinagar Airport",
                  text: "Our Humhama office sits right near Sheikh ul-Alam International Airport for swift arrival support and on-ground troubleshooting.",
                },
                {
                  icon: ShieldCheck,
                  title: "No Fake Prices or Guarantees",
                  text: "We quote transparently per season, explain Pahalgam union cab & JKCCC Gondola rules upfront, and never fabricate snowfall guarantees.",
                },
                {
                  icon: Sparkles,
                  title: "Tailored Pacing Across 18 Valleys",
                  text: "From serene Nigeen houseboats to Gurez, Bangus, Doodhpathri, and Aharbal—every route is grounded in real Kashmiri driving conditions.",
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-hairline bg-snow-white p-5 space-y-2"
                  >
                    <Icon className="h-5 w-5 text-kashmir-blue" aria-hidden="true" />
                    <h3 className="font-serif text-lg text-ink-slate">{pillar.title}</h3>
                    <p className="text-sm text-muted-slate leading-relaxed">{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* J. Verified Feedback & Google Business Profile */}
          <div className="lg:col-span-5 rounded-2xl border border-hairline bg-snow-white p-6 sm:p-8 space-y-5 shadow-sm">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                Verified Local Presence
              </p>
              <h3 className="text-2xl font-serif text-ink-slate mt-1">
                Verified Business Location &amp; Reviews
              </h3>
              <p className="text-sm text-muted-slate mt-2 leading-relaxed">
                We never display fabricated testimonials or synthetic star ratings. View our verified Humhama Google Maps location directly or speak with our Srinagar team before confirming any travel plan.
              </p>
            </div>

            <div className="rounded-xl bg-warm-ivory p-4 border border-hairline space-y-2 text-sm">
              <p className="font-semibold text-ink-slate">Yaari Holidays — Head Office</p>
              <p className="text-muted-slate text-xs leading-relaxed">{BUSINESS_INFO.address.full}</p>
              <p className="text-xs text-muted-slate">
                Verified Coordinates: {BUSINESS_INFO.maps.coordinates.lat}, {BUSINESS_INFO.maps.coordinates.lng}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.maps.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-4 py-2.5 text-xs font-semibold text-snow-white hover:bg-kashmir-blue"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Google Maps Listing</span>
              </a>
              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-4 py-2.5 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* K. Travel Guides & Articles */}
      <section className="py-16 sm:py-20">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                Kashmir Travel Journal
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
                Practical Guides Written in Srinagar
              </h2>
              <p className="text-sm sm:text-base text-muted-slate mt-2">
                15 research-backed guides on seasonal weather, Gondola bookings, local transport rules, and offbeat valleys.
              </p>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-kashmir-blue hover:underline"
            >
              <span>Read all 15 guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group rounded-2xl border border-hairline bg-snow-white overflow-hidden hover:border-kashmir-blue transition-colors flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                      {article.category} &bull; {article.readTimeMinutes} min read
                    </p>
                    <h3 className="font-serif text-xl text-ink-slate mt-1.5 group-hover:text-kashmir-blue transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-slate mt-2 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-royal-navy">
                    Read article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* L. Frequently Asked Questions */}
      <section className="py-16 sm:py-20 bg-warm-ivory border-t border-hairline">
        <div className="editorial-container max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              Before You Travel
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </div>
      </section>

      {/* M. Contact & Consultation Section */}
      <section className="py-16 sm:py-20">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
              Direct Consultation
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-ink-slate">
              Speak With Our Srinagar Team
            </h2>
            <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
              Share your preferred travel month, group size, and stay preferences to receive a tailored quotation directly from our Humhama office.
            </p>

            <div className="rounded-2xl border border-hairline bg-warm-ivory p-5 space-y-4 text-sm">
              <div>
                <p className="text-xs text-muted-slate">{BUSINESS_INFO.founder.role}</p>
                <p className="font-semibold text-ink-slate">{BUSINESS_INFO.founder.name}</p>
                <a href={BUSINESS_INFO.founder.telHref} className="inline-flex items-center gap-1.5 text-kashmir-blue font-medium hover:underline">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.founder.phone}</span>
                </a>
              </div>
              <div>
                <p className="text-xs text-muted-slate">{BUSINESS_INFO.salesManager.role}</p>
                <p className="font-semibold text-ink-slate">{BUSINESS_INFO.salesManager.name}</p>
                <div className="flex flex-wrap gap-3">
                  {BUSINESS_INFO.salesManager.phones.map((ph, idx) => (
                    <a key={ph} href={BUSINESS_INFO.salesManager.telHrefs[idx]} className="inline-flex items-center gap-1.5 text-kashmir-blue font-medium hover:underline">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ph}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-slate">Office Landline &amp; Location</p>
                <a href={BUSINESS_INFO.landline.telHref} className="inline-flex items-center gap-1.5 text-kashmir-blue font-medium hover:underline">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.landline.display}</span>
                </a>
                <p className="text-xs text-muted-slate mt-1">{BUSINESS_INFO.address.full}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm sourcePage="homepage" />
          </div>
        </div>
      </section>
    </>
  );
}
