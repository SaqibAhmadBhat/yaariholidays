import type { Metadata } from "next";
import { Suspense } from "react";
import { SmartTripPlanner } from "@/components/planner/SmartTripPlanner";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildWebPageSchema } from "@/data/seo";

export const metadata: Metadata = {
  title: "Smart Kashmir Trip Planner | Build a Custom Day-by-Day Itinerary",
  description:
    "Use Yaari Holidays' deterministic Kashmir itinerary planner to design a realistic day-by-day route accounting for drive times, seasonal pass openings, and family pacing.",
  alternates: { canonical: "/plan-my-trip" },
};

export default function PlanMyTripPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: "Smart Kashmir Trip Planner | Yaari Holidays",
          description:
            "Build a personalised Kashmir holiday itinerary and prepare a WhatsApp or phone quotation request.",
          path: "/plan-my-trip",
        })}
      />
      <div className="editorial-container py-10 sm:py-14 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Plan My Trip", path: "/plan-my-trip" },
            ]}
          />
          <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
            10-Step Deterministic Kashmir Route Engine
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
            Plan Your Kashmir Holiday
          </h1>
          <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
            Build a suggested itinerary tailored to your arrival timing, group size, seasonal road access, and stay preferences—then export as PDF or review a formatted WhatsApp quotation request.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="min-h-[540px] rounded-2xl border border-hairline bg-snow-white p-8 flex items-center justify-center text-sm text-muted-slate">
              Loading Kashmir Trip Planner...
            </div>
          }
        >
          <SmartTripPlanner />
        </Suspense>
      </div>
    </>
  );
}
