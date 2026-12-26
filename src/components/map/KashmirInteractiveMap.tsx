"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Compass } from "lucide-react";
import type { Destination } from "@/types";
import { DESTINATIONS } from "@/data/destinations";
import { BUSINESS_INFO } from "@/data/business";

interface KashmirInteractiveMapProps {
  highlightedSlugs?: string[];
  initialSelectedSlug?: string;
  showRouteLine?: boolean;
  heightClass?: string;
}

const MAJOR_VISIBLE_LABELS = new Set([
  "srinagar",
  "gulmarg",
  "pahalgam",
  "sonamarg",
  "gurez-valley",
  "bangus-valley",
  "doodhpathri",
  "aharbal",
  "verinag",
]);

export function KashmirInteractiveMap({
  highlightedSlugs,
  initialSelectedSlug = "srinagar",
  showRouteLine = false,
  heightClass = "h-[440px] sm:h-[520px]",
}: KashmirInteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [selectedSlug, setSelectedSlug] = useState(initialSelectedSlug);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  const visibleDestinations: Destination[] =
    highlightedSlugs && highlightedSlugs.length > 0
      ? DESTINATIONS.filter((d) => highlightedSlugs.includes(d.slug))
      : DESTINATIONS;

  const selectedDestination =
    visibleDestinations.find((d) => d.slug === selectedSlug) ??
    DESTINATIONS.find((d) => d.slug === selectedSlug) ??
    visibleDestinations[0] ??
    DESTINATIONS[0]!;

  // Lazy-load MapLibre GL JS only when user scrolls near the map container
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || !shouldLoadMap) return;

    let mapInstance: import("maplibre-gl").Map | null = null;
    let isCancelled = false;

    async function initMap() {
      try {
        await import("maplibre-gl/dist/maplibre-gl.css");
        const maplibregl = (await import("maplibre-gl")).default;
        if (isCancelled || !container) return;

        const centerDest =
          DESTINATIONS.find((d) => d.slug === initialSelectedSlug) ?? DESTINATIONS[0]!;

        mapInstance = new maplibregl.Map({
          container,
          style: {
            version: 8,
            sources: {
              carto: {
                type: "raster",
                tiles: [
                  "https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
                  "https://b.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
                ],
                tileSize: 256,
                attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
              },
            },
            layers: [
              {
                id: "carto-tiles",
                type: "raster",
                source: "carto",
                minzoom: 0,
                maxzoom: 19,
              },
            ],
          },
          center: [centerDest.coordinates.lng, centerDest.coordinates.lat],
          zoom: highlightedSlugs && highlightedSlugs.length === 1 ? 10.5 : 8.1,
          scrollZoom: false,
        });

        mapInstance.addControl(
          new maplibregl.NavigationControl({ showCompass: false }),
          "top-right"
        );

        if (visibleDestinations.length > 1) {
          const bounds = new maplibregl.LngLatBounds();
          visibleDestinations.forEach((d) =>
            bounds.extend([d.coordinates.lng, d.coordinates.lat])
          );
          mapInstance.fitBounds(bounds, { padding: 56, maxZoom: 10.5, duration: 0 });
        }

        const officeEl = document.createElement("button");
        officeEl.type = "button";
        officeEl.className =
          "h-7 w-7 rounded-full bg-logo-crimson border-2 border-white shadow-md flex items-center justify-center text-[10px] font-bold text-white cursor-pointer";
        officeEl.title = "Yaari Holidays Head Office, Humhama";
        officeEl.textContent = "YH";
        new maplibregl.Marker({ element: officeEl })
          .setLngLat([BUSINESS_INFO.maps.coordinates.lng, BUSINESS_INFO.maps.coordinates.lat])
          .setPopup(
            new maplibregl.Popup({ offset: 18 }).setHTML(
              `<strong>Yaari Holidays Office</strong><br/><span style="font-size:12px;">Humhama, Near Srinagar Airport</span>`
            )
          )
          .addTo(mapInstance);

        visibleDestinations.forEach((dest) => {
          const showLabel =
            visibleDestinations.length <= 6 || MAJOR_VISIBLE_LABELS.has(dest.slug);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("aria-label", `Select ${dest.name}`);
          btn.title = dest.name;
          if (showLabel) {
            btn.className =
              "px-2.5 py-1.5 min-h-[26px] rounded-full bg-royal-navy text-white text-[11px] font-semibold border border-white shadow hover:bg-kashmir-blue transition-colors cursor-pointer whitespace-nowrap";
            btn.textContent = dest.name;
          } else {
            btn.className =
              "h-6 w-6 rounded-full flex items-center justify-center cursor-pointer";
            const dot = document.createElement("span");
            dot.className = "h-3 w-3 rounded-full bg-chinar-green border-2 border-white shadow block";
            btn.appendChild(dot);
          }
          btn.addEventListener("click", () => {
            setSelectedSlug(dest.slug);
            mapInstance?.flyTo({
              center: [dest.coordinates.lng, dest.coordinates.lat],
              zoom: 10.2,
              duration: 700,
            });
          });
          new maplibregl.Marker({ element: btn })
            .setLngLat([dest.coordinates.lng, dest.coordinates.lat])
            .addTo(mapInstance!);
        });

        if (showRouteLine && visibleDestinations.length > 1) {
          mapInstance.on("load", () => {
            if (!mapInstance) return;
            const coords = visibleDestinations.map((d) => [
              d.coordinates.lng,
              d.coordinates.lat,
            ]);
            mapInstance.addSource("kashmir-route", {
              type: "geojson",
              data: {
                type: "Feature",
                properties: {},
                geometry: { type: "LineString", coordinates: coords },
              },
            });
            mapInstance.addLayer({
              id: "kashmir-route-line",
              type: "line",
              source: "kashmir-route",
              layout: { "line-join": "round", "line-cap": "round" },
              paint: {
                "line-color": "#d8382c",
                "line-width": 3,
                "line-dasharray": [2, 2],
              },
            });
          });
        }
      } catch {
        if (!isCancelled) setMapFailed(true);
      }
    }

    initMap();

    return () => {
      isCancelled = true;
      mapInstance?.remove();
    };
  }, [shouldLoadMap, highlightedSlugs, initialSelectedSlug, showRouteLine, visibleDestinations]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-8 relative rounded-2xl border border-hairline overflow-hidden bg-warm-ivory">
        <div ref={mapContainerRef} className={`w-full ${heightClass}`} />
        {!shouldLoadMap && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-warm-ivory text-xs text-muted-slate">
            <MapPin className="h-6 w-6 text-kashmir-blue mb-1.5" aria-hidden="true" />
            <span>Loading interactive Kashmir route map...</span>
          </div>
        )}
        {mapFailed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-warm-ivory p-6 text-center">
            <MapPin className="h-8 w-8 text-kashmir-blue mb-2" />
            <p className="font-serif text-lg text-ink-slate">
              Interactive Map Preview Unavailable
            </p>
            <p className="text-sm text-muted-slate mt-1 max-w-md">
              Select any Kashmir destination pill below or open directions directly in Google Maps.
            </p>
          </div>
        )}
        <div className="border-t border-hairline bg-snow-white px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-muted-slate shrink-0">Jump to:</span>
          {visibleDestinations.map((d) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => setSelectedSlug(d.slug)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                d.slug === selectedDestination.slug
                  ? "bg-royal-navy text-snow-white"
                  : "bg-warm-ivory text-ink-slate hover:border-kashmir-blue border border-hairline"
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4 rounded-2xl border border-hairline bg-snow-white overflow-hidden flex flex-col justify-between shadow-sm">
        <div>
          <div className="relative h-48 w-full">
            <Image
              src={selectedDestination.image}
              alt={selectedDestination.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="p-5 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                {selectedDestination.district} &bull; {selectedDestination.altitudeMeters}m ASL
              </p>
              <h3 className="text-2xl font-serif text-ink-slate mt-0.5">
                {selectedDestination.name}
              </h3>
            </div>
            <p className="text-sm text-muted-slate leading-relaxed">
              {selectedDestination.summary}
            </p>
            <div className="rounded-lg bg-warm-ivory p-3 text-xs text-ink-slate space-y-1 border border-hairline">
              <p><strong>Travel Note:</strong> {selectedDestination.driveDurationText}</p>
              <p><strong>Best Window:</strong> {selectedDestination.bestTimeToVisit}</p>
            </div>
          </div>
        </div>

        <div className="p-5 pt-0 flex flex-wrap gap-2">
          <Link
            href={`/destinations/${selectedDestination.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-royal-navy px-4 py-2 text-xs font-semibold text-snow-white hover:bg-kashmir-blue transition-colors"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full Guide</span>
          </Link>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${selectedDestination.coordinates.lat},${selectedDestination.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-warm-ivory px-4 py-2 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Google Directions</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
