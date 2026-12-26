"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertTriangle, Phone, Send, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/business";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";

const enquiryFormSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name"),
  mobileNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile or WhatsApp number")
    .max(20, "Phone number is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  travelDates: z.string().trim().min(2, "Please share preferred dates or month"),
  travellersCount: z.string().trim().min(1, "Please specify number of travellers"),
  selectedPackage: z.string().trim().optional(),
  preferredDestinations: z.string().trim().optional(),
  budget: z.string().trim().optional(),
  hotelPreference: z.string().trim().optional(),
  specialRequirements: z.string().trim().max(2500).optional(),
  honeypot: z.string().max(0).optional(),
});

type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;

interface EnquiryFormProps {
  defaultPackage?: string;
  defaultDestinations?: string;
  defaultSpecialRequirements?: string;
  compact?: boolean;
  sourcePage?: string;
}

export function EnquiryForm({
  defaultPackage = "",
  defaultDestinations = "",
  defaultSpecialRequirements = "",
  compact = false,
  sourcePage = "website",
}: EnquiryFormProps) {
  const [serverResult, setServerResult] = useState<{
    status: "idle" | "success" | "error";
    reference?: string;
    message?: string;
    storageMode?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      customerName: "",
      mobileNumber: "",
      email: "",
      travelDates: "",
      travellersCount: "2 Adults",
      selectedPackage: defaultPackage,
      preferredDestinations: defaultDestinations,
      budget: "",
      hotelPreference: "4-Star / Heritage Houseboat",
      specialRequirements: defaultSpecialRequirements,
      honeypot: "",
    },
  });

  const currentPkg = watch("selectedPackage");
  const currentDates = watch("travelDates");
  const currentTravellers = watch("travellersCount");
  const currentDests = watch("preferredDestinations");
  const currentName = watch("customerName");

  const whatsappMessage = [
    "Hello Yaari Holidays Srinagar Team,",
    currentName ? `Name: ${currentName}` : "",
    currentPkg ? `Package / Service: ${currentPkg}` : "",
    currentDests ? `Destinations: ${currentDests}` : "",
    currentDates ? `Travel Dates: ${currentDates}` : "",
    currentTravellers ? `Travellers: ${currentTravellers}` : "",
    "Please share a personalised Kashmir holiday quotation.",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppLink(whatsappMessage);

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerResult({ status: "idle" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, sourcePage }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerResult({
          status: "error",
          message:
            data.error ||
            "We could not record your enquiry right now. Please call our Srinagar desk directly below.",
        });
        return;
      }
      setServerResult({
        status: "success",
        reference: data.reference,
        storageMode: data.storageMode,
        message: data.message,
      });
      reset();
    } catch {
      setServerResult({
        status: "error",
        message:
          "Network error while sending enquiry. Please call +91 9797525630 or +91 8899336617 directly.",
      });
    }
  };

  if (serverResult.status === "success" && serverResult.reference) {
    return (
      <div className="rounded-2xl border border-chinar-green/35 bg-snow-white p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-chinar-green shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              Enquiry Recorded
            </p>
            <h3 className="text-2xl font-serif text-ink-slate mt-0.5">
              Thank You — Reference {serverResult.reference}
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-slate leading-relaxed">
          {serverResult.message}
        </p>
        <div className="rounded-xl bg-warm-ivory p-4 border border-hairline text-xs text-ink-slate space-y-1">
          <p>
            <strong>Reference ID:</strong> {serverResult.reference} (save this to track your enquiry on our Contact page)
          </p>
          <p>
            <strong>Direct Srinagar Desk:</strong> {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone}) &bull; {BUSINESS_INFO.salesManager.name} ({BUSINESS_INFO.salesManager.phones[0]})
          </p>
        </div>
        <button
          type="button"
          onClick={() => setServerResult({ status: "idle" })}
          className="text-sm font-medium text-kashmir-blue hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-hairline bg-snow-white p-5 sm:p-7 space-y-4 shadow-sm"
    >
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field blank
          <input type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
        </label>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Full Name <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="text"
            {...register("customerName")}
            placeholder="Your full name"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.customerName && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.customerName.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Mobile Number <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="tel"
            {...register("mobileNumber")}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.mobileNumber && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.mobileNumber.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Email Address (Optional)
          </span>
          <input
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.email && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.email.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Preferred Travel Dates / Month <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="text"
            {...register("travelDates")}
            placeholder="e.g. 14–20 May 2027 or Flexible April"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.travelDates && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.travelDates.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Number of Travellers <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="text"
            {...register("travellersCount")}
            placeholder="e.g. 2 Adults, 1 Child"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.travellersCount && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.travellersCount.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Selected Package or Service
          </span>
          <input
            type="text"
            list="yh-package-options"
            {...register("selectedPackage")}
            placeholder="Choose or type package / service"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          <datalist id="yh-package-options">
            {TOUR_PACKAGES.map((p) => (
              <option key={p.slug} value={p.title} />
            ))}
            <option value="Customised Kashmir Itinerary" />
            <option value="Private Cab & Airport Transfers" />
            <option value="Dal / Nigeen Houseboat Stay" />
          </datalist>
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Preferred Destinations
          </span>
          <input
            type="text"
            list="yh-destination-options"
            {...register("preferredDestinations")}
            placeholder="e.g. Srinagar, Gulmarg, Pahalgam"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          <datalist id="yh-destination-options">
            {DESTINATIONS.map((d) => (
              <option key={d.slug} value={d.name} />
            ))}
          </datalist>
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Hotel Preference
          </span>
          <select
            {...register("hotelPreference")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          >
            <option value="Budget & Clean Homestay">Budget &amp; Clean Homestay</option>
            <option value="3-Star Comfort Hotels">3-Star Comfort Hotels</option>
            <option value="4-Star / Heritage Houseboat">4-Star &amp; Heritage Houseboat</option>
            <option value="5-Star & Luxury Resorts">5-Star &amp; Luxury Resorts</option>
            <option value="Transport / Cab Only">Transport / Cab Only</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Optional Budget Estimate
          </span>
          <input
            type="text"
            {...register("budget")}
            placeholder="Optional (e.g. Comfort tier or approx. total)"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Special Requirements / Notes
          </span>
          <input
            type="text"
            {...register("specialRequirements")}
            placeholder="Senior mobility, heated rooms, honeymoon, flight times..."
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
        </label>
      </div>

      {serverResult.status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-logo-crimson/40 bg-logo-crimson/10 p-3.5 flex items-start gap-2.5 text-sm text-ink-slate"
        >
          <AlertTriangle className="h-4 w-4 text-logo-crimson shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverResult.message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-6 py-3 text-sm font-semibold text-snow-white hover:bg-kashmir-blue disabled:opacity-60 transition-colors"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Sending Enquiry..." : "Request Personalised Quote"}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <a
            href={BUSINESS_INFO.founder.telHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
            <span>Call {BUSINESS_INFO.founder.phone}</span>
          </a>
          <a
            href={BUSINESS_INFO.salesManager.telHrefs[0]}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2 font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
            <span>Sales {BUSINESS_INFO.salesManager.phones[0]}</span>
          </a>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-chinar-green/40 bg-chinar-green/10 px-3.5 py-2 font-medium text-chinar-green hover:bg-chinar-green/15"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Itinerary</span>
            </a>
          )}
        </div>
      </div>
    </form>
  );
}
