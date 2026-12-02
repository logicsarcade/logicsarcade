import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import logo from "../icons/logicsarcade.png";

const CTX = "https://schema.org";

export function organizationSchema() {
  return {
    "@context": CTX,
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: "LogicsArcade",
    alternateName: "LogicsArcade Software Studio",
    url: SITE_URL,
    logo: `${SITE_URL}${logo.src}`,
    email: "info@logicsarcade.com",
    telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+1-302-555-0194",
    address: {
      "@type": "PostalAddress",
      streetAddress: process.env.NEXT_PUBLIC_CONTACT_STREET || "8 The Green, Suite A",
      addressLocality: process.env.NEXT_PUBLIC_CONTACT_CITY || "Dover",
      addressRegion: process.env.NEXT_PUBLIC_CONTACT_REGION || "DE",
      postalCode: process.env.NEXT_PUBLIC_CONTACT_POSTAL || "19901",
      addressCountry: "US",
    },
    description:
      "Full-stack software engineering studio building custom Next.js web applications, React Native mobile apps, Shopify apps, and SaaS MVPs for US startups, founders, and growing brands with US timezone alignment.",
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Global" },
    ],
    knowsAbout: [
      "Custom Web Development",
      "Next.js Development",
      "React Native Mobile App Development",
      "Shopify App Development",
      "Shopify Plus Customization",
      "SaaS MVP Development",
      "Full-Stack Software Engineering",
      "AI Integrations & LLM Workflows",
      "DevOps & AWS Cloud Infrastructure",
      "Technical SEO & Core Web Vitals",
    ],
    priceRange: "$$",
    sameAs: [
      "https://facebook.com/logicsarcade",
      "https://www.linkedin.com/company/logicsarcade",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales & strategy",
      email: "info@logicsarcade.com",
      telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+1-302-555-0194",
      availableLanguage: ["English"],
      areaServed: ["US", "CA", "GB"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": CTX,
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "LogicsArcade",
    description: "Custom software engineering, Next.js web apps, React Native mobile apps, and Shopify app development for US startups.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": CTX,
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function webPageSchema(opts: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage";
}) {
  return {
    "@context": CTX,
    "@type": opts.type ?? "WebPage",
    "@id": `${SITE_URL}${opts.path}#webpage`,
    url: `${SITE_URL}${opts.path}`,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}

// Generated from lib/services.ts, so new services appear here automatically
export function servicesListSchema() {
  return {
    "@context": CTX,
    "@type": "ItemList",
    name: "LogicsArcade services",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.name,
        description: s.desc,
        url: `${SITE_URL}/services/${s.slug}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "Offer",
          price: s.startingPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/quote?service=${s.slug}`,
        },
      },
    })),
  };
}

export function blogListSchema(blogs: { title: string; slug: string; excerpt: string; published_at: string | null; author_name: string }[]) {
  return {
    "@context": CTX,
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "LogicsArcade Blog",
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: blogs.slice(0, 20).map(b => ({
      "@type": "BlogPosting",
      headline: b.title,
      url: `${SITE_URL}/blog/${b.slug}`,
      description: b.excerpt,
      datePublished: b.published_at ?? undefined,
      author: { "@type": "Person", name: b.author_name },
    })),
  };
}
