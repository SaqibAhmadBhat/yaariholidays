"use client";

import Link from "next/link";
import { Car, Info, IndianRupee, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  INDICATIVE_PACKAGE_RATES,
  RATE_GUIDE_META,
  REGULATED_ADDON_GUIDANCE,
  VEHICLE_TRANSFER_BENCHMARKS,
} from "@/data/rates";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/business";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface IndicativeRatesSectionProps {
  /** Whether to show full package + vehicle tables or a compact transport-focused view. */
  variant?: "full" | "transport";
}

export function IndicativeRatesSection({
  variant = "full",
}: IndicativeRatesSectionProps) {
  const { t, ui } = useLanguage();
  const quoteWhatsAppHref = buildWhatsAppLink(
    `Hello Yaari Holidays, I checked your ${
      variant === "transport"
        ? "cab & ground transfer"
        : "indicative Kashmir budget"
    } reference guide. Could you share a personalised quotation for my travel dates?`
  );

  return (
    <section
      id="indicative-rates"
      aria-labelledby="indicative-rates-heading"
      className="rounded-2xl border border-hairline bg-warm-ivory p-6 sm:p-10 space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
            Transparent Planning Guide &bull; Reviewed {RATE_GUIDE_META.lastReviewed}
          </p>
          <h2
            id="indicative-rates-heading"
            className="text-2xl sm:text-4xl font-serif text-ink-slate"
          >
            {ui.ratesTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
            {ui.ratesSubtitle}
          </p>
        </div>

        {quoteWhatsAppHref ? (
          <a
            href={quoteWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-chinar-green px-5 py-2.5 text-sm font-semibold text-snow-white hover:bg-chinar-green/90 self-start shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.sections.requestQuote || BUSINESS_INFO.priceDisclaimer}</span>
          </a>
        ) : (
          <a
            href={BUSINESS_INFO.founder.telHref}
            className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue self-start shrink-0"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{t.sections.callNow} {BUSINESS_INFO.founder.phone}</span>
          </a>
        )}
      </div>

      {/* Mandatory Transparency Notice */}
      <div className="rounded-xl border border-logo-crimson/35 bg-snow-white p-4 flex items-start gap-3">
        <Info
          className="h-4 w-4 text-logo-crimson shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs sm:text-sm text-ink-slate leading-relaxed">
          <strong className="font-semibold">Honest Quote Policy:</strong>{" "}
          {RATE_GUIDE_META.disclaimer}
        </p>
      </div>

      {variant === "full" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <IndianRupee
              className="h-4 w-4 text-royal-navy"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl sm:text-2xl text-ink-slate">
              Indicative Per-Person Market Ranges (Srinagar &amp; Jammu Hubs)
            </h3>
          </div>

          {/* Mobile Stacked Cards (zero horizontal scrolling on phones) */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {INDICATIVE_PACKAGE_RATES.map((row) => (
              <article
                key={row.id}
                className="rounded-xl border border-hairline bg-snow-white p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold text-kashmir-blue uppercase tracking-wider">
                      {row.duration}
                    </span>
                    <h4 className="font-serif text-lg text-ink-slate font-medium mt-0.5">
                      {row.suggestedSlug ? (
                        <Link
                          href={`/packages/${row.suggestedSlug}`}
                          className="hover:text-kashmir-blue underline decoration-hairline underline-offset-4"
                        >
                          {row.circuitTitle}
                        </Link>
                      ) : (
                        row.circuitTitle
                      )}
                    </h4>
                  </div>
                  <div className="rounded-lg bg-warm-ivory px-3 py-1.5 border border-hairline text-right shrink-0">
                    <span className="block font-semibold text-sm text-royal-navy">
                      {row.indicativeRangeInr}
                    </span>
                    <span className="block text-[10px] text-muted-slate">
                      per person*
                    </span>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-1.5 text-xs border-t border-hairline pt-2.5">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-slate">Pickup Hub:</dt>
                    <dd className="text-ink-slate font-medium text-right">{row.pickupDrop}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-slate">Meal Plan:</dt>
                    <dd className="text-ink-slate font-medium text-right">{row.mealPlan}</dd>
                  </div>
                </dl>

                <p className="text-xs text-muted-slate leading-relaxed border-t border-hairline pt-2">
                  <span className="text-ink-slate">{row.stayTierNote}.</span>{" "}
                  {row.excludesNote}.
                </p>
              </article>
            ))}
          </div>

          {/* Tablet & Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-hairline bg-snow-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-hairline bg-warm-ivory/60 text-xs uppercase tracking-wider text-muted-slate">
                  <th className="py-3.5 px-4 font-semibold">Duration &amp; Circuit</th>
                  <th className="py-3.5 px-4 font-semibold">Pickup / Drop Hub</th>
                  <th className="py-3.5 px-4 font-semibold">Meal Basis</th>
                  <th className="py-3.5 px-4 font-semibold">Market Benchmark*</th>
                  <th className="py-3.5 px-4 font-semibold">Stay Tier &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-sm">
                {INDICATIVE_PACKAGE_RATES.map((row) => (
                  <tr key={row.id} className="hover:bg-warm-ivory/35 align-top">
                    <td className="py-4 px-4">
                      <span className="inline-block text-xs font-semibold text-kashmir-blue uppercase tracking-wide">
                        {row.duration}
                      </span>
                      <p className="font-serif text-base text-ink-slate font-medium mt-0.5">
                        {row.suggestedSlug ? (
                          <Link
                            href={`/packages/${row.suggestedSlug}`}
                            className="hover:text-kashmir-blue underline decoration-hairline underline-offset-4"
                          >
                            {row.circuitTitle}
                          </Link>
                        ) : (
                          row.circuitTitle
                        )}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs sm:text-sm text-ink-slate">
                      {row.pickupDrop}
                    </td>
                    <td className="py-4 px-4 text-xs sm:text-sm text-ink-slate whitespace-nowrap">
                      {row.mealPlan}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-block font-semibold text-royal-navy whitespace-nowrap">
                        {row.indicativeRangeInr}
                      </span>
                      <p className="text-[11px] text-muted-slate mt-0.5">
                        per person (indicative)
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs text-muted-slate leading-relaxed max-w-xs">
                      <p className="text-ink-slate">{row.stayTierNote}.</p>
                      <p className="mt-1">{row.excludesNote}.</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Private Cab & Tempo Traveller Guide */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Car className="h-4 w-4 text-royal-navy" aria-hidden="true" />
          <h3 className="font-serif text-xl sm:text-2xl text-ink-slate">
            Private Cab, SUV &amp; Coach Rental Guidance
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VEHICLE_TRANSFER_BENCHMARKS.map((veh) => (
            <div
              key={veh.id}
              className="rounded-xl border border-hairline bg-snow-white p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-chinar-green">
                  {veh.seatingCapacity}
                </p>
                <h4 className="font-serif text-lg text-ink-slate">
                  {veh.vehicleClass}
                </h4>
                <p className="text-xs text-muted-slate leading-relaxed">
                  <strong className="text-ink-slate">Best for:</strong>{" "}
                  {veh.bestFor}.
                </p>
                <p className="text-xs text-muted-slate leading-relaxed">
                  <strong className="text-ink-slate">Routes:</strong>{" "}
                  {veh.routeCoverage}.
                </p>
                <p className="text-xs text-muted-slate leading-relaxed">
                  <strong className="text-ink-slate">Quotation basis:</strong>{" "}
                  {veh.tariffBasis}.
                </p>
              </div>
              <p className="pt-2 border-t border-hairline text-[11px] text-logo-crimson-dark leading-relaxed">
                {veh.localUnionNote}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Local Union, Gondola & Booking Standards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {REGULATED_ADDON_GUIDANCE.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-hairline bg-snow-white p-4 space-y-1.5"
          >
            <p className="text-[11px] uppercase tracking-wider font-semibold text-kashmir-blue flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.authorityOrRule}</span>
            </p>
            <h4 className="font-serif text-base text-ink-slate font-medium">
              {item.title}
            </h4>
            <p className="text-xs text-muted-slate leading-relaxed">
              {item.planningGuidance}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
