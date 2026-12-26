import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { TRAVEL_SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { IndicativeRatesSection } from "@/components/shared/IndicativeRatesSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildWebPageSchema } from "@/data/seo";

export const metadata: Metadata = {
  title: "Kashmir Travel Services | Cabs, Airport Transfers, Hotels & Houseboats",
  description:
    "Enquire with Yaari Holidays for Srinagar Airport transfers, private valley cabs, curated hotels, Dal & Nigeen houseboats, shikara rides, and Gulmarg Gondola planning guidance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: "Kashmir Travel Services | Yaari Holidays",
          description:
            "Airport transfers, private cab arrangements, houseboats, shikara rides, and local sightseeing across Kashmir.",
          path: "/services",
        })}
      />
      <div className="editorial-container py-10 sm:py-14 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Travel Services", path: "/services" },
            ]}
          />
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Modular Kashmir Ground Arrangements
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            Travel Services &amp; Ground Support
          </h1>
          <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
            Whether you need end-to-end holiday planning or specific local assistance—such as Humhama/Srinagar airport pickups, private chauffeur cabs, or Nigeen Lake houseboat reservations—every service below is handled as an enquiry option with honest confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAVEL_SERVICES.map((svc) => (
            <article
              key={svc.slug}
              className="rounded-2xl border border-hairline bg-snow-white p-6 flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {svc.category}
                </p>
                <h2 className="font-serif text-2xl text-ink-slate">
                  <Link href={`/services/${svc.slug}`} className="hover:text-kashmir-blue">
                    {svc.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted-slate leading-relaxed">{svc.details}</p>
                <div className="rounded-xl bg-warm-ivory p-3 border border-hairline flex items-start gap-2 text-xs text-ink-slate">
                  <Info className="h-3.5 w-3.5 text-logo-crimson shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{svc.importantAdvisory}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-hairline flex items-center justify-between gap-2">
                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-navy hover:text-kashmir-blue"
                >
                  <span>Service Guide &amp; Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <IndicativeRatesSection variant="full" />

        <section className="rounded-2xl border border-hairline bg-warm-ivory p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              Custom Service Request
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
              Need a Specific Service Arrangement?
            </h2>
            <p className="text-sm text-muted-slate leading-relaxed">
              Prepare your WhatsApp enquiry below or call our Srinagar coordinators directly for honest confirmation options.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              compact
              defaultPackage="Custom Travel Service Enquiry"
            />
          </div>
        </section>
      </div>
    </>
  );
}
