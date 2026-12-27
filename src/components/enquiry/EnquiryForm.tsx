"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Eye,
  Edit3,
  Info,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/business";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { useLanguage } from "@/components/providers/LanguageProvider";

const whatsappEnquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name"),
  mobileNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number")
    .max(20, "Phone number is too long"),
  arrivalDate: z.string().trim().min(1, "Please select arrival date"),
  departureDate: z.string().trim().min(1, "Please select departure date"),
  adults: z.coerce.number().int().min(1, "At least 1 adult required").max(40),
  children: z.coerce.number().int().min(0).max(30),
  selectedPackage: z.string().trim().optional(),
  preferredDestinations: z.string().trim().optional(),
  hotelCategory: z.string().trim().min(1, "Please select hotel category"),
  transportationPreference: z.string().trim().min(1, "Please select transportation"),
  budget: z.string().trim().optional(),
  specialRequirements: z.string().trim().max(2000).optional(),
});

type EnquiryFormValues = z.infer<typeof whatsappEnquirySchema>;

interface EnquiryFormProps {
  defaultPackage?: string;
  defaultDestinations?: string;
  defaultSpecialRequirements?: string;
  compact?: boolean;
  sourcePage?: string;
}

export function formatWhatsAppEnquiryMessage(values: EnquiryFormValues): string {
  const travelDates = `${values.arrivalDate} to ${values.departureDate}`;
  const travellers = `${values.adults} Adult${values.adults === 1 ? "" : "s"}${
    values.children > 0
      ? `, ${values.children} Child${values.children === 1 ? "" : "ren"}`
      : ""
  }`;

  return [
    "Hello Yaari Holidays,",
    "",
    "I would like to enquire about a Kashmir tour package.",
    "",
    `Name: ${values.customerName}`,
    `Mobile: ${values.mobileNumber}`,
    `Travel dates: ${travelDates}`,
    `Number of travellers: ${travellers}`,
    `Selected package: ${values.selectedPackage || "Customised Kashmir Itinerary"}`,
    `Preferred destinations: ${values.preferredDestinations || "To be discussed"}`,
    `Hotel preference: ${values.hotelCategory}`,
    `Transportation preference: ${values.transportationPreference}`,
    `Budget: ${values.budget || "Open / Request a personalised quote"}`,
    `Additional requirements: ${values.specialRequirements || "None"}`,
    "",
    "Please provide a personalised itinerary and quotation.",
    "",
    "Thank you.",
  ].join("\n");
}

export function EnquiryForm({
  defaultPackage = "",
  defaultDestinations = "",
  defaultSpecialRequirements = "",
  compact = false,
}: EnquiryFormProps) {
  const { t, ui } = useLanguage();
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(whatsappEnquirySchema),
    defaultValues: {
      customerName: "",
      mobileNumber: "",
      arrivalDate: "",
      departureDate: "",
      adults: 2,
      children: 0,
      selectedPackage: defaultPackage,
      preferredDestinations: defaultDestinations,
      hotelCategory: "4-Star Hotel & Heritage Houseboat",
      transportationPreference: "Private Innova / Crysta SUV",
      budget: "",
      specialRequirements: defaultSpecialRequirements,
    },
  });

  const onGeneratePreview = (values: EnquiryFormValues) => {
    setPreviewMessage(formatWhatsAppEnquiryMessage(values));
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!previewMessage) return;
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const waHref = previewMessage ? buildWhatsAppLink(previewMessage) : null;

  if (previewMessage !== null) {
    return (
      <div
        id="whatsapp-enquiry-preview"
        className="rounded-2xl border border-kashmir-blue/35 bg-snow-white p-5 sm:p-7 space-y-4 shadow-sm"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
              Review Before Sending
            </p>
            <h3 className="text-2xl font-serif text-ink-slate mt-0.5">
              Your Prepared Enquiry Message
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setPreviewMessage(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-1.5 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Details</span>
          </button>
        </div>

        <p className="text-xs text-muted-slate leading-relaxed">
          Review or refine your formatted message below. Nothing is stored on any server or browser storage.
        </p>

        <textarea
          rows={11}
          aria-label="Editable WhatsApp enquiry message"
          value={previewMessage}
          onChange={(e) => setPreviewMessage(e.target.value)}
          className="w-full rounded-xl border border-hairline bg-warm-ivory/60 p-4 text-xs sm:text-sm font-mono text-ink-slate leading-relaxed"
        />

        <div className="flex flex-wrap items-center gap-2.5">
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-chinar-green px-6 py-3 text-sm font-semibold text-snow-white hover:bg-chinar-green/90 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{ui.formOpenWaBtn}</span>
            </a>
          ) : (
            <a
              href={BUSINESS_INFO.founder.telHref}
              className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-6 py-3 text-sm font-semibold text-snow-white hover:bg-kashmir-blue transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{t.sections.callNow} {BUSINESS_INFO.founder.phone}</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-5 py-3 text-xs sm:text-sm font-semibold text-ink-slate hover:border-kashmir-blue"
          >
            {copied ? (
              <Check className="h-4 w-4 text-chinar-green" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-kashmir-blue" aria-hidden="true" />
            )}
            <span>{copied ? "Copied Enquiry Text" : ui.formCopyBtn}</span>
          </button>

          <a
            href={BUSINESS_INFO.salesManager.telHrefs[0]}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-snow-white px-4 py-3 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
            <span>Sales {BUSINESS_INFO.salesManager.phones[0]}</span>
          </a>
        </div>

        {!waHref && (
          <p className="rounded-xl bg-warm-ivory p-3.5 border border-hairline text-xs text-muted-slate flex items-start gap-2">
            <Info className="h-4 w-4 text-kashmir-blue shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              WhatsApp click-to-chat awaits official WhatsApp Business confirmation in <code>src/data/business.ts</code>. Copy the formatted enquiry above or call {BUSINESS_INFO.founder.name} ({BUSINESS_INFO.founder.phone}) directly.
            </span>
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      id="whatsapp-enquiry"
      onSubmit={handleSubmit(onGeneratePreview)}
      noValidate
      className="rounded-2xl border border-hairline bg-snow-white p-5 sm:p-7 space-y-4 shadow-sm"
    >
      <div className="border-b border-hairline pb-3">
        <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
          Direct Call &amp; WhatsApp Enquiry Builder
        </p>
        <p className="text-xs text-muted-slate mt-1">
          Validate your preferences locally, review your formatted message, and connect directly with our Srinagar team.
        </p>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formFullName} <span className="text-logo-crimson">*</span>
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
            {ui.formMobile} <span className="text-logo-crimson">*</span>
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
            {ui.formArrival} <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="date"
            {...register("arrivalDate")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.arrivalDate && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.arrivalDate.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formDeparture} <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="date"
            {...register("departureDate")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.departureDate && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.departureDate.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formAdults} <span className="text-logo-crimson">*</span>
          </span>
          <input
            type="number"
            min={1}
            max={40}
            {...register("adults")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
          {errors.adults && (
            <span className="text-xs text-logo-crimson mt-1 block">{errors.adults.message}</span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formChildren}
          </span>
          <input
            type="number"
            min={0}
            max={30}
            {...register("children")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            Selected Package
          </span>
          <input
            type="text"
            list="yh-package-options"
            {...register("selectedPackage")}
            placeholder="Select or type package / service"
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
            {ui.formHotel} <span className="text-logo-crimson">*</span>
          </span>
          <select
            {...register("hotelCategory")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          >
            <option value="Budget & Clean Homestay">Budget &amp; Clean Homestay</option>
            <option value="3-Star Comfort Hotels">3-Star Comfort Hotels</option>
            <option value="4-Star Hotel & Heritage Houseboat">4-Star Hotel &amp; Heritage Houseboat</option>
            <option value="5-Star & Luxury Resorts">5-Star &amp; Luxury Resorts</option>
            <option value="Transport / Cab Only">Transport / Cab Only</option>
          </select>
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formTransport} <span className="text-logo-crimson">*</span>
          </span>
          <select
            {...register("transportationPreference")}
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          >
            <option value="Private Sedan">Private Sedan (Dzire / Etios)</option>
            <option value="Private Innova / Crysta SUV">Private Innova / Crysta SUV</option>
            <option value="Tempo Traveller (Group)">Tempo Traveller (Group)</option>
            <option value="Airport Transfers & Point-to-Point">Airport Transfers &amp; Point-to-Point</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formBudget}
          </span>
          <input
            type="text"
            {...register("budget")}
            placeholder="Optional (e.g. Comfort or Premium)"
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink-slate mb-1">
            {ui.formRequirements}
          </span>
          <input
            type="text"
            {...register("specialRequirements")}
            placeholder="Senior mobility, heated rooms, honeymoon..."
            className="w-full rounded-lg border border-hairline bg-warm-ivory/45 px-3.5 py-2.5 text-sm text-ink-slate"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-6 py-3 text-sm font-semibold text-snow-white hover:bg-kashmir-blue transition-colors"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>{ui.formReviewBtn}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <a
            href={BUSINESS_INFO.founder.telHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2.5 font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
            <span>{t.sections.callNow} {BUSINESS_INFO.founder.phone}</span>
          </a>
          <a
            href={BUSINESS_INFO.salesManager.telHrefs[0]}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-3.5 py-2.5 font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue" aria-hidden="true" />
            <span>Sales {BUSINESS_INFO.salesManager.phones[0]}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
