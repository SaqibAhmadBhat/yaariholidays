"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  type LanguageMeta,
  type TranslationStrings,
} from "@/data/translations";
import { UI_PACKS, type UiLanguagePack } from "@/data/translations-ui";

interface LanguageContextValue {
  languageCode: string;
  currentLanguage: LanguageMeta;
  t: TranslationStrings;
  ui: UiLanguagePack;
  setLanguageCode: (code: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "yh_ui_language_v1";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [languageCode, setLanguageCodeState] = useState("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) {
        setLanguageCodeState(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const currentLanguage =
    SUPPORTED_LANGUAGES.find((l) => l.code === languageCode) ??
    SUPPORTED_LANGUAGES[0]!;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = currentLanguage.code;
      document.documentElement.dir = currentLanguage.dir || "ltr";
    }
  }, [currentLanguage]);

  const setLanguageCode = (code: string) => {
    if (!TRANSLATIONS[code]) return;
    setLanguageCodeState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage restrictions
    }
  };

  const t = TRANSLATIONS[currentLanguage.code] ?? TRANSLATIONS.en!;
  const ui = UI_PACKS[currentLanguage.code] ?? UI_PACKS.en!;

  return (
    <LanguageContext.Provider
      value={{ languageCode: currentLanguage.code, currentLanguage, t, ui, setLanguageCode }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
