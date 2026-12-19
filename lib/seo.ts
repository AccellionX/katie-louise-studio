import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadataBase = new URL(site.url);

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_AU",
      type: "website",
      images: [
        {
          url: "/murals/og-default.jpg",
          width: 1200,
          height: 630,
          alt: "Placeholder mural image for Katie Louise Art",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/murals/og-default.jpg"],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description:
      "Professional mural artist from Townsville painting large-scale murals for schools, councils, businesses and commercial clients across Australia.",
    url: site.url,
    image: `${site.url}/murals/og-default.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Townsville",
      addressRegion: "QLD",
      addressCountry: "AU",
    },
    areaServed: "Australia",
    email: site.emailPlaceholder,
    telephone: site.phonePlaceholder,
    priceRange: "$$",
  };
}
