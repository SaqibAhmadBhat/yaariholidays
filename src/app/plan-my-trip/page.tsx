import type { Metadata } from "next";
import { Suspense } from "react";
import { SmartTripPlanner } from "@/components/planner/SmartTripPlanner";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Smart Kashmir Trip Planner | Build a Custom Day-by-Day Itinerary",
  description:
    "Use Yaari Holidays' deterministic Kashmir itinerary planner to design a realistic day-by-day route accounting for drive times, seasonal pass openings, and family pacing.",
  alternates: { canonical: "/plan-my-trip" },
};

async function PlannerLoader({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const sp = await searchParams;
  return <SmartTripPlanner initialMonth={sp.month || "April"} />;
}

export default function PlanMyTripPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  return (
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
          Build a personalised itinerary tailored to your arrival timing, group size, seasonal road access, and stay preferences—then download as PDF or request an official quote from our Humhama, Srinagar desk.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-sm text-muted-slate">Loading trip planner...</div>}>
        <PlannerLoader searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
