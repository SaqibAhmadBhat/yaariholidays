import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Navigation } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-deep-navy text-snow-white">
      <div className="editorial-container py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block rounded-lg bg-snow-white px-3.5 py-2">
              <Image
                src="/brand/yaari-holidays-logo.png"
                alt="Yaari Holidays"
                width={176}
                height={31}
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-warm-ivory/85 leading-relaxed max-w-sm">
              Srinagar-based Kashmir travel specialists near Srinagar International Airport. Thoughtfully paced holidays led directly by{" "}
              <strong className="font-semibold text-snow-white">{BUSINESS_INFO.founder.name}</strong> and{" "}
              <strong className="font-semibold text-snow-white">{BUSINESS_INFO.salesManager.name}</strong>.
            </p>
            <div className="space-y-2 text-sm text-warm-ivory/90 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-logo-crimson" aria-hidden="true" />
                <span>{BUSINESS_INFO.address.full}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BUSINESS_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-snow-white/25 px-3.5 py-1.5 text-xs font-medium text-snow-white hover:bg-snow-white/10 transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
                <a
                  href={BUSINESS_INFO.maps.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-snow-white/25 px-3.5 py-1.5 text-xs font-medium text-snow-white hover:bg-snow-white/10 transition-colors"
                >
                  <span>View Office Pin</span>
                </a>
              </div>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs uppercase tracking-wider font-semibold text-warm-ivory/70">
              Explore Kashmir
            </h2>
            <ul className="space-y-2 text-sm text-warm-ivory/90">
              <li><Link href="/destinations" className="hover:text-snow-white hover:underline">All 18 Destinations</Link></li>
              <li><Link href="/destinations/srinagar" className="hover:text-snow-white hover:underline">Srinagar</Link></li>
              <li><Link href="/destinations/gulmarg" className="hover:text-snow-white hover:underline">Gulmarg</Link></li>
              <li><Link href="/destinations/pahalgam" className="hover:text-snow-white hover:underline">Pahalgam</Link></li>
              <li><Link href="/destinations/sonamarg" className="hover:text-snow-white hover:underline">Sonamarg</Link></li>
              <li><Link href="/destinations/gurez-valley" className="hover:text-snow-white hover:underline">Gurez Valley</Link></li>
              <li><Link href="/map" className="hover:text-snow-white hover:underline">Interactive Map</Link></li>
            </ul>
          </div>

          {/* Packages & Planning */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-xs uppercase tracking-wider font-semibold text-warm-ivory/70">
              Packages &amp; Services
            </h2>
            <ul className="space-y-2 text-sm text-warm-ivory/90">
              <li><Link href="/packages" className="hover:text-snow-white hover:underline">All Kashmir Packages</Link></li>
              <li><Link href="/packages?category=Family" className="hover:text-snow-white hover:underline">Family Holidays</Link></li>
              <li><Link href="/packages?category=Honeymoon" className="hover:text-snow-white hover:underline">Honeymoon Packages</Link></li>
              <li><Link href="/packages?category=Winter" className="hover:text-snow-white hover:underline">Winter Snow Packages</Link></li>
              <li><Link href="/plan-my-trip" className="hover:text-snow-white hover:underline">Smart Trip Planner</Link></li>
              <li><Link href="/services" className="hover:text-snow-white hover:underline">Cabs, Hotels &amp; Houseboats</Link></li>
              <li><Link href="/journal" className="hover:text-snow-white hover:underline">Kashmir Travel Guide</Link></li>
            </ul>
          </div>

          {/* Direct Local Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-xs uppercase tracking-wider font-semibold text-warm-ivory/70">
              Speak With Our Srinagar Team
            </h2>
            <div className="space-y-3 text-sm text-warm-ivory/90">
              <div>
                <p className="text-xs text-warm-ivory/70">{BUSINESS_INFO.founder.role}</p>
                <p className="font-medium text-snow-white">{BUSINESS_INFO.founder.name}</p>
                <a href={BUSINESS_INFO.founder.telHref} className="inline-flex items-center gap-1.5 text-warm-ivory hover:text-snow-white">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.founder.phone}</span>
                </a>
              </div>
              <div>
                <p className="text-xs text-warm-ivory/70">{BUSINESS_INFO.salesManager.role}</p>
                <p className="font-medium text-snow-white">{BUSINESS_INFO.salesManager.name}</p>
                <div className="flex flex-col gap-1.5 pt-1">
                  {BUSINESS_INFO.salesManager.phones.map((ph, idx) => (
                    <a key={ph} href={BUSINESS_INFO.salesManager.telHrefs[idx]} className="inline-flex items-center gap-1.5 py-1 hover:text-snow-white">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ph}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-warm-ivory/70">Office Landline</p>
                <a href={BUSINESS_INFO.landline.telHref} className="inline-flex items-center gap-1.5 hover:text-snow-white">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.landline.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-6 border-t border-snow-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-warm-ivory/75">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Humhama, Srinagar, Jammu &amp; Kashmir.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-snow-white">About Us</Link>
            <Link href="/contact" className="hover:text-snow-white">Contact</Link>
            <Link href="/privacy" className="hover:text-snow-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-snow-white">Terms &amp; Conditions</Link>
            <Link href="/cancellation-refund" className="hover:text-snow-white">Cancellation &amp; Refund</Link>
            <Link href="/admin/login" className="hover:text-snow-white">Staff Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
