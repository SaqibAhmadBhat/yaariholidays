import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Kashmir Experiences | Houseboats, Shikaras, Gondola & Heritage Walks",
  description:
    "Curated Kashmir cultural, alpine, and lakeside experiences—from sunrise Dal Lake shikara cruises and Nigeen houseboats to autumn Chinar gardens and offbeat meadows.",
  alternates: { canonical: "/experiences" },
};

const EXPERIENCES = [
  {
    title: "Sunrise Shikara & Floating Gardens",
    location: "Dal Lake & Nigeen Lake",
    image: "/images/destinations/dal-lake.jpg",
    description:
      "Glide across glassy morning waters before midday boat traffic builds—visiting Char Chinar island, lotus canals, and Srinagar's historic floating vegetable market.",
    href: "/destinations/dal-lake",
  },
  {
    title: "Heritage Cedarwood Houseboat Stays",
    location: "Nigeen & Dal Lakes",
    image: "/images/destinations/nigeen-lake.jpg",
    description:
      "Unwind on carved walnut verandahs over calm lake channels with warm Kashmiri hospitality, home-style cuisine, and winter heating where required.",
    href: "/destinations/nigeen-lake",
  },
  {
    title: "Gulmarg Gondola & Alpine Snow Plateaus",
    location: "Gulmarg & Tangmarg",
    image: "/images/destinations/gulmarg.jpg",
    description:
      "Ascend through conifer forests to Kongdoori (~3,050 m) and Apharwat (~3,980 m, weather permitting) with transparent official JKCCC booking guidance.",
    href: "/destinations/gulmarg",
  },
  {
    title: "Mughal Gardens & Old Srinagar Heritage",
    location: "Nishat, Shalimar & Pari Mahal",
    image: "/images/destinations/mughal-gardens.jpg",
    description:
      "Trace 17th-century Persian-style Chinar terraces, mountain springs, and historic wooden craft neighbourhoods across Srinagar.",
    href: "/destinations/mughal-gardens",
  },
  {
    title: "Lidder River & Aru–Betaab Meadow Days",
    location: "Pahalgam, South Kashmir",
    image: "/images/destinations/aru-valley.jpg",
    description:
      "Unhurried riverside mornings and pine-framed meadow picnics coordinated seamlessly with Pahalgam Union cabs.",
    href: "/destinations/aru-valley",
  },
  {
    title: "Frontier Valleys: Gurez & Bangus",
    location: "Bandipora & Kupwara",
    image: "/images/destinations/gurez-valley.jpg",
    description:
      "Cross Razdan Pass (May–Oct) to Habba Khatoon peak and Dard-Shina log villages with clear permit and daylight-transit guidance.",
    href: "/destinations/gurez-valley",
  },
];

export default function ExperiencesPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Experiences", path: "/experiences" },
          ]}
        />
        <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
          Authentic Kashmiri Moments
        </p>
        <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
          Signature Kashmir Experiences
        </h1>
        <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
          From unhurried mornings on Nigeen Lake to high-altitude passes, discover the moments our Srinagar team weaves into bespoke itineraries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXPERIENCES.map((exp) => (
          <Link
            key={exp.title}
            href={exp.href}
            className="group rounded-2xl border border-hairline bg-snow-white overflow-hidden hover:border-kashmir-blue transition-colors flex flex-col shadow-sm"
          >
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
                  {exp.location}
                </p>
                <h2 className="font-serif text-2xl text-ink-slate mt-1 group-hover:text-kashmir-blue">
                  {exp.title}
                </h2>
                <p className="text-sm text-muted-slate mt-2 leading-relaxed">
                  {exp.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-navy pt-2 border-t border-hairline">
                Explore destination guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
