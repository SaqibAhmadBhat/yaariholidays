"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Compass, ArrowRight } from "lucide-react";

const HERO_SLIDES = [
  {
    image: "/images/hero/hero-dal-lake.jpg",
    alt: "Char Chinar island and morning reflections across Dal Lake, Srinagar",
    caption: "Dal Lake, Srinagar",
  },
  {
    image: "/images/hero/hero-gulmarg-snow.jpg",
    alt: "Snow-covered pine forest and meadows in Gulmarg, Kashmir",
    caption: "Gulmarg Alpine Meadows",
  },
  {
    image: "/images/destinations/pahalgam.jpg",
    alt: "Glacial Lidder River winding through pine forests in Pahalgam",
    caption: "Lidder Valley, Pahalgam",
  },
  {
    image: "/images/destinations/sonamarg.jpg",
    alt: "Snow-capped mountains rising above Sonamarg pastures",
    caption: "Sonamarg, Meadow of Gold",
  },
  {
    image: "/images/hero/hero-tulips.jpg",
    alt: "Spring tulip gardens blooming below Zabarwan ridges in Srinagar",
    caption: "Spring in Srinagar",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end bg-deep-navy text-snow-white overflow-hidden">
      {/* Background slides — SSR renders primary LCP slide; remaining slides mount after hydration */}
      {HERO_SLIDES.map((slide, idx) => {
        if (idx !== 0 && !hydrated) return null;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
            aria-hidden={idx !== activeIndex}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "auto"}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/45 to-deep-navy/25" />
          </div>
        );
      })}

      {/* Foreground Content */}
      <div className="editorial-container relative z-10 w-full py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl space-y-5">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-warm-ivory/90">
            <span className="h-1.5 w-6 rounded-full bg-logo-crimson inline-block" aria-hidden="true" />
            <span>Srinagar-Based Travel Specialists</span>
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium leading-[1.08] text-snow-white">
            Kashmir, Your Way.
          </h1>
          <p className="text-base sm:text-lg text-warm-ivory/95 leading-relaxed max-w-xl">
            From quiet mornings on Dal Lake to the mountains of Gulmarg, plan a Kashmir holiday with our local Srinagar team.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/plan-my-trip"
              className="inline-flex items-center gap-2 rounded-full bg-snow-white px-6 py-3 text-sm sm:text-base font-semibold text-royal-navy hover:bg-warm-ivory transition-colors"
            >
              <Compass className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
              <span>Plan My Trip</span>
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-snow-white/40 bg-deep-navy/45 backdrop-blur-sm px-6 py-3 text-sm sm:text-base font-medium text-snow-white hover:bg-deep-navy/70 transition-colors"
            >
              <span>Explore Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Manual Slide Controls with accessible >=28px tap targets */}
        <div className="mt-8 pt-5 border-t border-snow-white/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.caption}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1}: ${s.caption}`}
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center p-1.5"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-7 bg-snow-white"
                      : "w-2 bg-snow-white/45 hover:bg-snow-white/75"
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs text-warm-ivory/90 font-medium">
              {HERO_SLIDES[activeIndex]?.caption}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous Kashmir photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-snow-white/30 bg-deep-navy/40 text-snow-white hover:bg-deep-navy/75 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next Kashmir photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-snow-white/30 bg-deep-navy/40 text-snow-white hover:bg-deep-navy/75 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
