import type { Metadata } from "next";
import { company } from "@/config/company";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${company.name} — ${company.tagline}`,
};

export const absoluteUrl = (path = "/") => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  // trailingSlash is enabled in next.config.ts, so canonical URLs end with "/".
  return `${company.siteUrl}${clean === "/" ? "/" : clean.replace(/\/?$/, "/")}`;
};

interface PageSeo {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/** Builds unique title, description, canonical and Open Graph metadata for a page. */
export function pageMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${company.name}`,
      description,
      siteName: company.name,
      locale: "en_IN",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [ogImage.url],
    },
  };
}

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${company.siteUrl}/#organization`,
  name: company.name,
  alternateName: company.shortName,
  slogan: company.tagline,
  url: absoluteUrl("/"),
  logo: `${company.siteUrl}/logo.png`,
  description: company.description,
  founder: { "@type": "Person", name: company.founder },
  address: {
    "@type": "PostalAddress",
    addressLocality: company.location.city,
    addressRegion: company.location.region,
    addressCountry: company.location.countryCode,
  },
  areaServed: ["IN", "Worldwide"],
  ...(company.contact.email ? { email: company.contact.email } : {}),
  ...(company.contact.phone ? { telephone: company.contact.phone } : {}),
  sameAs: Object.values(company.social).filter(Boolean),
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${company.siteUrl}/#website`,
  name: company.name,
  url: absoluteUrl("/"),
  publisher: { "@id": `${company.siteUrl}/#organization` },
  inLanguage: "en-IN",
});

export const faqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const serviceJsonLd = (opts: { name: string; description: string; path: string; type?: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: opts.name,
  serviceType: opts.type ?? opts.name,
  description: opts.description,
  url: absoluteUrl(opts.path),
  provider: { "@id": `${company.siteUrl}/#organization` },
  areaServed: [
    { "@type": "City", name: company.location.city },
    { "@type": "Country", name: "India" },
    "Worldwide",
  ],
});
