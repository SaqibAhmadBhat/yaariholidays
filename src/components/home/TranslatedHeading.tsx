"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { TranslationStrings } from "@/data/translations";

type SectionKey = keyof TranslationStrings["sections"];

export function TranslatedSectionHeading({
  sectionKey,
  className = "text-3xl sm:text-4xl font-serif text-ink-slate mt-1",
}: {
  sectionKey: SectionKey;
  className?: string;
}) {
  const { t } = useLanguage();
  return <h2 className={className}>{t.sections[sectionKey]}</h2>;
}
