import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPin, Navigation, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactEnquiryClient } from "@/components/enquiry/ContactEnquiryClient";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildWebPageSchema } from "@/data/seo";

export const metadata: Metadata = {
  title: "Contact Yaari Holidays | Humhama, Srinagar Kashmir Office",
  description:
    "Contact Yaari Holidays near Srinagar International Airport (Humhama, 190021). Call +91 9797525630 (Ashiq Hussain) or +91 8899336617 / +91 9149472642 (Ruhaan Nazir Bhat).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: "Contact Yaari Holidays | Srinagar Office",
          description:
            "Call or send a WhatsApp enquiry to Yaari Holidays in Humhama, near Srinagar International Airport.",
          path: "/contact",
        })}
      />
      <div className="editorial-container py-10 sm:py-14 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]}
          />
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Humhama, Srinagar &bull; Near International Airport
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            Contact Yaari Holidays
          </h1>
          <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
            Call our Owner or Sales &amp; Marketing Manager directly, get directions to our Humhama office, or build a formatted WhatsApp enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-hairline bg-snow-white p-6 space-y-5 shadow-sm">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {BUSINESS_INFO.founder.role} (Primary Calling)
                </p>
                <p className="font-serif text-xl text-ink-slate mt-0.5">
                  {BUSINESS_INFO.founder.name}
                </p>
                <a
                  href={BUSINESS_INFO.founder.telHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-kashmir-blue hover:underline mt-1"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.founder.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-hairline">
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {BUSINESS_INFO.salesManager.role}
                </p>
                <p className="font-serif text-xl text-ink-slate mt-0.5">
                  {BUSINESS_INFO.salesManager.name}
                </p>
                <div className="flex flex-col gap-1.5 mt-1">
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

              <div className="pt-4 border-t border-hairline">
                <p className="text-xs uppercase tracking-wider font-semibold text-muted-slate">
                  Office Landline
                </p>
                <a
                  href={BUSINESS_INFO.landline.telHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-kashmir-blue hover:underline mt-1"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.landline.display}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-hairline space-y-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-muted-slate">
                  Head Office Address
                </p>
                <p className="text-sm text-ink-slate flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-logo-crimson shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address.full}</span>
                </p>
                <p className="text-xs text-muted-slate">
                  Coordinates: {BUSINESS_INFO.maps.coordinates.lat}, {BUSINESS_INFO.maps.coordinates.lng}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={BUSINESS_INFO.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-4 py-2 text-xs font-semibold text-snow-white hover:bg-kashmir-blue"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps Directions</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.maps.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-4 py-2 text-xs font-semibold text-ink-slate"
                  >
                    <span>Open Maps Listing</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Suspense fallback={<div className="p-6 text-sm text-muted-slate">Loading enquiry builder...</div>}>
              <ContactEnquiryClient />
            </Suspense>

            <div className="rounded-2xl border border-hairline overflow-hidden bg-warm-ivory">
              <iframe
                title="Yaari Holidays Humhama Srinagar Office Location"
                src={`https://maps.google.com/maps?q=${BUSINESS_INFO.maps.coordinates.lat},${BUSINESS_INFO.maps.coordinates.lng}&z=14&output=embed`}
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
