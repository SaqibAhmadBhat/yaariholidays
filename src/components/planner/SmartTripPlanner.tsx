"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Info,
  MapPin,
  Plus,
  RotateCcw,
  Scale,
  Share2,
  Trash2,
} from "lucide-react";
import type { GeneratedItinerary, PlannerInput } from "@/types";
import { DESTINATIONS } from "@/data/destinations";
import { generateDeterministicItinerary } from "@/lib/planner";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { downloadCustomPlanPdf } from "@/lib/pdf";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const INTEREST_OPTIONS = [
  "Lakes & Houseboats",
  "Mughal Gardens & Heritage",
  "Snow & Gondola",
  "Family Meadows",
  "Honeymoon Serenity",
  "Offbeat Valleys",
  "Wildlife & Birding",
  "Landscape Photography",
];

const ACCOMMODATIONS: PlannerInput["accommodationTier"][] = [
  "Budget & Homestay",
  "Comfort Boutique",
  "Heritage Houseboat & 4-Star",
  "Luxury & Premium Resorts",
];

const TRANSPORTS: PlannerInput["transportType"][] = [
  "Private Sedan",
  "Private SUV (Innova / Crysta)",
  "Tempo Traveller (Group)",
  "Cab on Point-to-Point Basis",
];

const ARRIVAL_WINDOWS: PlannerInput["arrivalWindow"][] = [
  "Morning (Before 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (After 4:00 PM)",
];

const STEP_LABELS = [
  "Travel Timing",
  "Travellers",
  "Destinations",
  "Interests & Pace",
  "Stay Preference",
  "Transport",
  "Optional Budget",
  "Generated Itinerary",
  "Edit & Compare",
  "WhatsApp Quote",
];

export function SmartTripPlanner() {
  const searchParams = useSearchParams();
  const paramMonth = searchParams.get("month") || "April";
  const paramDest = searchParams.get("destination");

  const { saveCustomPlan } = useSavedTrips();
  const [step, setStep] = useState(1);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showCompareAlt, setShowCompareAlt] = useState(false);
  const [addDestSlug, setAddDestSlug] = useState("sonamarg");

  const initialDests = useMemo(() => {
    const base = ["srinagar", "gulmarg", "pahalgam"];
    if (paramDest && DESTINATIONS.some((d) => d.slug === paramDest) && !base.includes(paramDest)) {
      return [...base, paramDest];
    }
    return base;
  }, [paramDest]);

  const [input, setInput] = useState<PlannerInput>({
    travelMonth: MONTHS.includes(paramMonth) ? paramMonth : "April",
    startDate: "",
    adults: 2,
    children: 0,
    selectedDestinations: initialDests,
    interests: ["Lakes & Houseboats", "Family Meadows"],
    accommodationTier: "Heritage Houseboat & 4-Star",
    transportType: "Private SUV (Innova / Crysta)",
    pace: "Balanced",
    durationDays: 5,
    arrivalWindow: "Afternoon (12:00 PM – 4:00 PM)",
    budgetNote: "",
  });

  const [plan, setPlan] = useState<GeneratedItinerary | null>(null);

  const alternativePlan = useMemo(() => {
    if (!plan) return null;
    const altDays = Math.min(12, input.durationDays + 1);
    return generateDeterministicItinerary({
      ...input,
      durationDays: altDays,
      pace: "Relaxed",
    });
  }, [plan, input]);

  const toggleDest = (slug: string) => {
    setInput((prev) => ({
      ...prev,
      selectedDestinations: prev.selectedDestinations.includes(slug)
        ? prev.selectedDestinations.filter((s) => s !== slug)
        : [...prev.selectedDestinations, slug],
    }));
  };

  const toggleInterest = (interest: string) => {
    setInput((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleGenerate = () => {
    const generated = generateDeterministicItinerary(input);
    setPlan(generated);
    setStep(8);
  };

  const handleAddDestinationAndRebuild = () => {
    if (!input.selectedDestinations.includes(addDestSlug)) {
      const nextDests = [...input.selectedDestinations, addDestSlug];
      const nextInput = { ...input, selectedDestinations: nextDests };
      setInput(nextInput);
      setPlan(generateDeterministicItinerary(nextInput));
    }
  };

  const handleRemoveDestinationAndRebuild = (slug: string) => {
    const nextDests = input.selectedDestinations.filter((s) => s !== slug);
    const nextInput = { ...input, selectedDestinations: nextDests };
    setInput(nextInput);
    setPlan(generateDeterministicItinerary(nextInput));
  };

  const updateDayTitle = (dayNum: number, newTitle: string) => {
    if (!plan) return;
    setPlan({
      ...plan,
      days: plan.days.map((d) => (d.day === dayNum ? { ...d, title: newTitle } : d)),
    });
  };

  const moveActivity = (dayNum: number, actIdx: number, direction: -1 | 1) => {
    if (!plan) return;
    setPlan({
      ...plan,
      days: plan.days.map((d) => {
        if (d.day !== dayNum) return d;
        const target = actIdx + direction;
        if (target < 0 || target >= d.activities.length) return d;
        const nextActs = [...d.activities];
        const tmp = nextActs[actIdx]!;
        nextActs[actIdx] = nextActs[target]!;
        nextActs[target] = tmp;
        return { ...d, activities: nextActs };
      }),
    });
  };

  const handleSave = () => {
    if (!plan) return;
    saveCustomPlan(plan);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleShare = async () => {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(plan.summaryText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 3000);
    } catch {
      // Clipboard blocked gracefully
    }
  };

  const unselectedDests = DESTINATIONS.filter(
    (d) => !input.selectedDestinations.includes(d.slug)
  );

  return (
    <div className="rounded-2xl border border-hairline bg-snow-white shadow-sm overflow-hidden">
      {/* Stepper Header */}
      <div className="bg-deep-navy text-snow-white px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-warm-ivory/75 font-semibold">
              Step {step} of 10 &bull; {STEP_LABELS[step - 1]}
            </p>
            <h2 className="text-xl sm:text-2xl font-serif mt-0.5">
              Suggested Kashmir Trip Planner
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setPlan(null);
              setShowCompareAlt(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-snow-white/30 px-3 py-1.5 text-xs font-medium hover:bg-snow-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Start Over</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-10 gap-1.5" aria-label="Planner progress">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = num <= step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (num <= 7 || plan) setStep(num);
                }}
                disabled={num > 7 && !plan}
                title={`Step ${num}: ${label}`}
                aria-label={`Step ${num}: ${label}`}
                className={`h-2 rounded-full transition-colors ${
                  active ? "bg-logo-crimson" : "bg-snow-white/25"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Step Body */}
      <div className="p-5 sm:p-8 space-y-6">
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 1: Travel Month, Dates &amp; Trip Length
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Our local planner accounts for seasonal mountain pass rules and Srinagar arrival timing.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold text-ink-slate mb-1.5">Travel Month</span>
                <select
                  value={input.travelMonth}
                  onChange={(e) => setInput({ ...input, travelMonth: e.target.value })}
                  className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3 py-2.5 text-sm"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-ink-slate mb-1.5">Arrival Date (Optional)</span>
                <input
                  type="date"
                  value={input.startDate}
                  onChange={(e) => setInput({ ...input, startDate: e.target.value })}
                  className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-ink-slate mb-1.5">Duration (Days)</span>
                <select
                  value={input.durationDays}
                  onChange={(e) => setInput({ ...input, durationDays: Number(e.target.value) })}
                  className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3 py-2.5 text-sm"
                >
                  {[3, 4, 5, 6, 7, 8, 9, 10, 12].map((d) => (
                    <option key={d} value={d}>{d} Days / {d - 1} Nights</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-ink-slate mb-1.5">Srinagar Arrival Window</span>
                <select
                  value={input.arrivalWindow}
                  onChange={(e) =>
                    setInput({ ...input, arrivalWindow: e.target.value as PlannerInput["arrivalWindow"] })
                  }
                  className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3 py-2.5 text-sm"
                >
                  {ARRIVAL_WINDOWS.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 2: Number of Adults &amp; Children
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Family groups with children receive gentler arrival transitions and minimal hotel changes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
              <div className="rounded-xl border border-hairline bg-warm-ivory/50 p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-ink-slate">Adults</p>
                  <p className="text-xs text-muted-slate">Age 12+ years</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => setInput({ ...input, adults: Math.max(1, input.adults - 1) })}
                    className="h-9 w-9 rounded-full border border-hairline bg-snow-white font-semibold"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-semibold">{input.adults}</span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => setInput({ ...input, adults: Math.min(30, input.adults + 1) })}
                    className="h-9 w-9 rounded-full border border-hairline bg-snow-white font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-hairline bg-warm-ivory/50 p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-ink-slate">Children</p>
                  <p className="text-xs text-muted-slate">Under 12 years</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => setInput({ ...input, children: Math.max(0, input.children - 1) })}
                    className="h-9 w-9 rounded-full border border-hairline bg-snow-white font-semibold"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-semibold">{input.children}</span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => setInput({ ...input, children: Math.min(20, input.children + 1) })}
                    className="h-9 w-9 rounded-full border border-hairline bg-snow-white font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 3: Choose Kashmir Destinations
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Select valleys, lakes, and gardens. Geographic neighbours are clustered logically to reduce unnecessary road hours.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DESTINATIONS.map((dest) => {
                const selected = input.selectedDestinations.includes(dest.slug);
                return (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => toggleDest(dest.slug)}
                    className={`rounded-xl border p-3.5 text-left transition-colors flex items-start justify-between gap-2 ${
                      selected
                        ? "border-royal-navy bg-royal-navy/5"
                        : "border-hairline bg-snow-white hover:border-kashmir-blue/60"
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-sm text-ink-slate flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
                        <span>{dest.name}</span>
                      </p>
                      <p className="text-xs text-muted-slate mt-0.5">
                        {dest.region} &bull; {dest.altitudeMeters}m
                      </p>
                    </div>
                    <span
                      className={`h-5 w-5 rounded-full flex items-center justify-center border shrink-0 ${
                        selected
                          ? "bg-royal-navy border-royal-navy text-snow-white"
                          : "border-hairline"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 4: Travel Interests &amp; Daily Pacing
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Pick what matters most to your group and how relaxed each day should feel.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {INTEREST_OPTIONS.map((interest) => {
                const active = input.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                      active
                        ? "bg-royal-navy border-royal-navy text-snow-white"
                        : "bg-warm-ivory/60 border-hairline text-ink-slate hover:border-kashmir-blue"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {(["Relaxed", "Balanced", "Active"] as const).map((pace) => (
                <button
                  key={pace}
                  type="button"
                  onClick={() => setInput({ ...input, pace })}
                  className={`rounded-xl border p-4 text-left ${
                    input.pace === pace
                      ? "border-royal-navy bg-royal-navy/5"
                      : "border-hairline bg-snow-white"
                  }`}
                >
                  <p className="font-semibold text-sm text-ink-slate">{pace} Pace</p>
                  <p className="text-xs text-muted-slate mt-1">
                    {pace === "Relaxed"
                      ? "Fewer hotel shifts, leisurely mornings, family/senior friendly."
                      : pace === "Balanced"
                        ? "Mix of sightseeing highlights and quiet lakeside evenings."
                        : "Covers wider valleys including longer mountain road legs."}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 5: Hotel Category Preferences
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Select your preferred comfort tier; our Srinagar team confirms exact rooms on your quote.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ACCOMMODATIONS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setInput({ ...input, accommodationTier: tier })}
                  className={`rounded-xl border p-4 text-left ${
                    input.accommodationTier === tier
                      ? "border-royal-navy bg-royal-navy/5"
                      : "border-hairline bg-snow-white"
                  }`}
                >
                  <p className="font-semibold text-ink-slate">{tier}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 6: Transportation Requirements
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Private chauffeur-driven vehicles calibrated to group size and mountain roads.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TRANSPORTS.map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setInput({ ...input, transportType: tr })}
                  className={`rounded-xl border p-4 text-left ${
                    input.transportType === tr
                      ? "border-royal-navy bg-royal-navy/5"
                      : "border-hairline bg-snow-white"
                  }`}
                >
                  <p className="font-semibold text-ink-slate">{tr}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-serif text-ink-slate">
                Step 7: Optional Budget Guidance
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                We never fabricate online prices. Share an optional budget comfort note so Mr. Ashiq Hussain &amp; Mr. Ruhaan Nazir Bhat can prepare an accurate quotation.
              </p>
            </div>
            <label className="block max-w-md">
              <span className="block text-xs font-semibold text-ink-slate mb-1.5">
                Optional Total or Per-Person Budget Note
              </span>
              <input
                type="text"
                value={input.budgetNote}
                onChange={(e) => setInput({ ...input, budgetNote: e.target.value })}
                placeholder="Optional — e.g. Moderate comfort or Premium luxury"
                className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>
        )}

        {(step === 8 || step === 9) && plan && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {step === 8
                    ? "Step 8: Suggested Itinerary Generated (Subject to Confirmation)"
                    : "Step 9: Edit Days, Add/Remove Destinations & Compare"}
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif text-ink-slate mt-0.5">
                  {plan.title}
                </h3>
                <p className="text-xs text-kashmir-blue font-medium mt-1">
                  {plan.routeSummary.join(" • ")} ({plan.hotelBasesCount} overnight bases)
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowCompareAlt((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
                >
                  <Scale className="h-3.5 w-3.5 text-chinar-green" />
                  <span>{showCompareAlt ? "Hide Alternative" : "Compare +1 Day Alternative"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
                >
                  <Bookmark className="h-3.5 w-3.5 text-kashmir-blue" />
                  <span>{savedNotice ? "Saved to Trips!" : "Save Itinerary"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
                >
                  <Share2 className="h-3.5 w-3.5 text-kashmir-blue" />
                  <span>{copiedMsg ? "Copied!" : "Share / Copy"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadCustomPlanPdf(plan)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 text-xs font-semibold text-ink-slate hover:border-kashmir-blue"
                >
                  <Download className="h-3.5 w-3.5 text-kashmir-blue" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>

            {/* Add / Remove Destinations Editor Bar in Step 9 */}
            {step === 9 && (
              <div className="rounded-xl border border-hairline bg-warm-ivory/70 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-slate">
                  Adjust Destinations in This Suggested Itinerary
                </p>
                <div className="flex flex-wrap gap-2">
                  {input.selectedDestinations.map((slug) => {
                    const dest = DESTINATIONS.find((d) => d.slug === slug);
                    return (
                      <span
                        key={slug}
                        className="inline-flex items-center gap-1.5 rounded-full bg-snow-white border border-hairline px-3 py-1 text-xs font-medium text-ink-slate"
                      >
                        <span>{dest?.name || slug}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveDestinationAndRebuild(slug)}
                          aria-label={`Remove ${dest?.name || slug}`}
                          className="text-muted-slate hover:text-logo-crimson"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
                {unselectedDests.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <select
                      value={addDestSlug}
                      onChange={(e) => setAddDestSlug(e.target.value)}
                      aria-label="Choose destination to add"
                      className="rounded-lg border border-hairline bg-snow-white px-3 py-1.5 text-xs"
                    >
                      {unselectedDests.map((d) => (
                        <option key={d.slug} value={d.slug}>{d.name}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleAddDestinationAndRebuild}
                      className="inline-flex items-center gap-1 rounded-full bg-royal-navy px-3.5 py-1.5 text-xs font-semibold text-snow-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Destination &amp; Refresh</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Side-by-Side Alternative Comparison */}
            {showCompareAlt && alternativePlan && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-chinar-green/40 bg-chinar-green/5 p-4 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <p className="font-semibold text-royal-navy">Current Plan ({plan.durationDays}D / {plan.durationNights}N)</p>
                  <p className="text-muted-slate">Bases: {plan.hotelBasesCount} | Pace: {input.pace}</p>
                  <ul className="space-y-1 text-xs text-ink-slate">
                    {plan.days.map((d) => (
                      <li key={d.day}>Day {d.day}: {d.title}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <p className="font-semibold text-chinar-green">Relaxed +1 Day Alternative ({alternativePlan.durationDays}D / {alternativePlan.durationNights}N)</p>
                  <p className="text-muted-slate">Bases: {alternativePlan.hotelBasesCount} | Extra Valley Buffer</p>
                  <ul className="space-y-1 text-xs text-ink-slate">
                    {alternativePlan.days.map((d) => (
                      <li key={d.day}>Day {d.day}: {d.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {plan.excludedDueToSeason.length > 0 && (
              <div className="rounded-xl border border-logo-crimson/35 bg-logo-crimson/10 p-4 text-sm text-ink-slate space-y-1">
                <p className="font-semibold">Seasonal Road Adjustments Applied for {input.travelMonth}:</p>
                {plan.excludedDueToSeason.map((msg) => (
                  <p key={msg} className="text-xs sm:text-sm">&bull; {msg}</p>
                ))}
              </div>
            )}

            <div className="space-y-3.5">
              {plan.days.map((day) => (
                <div
                  key={day.day}
                  className="rounded-xl border border-hairline bg-warm-ivory/45 p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-kashmir-blue">
                      {day.dateLabel} &bull; {day.estimatedDrive}
                    </span>
                    <span className="text-xs rounded-full bg-snow-white border border-hairline px-3 py-1 font-medium text-ink-slate">
                      Stay: {day.overnightStay}
                    </span>
                  </div>

                  {step === 9 ? (
                    <input
                      type="text"
                      value={day.title}
                      aria-label={`Edit Day ${day.day} title`}
                      onChange={(e) => updateDayTitle(day.day, e.target.value)}
                      className="w-full rounded-lg border border-hairline bg-snow-white px-3 py-2 font-serif text-lg text-ink-slate"
                    />
                  ) : (
                    <h4 className="font-serif text-xl text-ink-slate">{day.title}</h4>
                  )}

                  <ul className="space-y-1.5 text-sm text-muted-slate">
                    {day.activities.map((a, idx) => (
                      <li key={`${day.day}-${a}`} className="flex items-start justify-between gap-2">
                        <span className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-chinar-green shrink-0" />
                          <span>{a}</span>
                        </span>
                        {step === 9 && day.activities.length > 1 && (
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              aria-label={`Move activity up on Day ${day.day}`}
                              onClick={() => moveActivity(day.day, idx, -1)}
                              disabled={idx === 0}
                              className="p-1 rounded border border-hairline bg-snow-white disabled:opacity-30"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Move activity down on Day ${day.day}`}
                              onClick={() => moveActivity(day.day, idx, 1)}
                              disabled={idx === day.activities.length - 1}
                              className="p-1 rounded border border-hairline bg-snow-white disabled:opacity-30"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  {day.advisories.length > 0 && (
                    <p className="text-xs text-muted-slate pt-1 flex items-start gap-1.5">
                      <Info className="h-3.5 w-3.5 text-logo-crimson shrink-0 mt-0.5" />
                      <span>{day.advisories.join(" ")}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-warm-ivory p-4 border border-hairline space-y-1.5 text-xs text-ink-slate">
              <p className="font-semibold uppercase tracking-wider text-muted-slate">
                Verified Operational Notes (Suggested Itinerary)
              </p>
              {plan.operationalNotes.map((note) => (
                <p key={note}>&bull; {note}</p>
              ))}
            </div>
          </div>
        )}

        {step === 10 && plan && (
          <div className="space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                Step 10: Request Official Quotation via WhatsApp or Phone
              </p>
              <h3 className="text-2xl font-serif text-ink-slate mt-0.5">
                Send This Itinerary to Our Srinagar Team
              </h3>
              <p className="text-sm text-muted-slate mt-1">
                Review your itinerary details below, generate your formatted WhatsApp message, or call our Srinagar office directly.
              </p>
            </div>
            <EnquiryForm
              defaultPackage={plan.title}
              defaultDestinations={plan.routeSummary.join(", ")}
              defaultSpecialRequirements={`${input.travelMonth} | ${input.adults} Adults, ${input.children} Children | ${input.accommodationTier} | ${input.transportType}${input.budgetNote ? ` | Budget note: ${input.budgetNote}` : ""}`}
            />
          </div>
        )}

        {/* Footer Controls */}
        <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-5 py-2.5 text-sm font-medium text-ink-slate disabled:opacity-40 hover:border-kashmir-blue"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {step < 7 && (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-6 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
              >
                <span>Continue</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}

            {step === 7 && (
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 rounded-full bg-logo-crimson px-6 py-2.5 text-sm font-semibold text-snow-white hover:bg-logo-crimson-dark"
              >
                <Compass className="h-4 w-4" />
                <span>Generate Suggested Itinerary</span>
              </button>
            )}

            {step === 8 && (
              <>
                <button
                  type="button"
                  onClick={() => setStep(9)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-5 py-2.5 text-sm font-medium text-ink-slate hover:border-kashmir-blue"
                >
                  <span>Edit &amp; Compare</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(10)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-6 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
                >
                  <span>Prepare WhatsApp Quote</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {step === 9 && (
              <button
                type="button"
                onClick={() => setStep(10)}
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-6 py-2.5 text-sm font-semibold text-snow-white hover:bg-kashmir-blue"
              >
                <span>Proceed to WhatsApp Quote</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
