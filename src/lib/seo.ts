import { BUSINESS_INFO, SITE_URL } from "@/data/business";
import type { Destination, JournalArticle, TourPackage } from "@/types";

export function buildTravelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/yaari-holidays-logo.png`,
    image: `${SITE_URL}/images/hero/hero-dal-lake.jpg`,
    description:
      "Srinagar-based Kashmir travel agency near Srinagar International Airport offering tailored Kashmir family holidays, honeymoon itineraries, houseboat stays, and local cab logistics.",
    telephone: BUSINESS_INFO.founder.phone,
    founder: {
      "@type": "Person",
      name: BUSINESS_INFO.founder.name,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.line1,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.maps.coordinates.lat,
      longitude: BUSINESS_INFO.maps.coordinates.lng,
    },
    hasMap: BUSINESS_INFO.maps.shortUrl,
    areaServed: [
      { "@type": "Place", name: "Kashmir Valley" },
      { "@type": "Place", name: "Srinagar" },
      { "@type": "Place", name: "Jammu and Kashmir" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_INFO.founder.phone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Urdu", "Kashmiri"],
      },
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_INFO.salesManager.phones[0],
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Urdu", "Kashmiri"],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/packages?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildDestinationSchema(dest: Destination) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.summary,
    url: `${SITE_URL}/destinations/${dest.slug}`,
    image: `${SITE_URL}${dest.image}`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: dest.coordinates.lat,
      longitude: dest.coordinates.lng,
    },
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: `${dest.district}, Jammu and Kashmir`,
    },
  };
}

export function buildPackageSchema(pkg: TourPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.overview,
    url: `${SITE_URL}/packages/${pkg.slug}`,
    image: `${SITE_URL}${pkg.heroImage}`,
    touristType: pkg.categories.join(", "),
    provider: { "@id": `${SITE_URL}/#organization` },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: pkg.itinerary.length,
      itemListElement: pkg.itinerary.map((day) => ({
        "@type": "ListItem",
        position: day.day,
        name: day.title,
        description: day.highlights.join("; "),
      })),
    },
  };
}

export function buildArticleSchema(article: JournalArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.reviewedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/journal/${article.slug}`,
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
