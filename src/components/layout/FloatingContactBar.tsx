"use client";

import React from "react";
import Link from "next/link";
import { Compass, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/business";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function FloatingContactBar() {
  const { t, ui } = useLanguage();
  const quickWaLink = buildWhatsAppLink(
    "Hello Yaari Holidays, I would like to enquire about a Kashmir holiday itinerary."
  );

  return (
    <>
      {/* Desktop Floating Action Button (bottom-right, restrained & non-intrusive) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 no-print">
        {quickWaLink ? (
          <a
            href={quickWaLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp with Yaari Holidays"
            className="inline-flex items-center gap-2 rounded-full bg-chinar-green px-4 py-3 text-xs font-semibold text-snow-white shadow-lg hover:bg-chinar-green/90 transition-colors border border-snow-white/20"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{ui.whatsappEnquiry}</span>
          </a>
        ) : (
          <Link
            href="/contact#whatsapp-enquiry"
            aria-label="Prepare WhatsApp enquiry or call Yaari Holidays"
            className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-4 py-3 text-xs font-semibold text-snow-white shadow-lg hover:bg-kashmir-blue transition-colors border border-snow-white/20"
          >
            <MessageCircle className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
            <span>{t.sections.enquireNow}</span>
          </Link>
        )}
      </div>

      {/* Sticky Mobile Contact Bar */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-hairline bg-snow-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_16px_rgba(14,40,89,0.08)] no-print"
      >
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <a
            href={BUSINESS_INFO.founder.telHref}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-hairline bg-warm-ivory py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold text-ink-slate whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-kashmir-blue shrink-0" aria-hidden="true" />
            <span>{t.sections.callNow}</span>
          </a>

          {quickWaLink ? (
            <a
              href={quickWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-chinar-green py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold text-snow-white whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/contact#whatsapp-enquiry"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-chinar-green py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold text-snow-white whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.sections.enquireNow}</span>
            </Link>
          )}

          <Link
            href="/plan-my-trip"
            className="inline-flex items-center justify-center gap-1 rounded-full bg-royal-navy py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold text-snow-white whitespace-nowrap"
          >
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.nav.planMyTrip}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
