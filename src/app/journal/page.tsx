import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
  title: "Kashmir Travel Guide & Journal | Practical Local Articles",
  description:
    "15 practical Kashmir travel guides by Yaari Holidays Srinagar—best time to visit, Gulmarg Gondola booking, Dal vs Nigeen houseboats, packing checklists, and local transport rules.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndexPage() {
  return (
    <div className="editorial-container py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Travel Guide", path: "/journal" },
          ]}
        />
        <p className="text-xs uppercase tracking-wider font-semibold text-kashmir-blue">
          Editorial Travel Journal ({JOURNAL_ARTICLES.length} Guides)
        </p>
        <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate">
          Kashmir Travel Guide
        </h1>
        <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
          Fact-checked guidance written by our Srinagar operations desk—covering seasonal timing, official Gondola booking steps, union cab zones, and offbeat valleys.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {JOURNAL_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className="group rounded-2xl border border-hairline bg-snow-white overflow-hidden hover:border-kashmir-blue transition-colors flex flex-col shadow-sm"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
                  {article.category} &bull; {article.readTimeMinutes} min read
                </p>
                <h2 className="font-serif text-xl text-ink-slate mt-1 group-hover:text-kashmir-blue">
                  {article.title}
                </h2>
                <p className="text-sm text-muted-slate mt-2 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="pt-2 border-t border-hairline flex items-center justify-between text-xs text-muted-slate">
                <span>Reviewed {article.reviewedAt}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-royal-navy">
                  Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
