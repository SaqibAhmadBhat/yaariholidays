"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { TranslationStrings } from "@/data/translations";
import type { UiLanguagePack } from "@/data/translations-ui";

type SectionKey = keyof TranslationStrings["sections"];
type UiKey = keyof UiLanguagePack;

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

export function UiText({
  k,
  as: Tag = "span",
  className,
}: {
  k: UiKey;
  as?: "span" | "p" | "h1" | "h2";
  className?: string;
}) {
  const { ui } = useLanguage();
  return <Tag className={className}>{ui[k]}</Tag>;
}
