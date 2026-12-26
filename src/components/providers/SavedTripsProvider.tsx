"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { GeneratedItinerary } from "@/types";

interface SavedTripsContextValue {
  savedPackageSlugs: string[];
  compareSlugs: string[];
  savedPlans: GeneratedItinerary[];
  toggleSavePackage: (slug: string) => void;
  toggleComparePackage: (slug: string) => void;
  saveCustomPlan: (plan: GeneratedItinerary) => void;
  removeCustomPlan: (id: string) => void;
  clearCompare: () => void;
  isHydrated: boolean;
}

const SavedTripsContext = createContext<SavedTripsContextValue | null>(null);

const STORAGE_KEYS = {
  saved: "yh_saved_packages_v1",
  compare: "yh_compare_packages_v1",
  plans: "yh_custom_plans_v1",
};

export function SavedTripsProvider({ children }: { children: React.ReactNode }) {
  const [savedPackageSlugs, setSavedPackageSlugs] = useState<string[]>([]);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [savedPlans, setSavedPlans] = useState<GeneratedItinerary[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEYS.saved);
      const c = localStorage.getItem(STORAGE_KEYS.compare);
      const p = localStorage.getItem(STORAGE_KEYS.plans);
      if (s) setSavedPackageSlugs(JSON.parse(s));
      if (c) setCompareSlugs(JSON.parse(c));
      if (p) setSavedPlans(JSON.parse(p));
    } catch {
      // Ignore corrupted localStorage payloads gracefully
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persist = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  };

  const toggleSavePackage = (slug: string) => {
    setSavedPackageSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      persist(STORAGE_KEYS.saved, next);
      return next;
    });
  };

  const toggleComparePackage = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        const next = prev.filter((item) => item !== slug);
        persist(STORAGE_KEYS.compare, next);
        return next;
      }
      if (prev.length >= 3) {
        const next = [...prev.slice(1), slug];
        persist(STORAGE_KEYS.compare, next);
        return next;
      }
      const next = [...prev, slug];
      persist(STORAGE_KEYS.compare, next);
      return next;
    });
  };

  const saveCustomPlan = (plan: GeneratedItinerary) => {
    setSavedPlans((prev) => {
      const next = [plan, ...prev.filter((p) => p.id !== plan.id)].slice(0, 10);
      persist(STORAGE_KEYS.plans, next);
      return next;
    });
  };

  const removeCustomPlan = (id: string) => {
    setSavedPlans((prev) => {
      const next = prev.filter((p) => p.id !== id);
      persist(STORAGE_KEYS.plans, next);
      return next;
    });
  };

  const clearCompare = () => {
    setCompareSlugs([]);
    persist(STORAGE_KEYS.compare, []);
  };

  return (
    <SavedTripsContext.Provider
      value={{
        savedPackageSlugs,
        compareSlugs,
        savedPlans,
        toggleSavePackage,
        toggleComparePackage,
        saveCustomPlan,
        removeCustomPlan,
        clearCompare,
        isHydrated,
      }}
    >
      {children}
    </SavedTripsContext.Provider>
  );
}

export function useSavedTrips() {
  const ctx = useContext(SavedTripsContext);
  if (!ctx) {
    throw new Error("useSavedTrips must be used inside SavedTripsProvider");
  }
  return ctx;
}
