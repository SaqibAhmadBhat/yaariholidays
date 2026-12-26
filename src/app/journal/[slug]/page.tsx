import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/data/articles";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { buildArticleSchema, buildFaqSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage, alt: article.coverAlt }],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedDestinations = DESTINATIONS.filter((d) =>
    article.relatedDestinationSlugs.includes(d.slug)
  );
  const relatedPackages = TOUR_PACKAGES.filter((p) =>
    article.relatedPackageSlugs.includes(p.slug)
  );

  return (
    <>
      <JsonLd data={buildArticleSchema(article)} />
      {article.faqs && <JsonLd data={buildFaqSchema(article.faqs)} />}

      <article className="editorial-container py-10 sm:py-14 max-w-4xl space-y-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Travel Guide", path: "/journal" },
            { name: article.title, path: `/journal/${article.slug}` },
          ]}
        />

        <header className="space-y-4">
          <p className="text-xs uppercase tracking-wider font-semibold text-chinar-green">
            {article.category} &bull; {article.readTimeMinutes} min read
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-ink-slate leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-slate leading-relaxed">
            {article.excerpt}
          </p>
          <div className="text-xs text-muted-slate pt-2 border-t border-hairline flex flex-wrap gap-4">
            <span>By {article.author}</span>
            <span>Published: {article.publishedAt}</span>
            <span>Fact-checked: {article.reviewedAt}</span>
          </div>
        </header>

        <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden border border-hairline">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-serif text-ink-slate">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base text-ink-slate/90 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pt-1">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-muted-slate">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-kashmir-blue shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {article.faqs && article.faqs.length > 0 && (
          <section className="pt-4 border-t border-hairline space-y-4">
            <h2 className="text-2xl font-serif text-ink-slate">Quick Questions</h2>
            <FaqAccordion faqs={article.faqs} />
          </section>
        )}

        {(relatedDestinations.length > 0 || relatedPackages.length > 0) && (
          <section className="rounded-2xl border border-hairline bg-warm-ivory p-6 space-y-4">
            <h2 className="font-serif text-2xl text-ink-slate">
              Plan Further With Yaari Holidays
            </h2>
            {relatedDestinations.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {relatedDestinations.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    className="rounded-full border border-hairline bg-snow-white px-3.5 py-1.5 text-xs font-medium text-ink-slate hover:border-kashmir-blue"
                  >
                    {d.name} Guide
                  </Link>
                ))}
              </div>
            )}
            {relatedPackages.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {relatedPackages.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/packages/${p.slug}`}
                    className="rounded-full bg-royal-navy px-4 py-1.5 text-xs font-semibold text-snow-white hover:bg-kashmir-blue"
                  >
                    {p.title} ({p.days}D/{p.nights}N)
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}
      </article>
    </>
  );
}
