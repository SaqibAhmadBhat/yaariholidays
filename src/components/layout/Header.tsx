"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChevronDown,
  Compass,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { PACKAGE_CATEGORIES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";
import { DESTINATION_MEGA_GROUPS } from "@/data/navigation";
import { useSavedTrips } from "@/components/providers/SavedTripsProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function Header() {
  const pathname = usePathname();
  const { savedPackageSlugs, savedPlans, isHydrated } = useSavedTrips();
  const { t, ui } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"packages" | "destinations" | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setActiveMega(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const savedCount = isHydrated ? savedPackageSlugs.length + savedPlans.length : 0;

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/packages", label: t.nav.packages, megaMenu: "packages" as const },
    { href: "/destinations", label: t.nav.destinations, megaMenu: "destinations" as const },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/services", label: t.nav.services },
    { href: "/journal", label: t.nav.journal },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b border-hairline bg-snow-white/98 shadow-[0_1px_0_rgba(14,40,89,0.06)]"
      onMouseLeave={() => setActiveMega(null)}
    >
      {/* Utility contact bar */}
      <div className="bg-deep-navy text-snow-white text-[11px] sm:text-xs py-1.5">
        <div className="editorial-container flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-logo-crimson" aria-hidden="true" />
              <span className="truncate">{ui.utilityLocation}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={BUSINESS_INFO.founder.telHref}
              className="inline-flex items-center gap-1 hover:text-warm-ivory transition-colors whitespace-nowrap"
            >
              <Phone className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.founder.phone}</span>
            </a>
            <a
              href={BUSINESS_INFO.salesManager.telHrefs[0]}
              className="hidden sm:inline-flex items-center gap-1 hover:text-warm-ivory transition-colors whitespace-nowrap"
            >
              <Phone className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.salesManager.phones[0]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="editorial-container flex h-14 sm:h-16 lg:h-[72px] items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          aria-label="Yaari Holidays Home"
          className="flex items-center shrink-0 py-1 min-w-0"
        >
          <Image
            src="/brand/yaari-holidays-logo.png"
            alt="Yaari Holidays"
            width={186}
            height={33}
            priority
            className="h-6 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-3 2xl:gap-4 text-[13px] 2xl:text-sm font-medium text-ink-slate whitespace-nowrap"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.megaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setActiveMega(item.megaMenu)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMega(activeMega === item.megaMenu ? null : item.megaMenu)
                    }
                    aria-expanded={activeMega === item.megaMenu}
                    className={`inline-flex items-center gap-1 py-2 whitespace-nowrap hover:text-kashmir-blue transition-colors ${
                      isActive ? "text-kashmir-blue font-semibold" : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-kashmir-blue transition-colors ${
                  isActive ? "text-kashmir-blue font-semibold" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSwitcher />

          <Link
            href="/saved-trips"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-ink-slate hover:border-kashmir-blue transition-colors h-9 sm:h-10"
            aria-label={`${t.nav.savedTrips} (${savedCount})`}
          >
            <Bookmark className="h-4 w-4 text-kashmir-blue" aria-hidden="true" />
            <span className="hidden md:inline">{t.nav.savedTrips}</span>
            {savedCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-kashmir-blue px-1.5 text-[11px] font-semibold text-snow-white">
                {savedCount}
              </span>
            )}
          </Link>

          <Link
            href="/plan-my-trip"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-snow-white hover:bg-kashmir-blue transition-colors h-9 sm:h-10 whitespace-nowrap"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.planMyTrip}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-hairline text-ink-slate hover:bg-warm-ivory"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu: Packages */}
      {activeMega === "packages" && (
        <div className="hidden xl:block border-t border-hairline bg-snow-white shadow-lg">
          <div className="editorial-container py-7 grid grid-cols-12 gap-8">
            <div className="col-span-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-sans uppercase tracking-wider font-semibold text-muted-slate">
                  Kashmir Holiday Collections
                </h2>
                <Link href="/packages" className="text-sm font-medium text-kashmir-blue hover:underline">
                  {ui.viewAllPackages} &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {PACKAGE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/packages?category=${encodeURIComponent(cat.label)}`}
                    className="rounded-lg border border-transparent p-2.5 hover:border-hairline hover:bg-warm-ivory transition-colors"
                  >
                    <p className="text-sm font-semibold text-ink-slate">{cat.title}</p>
                    <p className="text-xs text-muted-slate line-clamp-1 mt-0.5">{cat.description}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-4 rounded-xl bg-warm-ivory p-5 border border-hairline flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  Interactive Tool
                </p>
                <h3 className="text-xl font-serif text-ink-slate mt-1">
                  Build Your Own Kashmir Route
                </h3>
                <p className="text-sm text-muted-slate mt-2">
                  Select your travel month, travellers, and pace for a realistic day-by-day itinerary before requesting a quote.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/plan-my-trip"
                  className="inline-flex items-center rounded-full bg-royal-navy px-4 py-2 text-xs font-medium text-snow-white hover:bg-kashmir-blue"
                >
                  {t.nav.planMyTrip}
                </Link>
                <Link
                  href="/map"
                  className="inline-flex items-center rounded-full border border-hairline bg-snow-white px-4 py-2 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
                >
                  {ui.interactiveMap}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega Menu: Destinations */}
      {activeMega === "destinations" && (
        <div className="hidden xl:block border-t border-hairline bg-snow-white shadow-lg">
          <div className="editorial-container py-7 grid grid-cols-12 gap-8">
            {DESTINATION_MEGA_GROUPS.map((grp) => (
              <div key={grp.region} className="col-span-4">
                <h2 className="text-xs font-sans uppercase tracking-wider font-semibold text-muted-slate mb-3">
                  {grp.region}
                </h2>
                <ul className="space-y-1.5">
                  {grp.items.map((slug) => {
                    const dest = DESTINATIONS.find((d) => d.slug === slug);
                    if (!dest) return null;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/destinations/${dest.slug}`}
                          className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-ink-slate hover:bg-warm-ivory hover:text-kashmir-blue transition-colors"
                        >
                          <span className="font-medium">{dest.name}</span>
                          <span className="text-xs text-muted-slate">{dest.altitudeMeters}m</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <div className="col-span-12 pt-3 border-t border-hairline flex items-center justify-between">
              <span className="text-xs text-muted-slate">
                18 verified Kashmir destination guides with seasonal road &amp; permit advisories.
              </span>
              <div className="flex items-center gap-4 text-sm font-medium">
                <Link href="/map" className="text-chinar-green hover:underline">
                  {ui.interactiveMap}
                </Link>
                <Link href="/destinations" className="text-kashmir-blue hover:underline">
                  {ui.allDestinations} &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-hairline bg-snow-white max-h-[calc(100dvh-104px)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="editorial-container py-5 pb-24 space-y-1.5">
            {[
              { href: "/", label: t.nav.home },
              { href: "/packages", label: t.nav.packages },
              { href: "/destinations", label: t.nav.destinations },
              { href: "/map", label: ui.interactiveMap },
              { href: "/experiences", label: t.nav.experiences },
              { href: "/services", label: t.nav.services },
              { href: "/journal", label: t.nav.journal },
              { href: "/about", label: t.nav.about },
              { href: "/contact", label: t.nav.contact },
              { href: "/saved-trips", label: `${t.nav.savedTrips}${savedCount ? ` (${savedCount})` : ""}` },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center min-h-[44px] rounded-lg px-3 py-2.5 text-base font-medium ${
                  pathname === item.href
                    ? "bg-warm-ivory text-kashmir-blue font-semibold"
                    : "text-ink-slate hover:bg-warm-ivory"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 border-t border-hairline space-y-2">
              <Link
                href="/plan-my-trip"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-royal-navy px-4 py-3 text-sm font-semibold text-snow-white"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.planMyTrip}</span>
              </Link>
              <a
                href={BUSINESS_INFO.founder.telHref}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-warm-ivory px-4 py-2.5 text-sm font-medium text-ink-slate"
              >
                <Phone className="h-4 w-4 text-kashmir-blue" aria-hidden="true" />
                <span>{t.sections.callNow} {BUSINESS_INFO.founder.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
