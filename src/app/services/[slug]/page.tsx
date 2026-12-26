import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Info, Phone } from "lucide-react";
import { TRAVEL_SERVICES } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { IndicativeRatesSection } from "@/components/shared/IndicativeRatesSection";
import { buildServiceSchema, buildWebPageSchema } from "@/data/seo";

export async function generateStaticParams() {
  return TRAVEL_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = TRAVEL_SERVICES.find((s) => s.slug === slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} | Kashmir Travel Services`,
    description: svc.summary,
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = TRAVEL_SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const otherServices = TRAVEL_SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={buildServiceSchema(svc)} />
      <JsonLd
        data={buildWebPageSchema({
          title: `${svc.title} | Yaari Holidays`,
          description: svc.summary,
          path: `/services/${svc.slug}`,
        })}
      />

      <div className="editorial-container py-10 sm:py-14 space-y-10">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: svc.shortTitle, path: `/services/${svc.slug}` },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                {svc.category} Enquiry Option
              </p>
              <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate mt-1">
                {svc.title}
              </h1>
              <p className="text-base text-muted-slate leading-relaxed mt-3">
                {svc.details}
              </p>
            </div>

            <div className="rounded-2xl border border-logo-crimson/35 bg-logo-crimson/5 p-5 space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-logo-crimson-dark flex items-center gap-1.5">
                <Info className="h-4 w-4" aria-hidden="true" />
                Operational Advisory
              </p>
              <p className="text-sm text-ink-slate leading-relaxed">
                {svc.importantAdvisory}
              </p>
            </div>

            <div className="rounded-2xl border border-hairline bg-warm-ivory p-5 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                What to Include in Your Request
              </p>
              <p className="text-sm text-ink-slate">
                {svc.enquiryDefaults.specialRequirementsPrompt}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BUSINESS_INFO.founder.telHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-4 py-2 text-xs font-semibold text-snow-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.founder.phone}</span>
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-snow-white px-4 py-2 text-xs font-medium text-ink-slate"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Travel Services</span>
                </Link>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <h2 className="font-serif text-xl text-ink-slate">Other Kashmir Services</h2>
              <div className="flex flex-wrap gap-2">
                {otherServices.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/services/${o.slug}`}
                    className="rounded-full border border-hairline bg-snow-white px-3.5 py-1.5 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
                  >
                    {o.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EnquiryForm
              defaultPackage={svc.enquiryDefaults.selectedPackage || svc.title}
              defaultSpecialRequirements={svc.enquiryDefaults.specialRequirementsPrompt}
            />
          </div>
        </div>

        {(svc.slug === "private-cabs" ||
          svc.slug === "airport-transfers" ||
          svc.slug === "group-and-corporate-tours") && (
          <IndicativeRatesSection variant="transport" />
        )}
      </div>
    </>
  );
}
