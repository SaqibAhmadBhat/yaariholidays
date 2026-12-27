"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/data/translations";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { languageCode, currentLanguage, t, ui, setLanguageCode } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const indianLanguages = SUPPORTED_LANGUAGES.filter((l) => l.group === "indian");
  const internationalLanguages = SUPPORTED_LANGUAGES.filter((l) => l.group === "international");

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${currentLanguage.shortCode} (${t.languageMenu.buttonLabel}: ${currentLanguage.name})`}
        className={`inline-flex items-center gap-1 rounded-full border border-hairline bg-snow-white text-xs sm:text-sm font-medium text-ink-slate hover:border-kashmir-blue transition-colors ${
          compact ? "h-9 px-2.5" : "h-9 sm:h-10 px-2.5 sm:px-3"
        }`}
      >
        <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-kashmir-blue shrink-0" aria-hidden="true" />
        <span className="font-semibold">{currentLanguage.shortCode}</span>
        <ChevronDown className="h-3 w-3 text-muted-slate shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[55] bg-deep-navy/25 sm:hidden"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <div
            role="listbox"
            aria-label="Select display language"
            className="fixed inset-x-3 top-[86px] sm:inset-x-auto sm:absolute sm:end-0 sm:top-full sm:mt-2 w-auto sm:w-[440px] rounded-2xl border border-hairline bg-snow-white shadow-2xl p-4 z-[60] max-h-[75dvh] overflow-y-auto"
          >
            <div className="mb-3 pb-2.5 border-b border-hairline flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-slate">
                {ui.activeLabel}:{" "}
                <strong className="text-ink-slate font-semibold">
                  {currentLanguage.nativeName}
                </strong>
              </span>
              {languageCode !== "en" && (
                <button
                  type="button"
                  onClick={() => {
                    setLanguageCode("en");
                    setOpen(false);
                  }}
                  className="rounded-full border border-hairline bg-warm-ivory px-2.5 py-1 text-[11px] font-semibold text-kashmir-blue hover:border-kashmir-blue"
                >
                  {ui.resetEnglish}
                </button>
              )}
            </div>
            <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-chinar-green mb-2 px-1">
                {t.languageMenu.indianHeading} ({indianLanguages.length})
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {indianLanguages.map((lang) => {
                  const selected = lang.code === languageCode;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLanguageCode(lang.code);
                        setOpen(false);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors border ${
                        selected
                          ? "bg-royal-navy/10 border-royal-navy text-royal-navy font-semibold"
                          : "border-transparent hover:bg-warm-ivory text-ink-slate"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{lang.nativeName}</span>
                        <span className="block text-[10px] text-muted-slate">{lang.name}</span>
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-royal-navy" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-hairline">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-kashmir-blue mb-2 px-1">
                {t.languageMenu.internationalHeading} ({internationalLanguages.length})
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {internationalLanguages.map((lang) => {
                  const selected = lang.code === languageCode;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLanguageCode(lang.code);
                        setOpen(false);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors border ${
                        selected
                          ? "bg-royal-navy/10 border-royal-navy text-royal-navy font-semibold"
                          : "border-transparent hover:bg-warm-ivory text-ink-slate"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{lang.nativeName}</span>
                        <span className="block text-[10px] text-muted-slate">{lang.name}</span>
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-royal-navy" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          </div>
        </>
      )}
    </div>
  );
}
