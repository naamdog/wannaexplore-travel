import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
}: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = image || `${site.url}/api/og?title=${encodeURIComponent(title)}`;
  const fullTitle = title.includes(site.shortName)
    ? title
    : `${title} · ${site.shortName}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(site.url),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

// JSON-LD schema builders -----------------------------------------------

export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${site.url}#travelagency`,
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hanoi",
      addressCountry: "VN",
    },
    sameAs: Object.values(site.social),
    areaServed: { "@type": "Country", name: "Vietnam" },
    priceRange: "$$ - $$$$",
  };
}

export function tourProductSchema(t: {
  slug: string;
  title: string;
  subtitle: string;
  priceFromUSD: number;
  image: string;
  days: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t.title,
    description: t.subtitle,
    image: t.image,
    brand: { "@type": "Brand", name: site.shortName },
    url: `${site.url}/tours/${t.slug}`,
    offers: {
      "@type": "Offer",
      price: t.priceFromUSD,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      priceValidUntil: "2027-12-31",
      url: `${site.url}/tours/${t.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.95",
      reviewCount: "127",
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: i.name,
      item: `${site.url}${i.url}`,
    })),
  };
}
