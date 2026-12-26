import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Yaari Holidays | Local Srinagar Travel Specialists",
  description:
    "Meet Yaari Holidays in Humhama, Srinagar—founded by Mr. Ashiq Hussain with Sales & Marketing led by Mr. Ruhaan Nazir Bhat.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 space-y-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Srinagar-Rooted Hospitality
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            Local Accountability Near Srinagar Airport
          </h1>
          <p className="text-base text-muted-slate leading-relaxed">
            <strong>{BUSINESS_INFO.name}</strong> operates directly from Humhama, near Sheikh ul-Alam International Airport in Srinagar. Rather than outsourcing holidays through distant third-party call centres, our team plans and coordinates Kashmir trips on the ground.
          </p>
          <p className="text-base text-muted-slate leading-relaxed">
            We believe great travel planning begins with honesty: transparent quotations tailored to your season, clear briefings on local union cab and Gondola booking rules, and realistic mountain driving times so families and couples genuinely enjoy Kashmir.
          </p>
        </div>

        <div className="lg:col-span-6 relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-hairline">
          <Image
            src="/images/hero/kashmir-dal-lake.webp"
            alt="Char Chinar island on Dal Lake in Srinagar"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-hairline bg-warm-ivory p-6 sm:p-8 space-y-3">
          <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
            {BUSINESS_INFO.founder.role}
          </p>
          <h2 className="font-serif text-2xl text-ink-slate">
            {BUSINESS_INFO.founder.name}
          </h2>
          <p className="text-sm text-muted-slate leading-relaxed">
            Founder and Owner of Yaari Holidays, overseeing regional vendor relationships, houseboat &amp; resort standards, and guest ground support across the Kashmir Valley.
          </p>
          <a
            href={BUSINESS_INFO.founder.telHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-kashmir-blue hover:underline pt-1"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS_INFO.founder.phone}</span>
          </a>
        </div>

        <div className="rounded-2xl border border-hairline bg-warm-ivory p-6 sm:p-8 space-y-3">
          <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
            {BUSINESS_INFO.salesManager.role}
          </p>
          <h2 className="font-serif text-2xl text-ink-slate">
            {BUSINESS_INFO.salesManager.name}
          </h2>
          <p className="text-sm text-muted-slate leading-relaxed">
            Manager – Sales &amp; Marketing, leading bespoke itinerary curation, family &amp; corporate quotations, and client consultations from our Humhama office.
          </p>
          <div className="flex flex-wrap gap-4 pt-1">
            {BUSINESS_INFO.salesManager.phones.map((ph, idx) => (
              <a
                key={ph}
                href={BUSINESS_INFO.salesManager.telHrefs[idx]}
                className="inline-flex items-center gap-2 text-sm font-semibold text-kashmir-blue hover:underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{ph}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-hairline bg-snow-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Head Office &amp; Landline
          </p>
          <h2 className="font-serif text-2xl text-ink-slate">
            Visit or Call Our Humhama Office
          </h2>
          <p className="text-sm text-muted-slate">{BUSINESS_INFO.address.full}</p>
          <p className="text-sm text-ink-slate">
            Landline:{" "}
            <a href={BUSINESS_INFO.landline.telHref} className="font-semibold text-kashmir-blue hover:underline">
              {BUSINESS_INFO.landline.display}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={BUSINESS_INFO.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Directions ({BUSINESS_INFO.maps.coordinates.lat}, {BUSINESS_INFO.maps.coordinates.lng})</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-ivory px-5 py-2.5 text-sm font-medium text-ink-slate"
          >
            <MapPin className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
