import { seoConfig } from "@/content/seo-config";
import type { Service, ServiceFaq } from "@/content/services";
import { absoluteUrl } from "@/lib/journal-seo";

export const HOME_TITLE = "Los Angeles Web Design & Development Studio | USSCALLISTER";
export const HOME_DESCRIPTION =
  "USSCALLISTER is a Los Angeles web design studio building custom websites for clinics, contractors, cleaning companies, and consumer brands in LA and the Valley.";

export const HOME_FAQS: ServiceFaq[] = [
  {
    q: "What does USSCALLISTER do?",
    a: "USSCALLISTER is an independent studio in Los Angeles that designs and builds custom websites, with branding and film when a project needs them.",
  },
  {
    q: "Which businesses do you build websites for?",
    a: "Medical clinics, roofing and plumbing contractors, general contractors, cleaning companies, consumer product brands, and web products. Every project on this site is a real business.",
  },
  {
    q: "Is search engine optimization part of the build?",
    a: "Yes. Every site ships with clean page titles, meta descriptions, structured data, internal links, a sitemap, and crawlable content. Rankings are never guaranteed.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on scope: the number of pages, the copy, the photography, and the features. We quote after a short brief. The journal has a note on what a $50,000 website includes.",
  },
  {
    q: "Which areas do you serve?",
    a: "The studio is based in Los Angeles and works with businesses across the city and the San Fernando Valley.",
  },
  {
    q: "How do we start?",
    a: "Send a brief through the contact form, email usscallisterllc@gmail.com, or text the studio.",
  },
];

export function canonicalLink(path: string): { rel: "canonical"; href: string } | undefined {
  const href = absoluteUrl(path);
  return href ? { rel: "canonical", href } : undefined;
}

export function organizationGraph() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: seoConfig.name,
    legalName: "USSCALLISTER LLC",
    url: absoluteUrl("/"),
    email: seoConfig.email,
    telephone: seoConfig.telephone,
    description: HOME_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Los Angeles",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: seoConfig.areaServed.map((name) => ({ "@type": "Place", name })),
    knowsAbout: ["Web design", "Website development", "Search engine optimization", "Branding"],
  };
}

export function faqGraph(faqs: ServiceFaq[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": pageUrl + "#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

type MetaTag = { title: string } | { name: string; content: string } | { property: string; content: string };

export function socialMeta(title: string, description: string, path: string, type = "website"): MetaTag[] {
  const url = absoluteUrl(path) ?? "";
  const image = absoluteUrl("/og.jpg") ?? "";
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: seoConfig.name },
    { property: "og:locale", content: "en_US" },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

function ldScript(graph: unknown[]) {
  return { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") };
}

export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}

/** Homepage Organization + WebSite + FAQ JSON-LD grounded in visible studio facts only. */
export function homeHead() {
  const canonical = absoluteUrl("/") ?? "";
  const graph = [
    organizationGraph(),
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: canonical,
      name: seoConfig.name,
      description: HOME_DESCRIPTION,
      inLanguage: seoConfig.language,
      publisher: { "@id": absoluteUrl("/#organization") },
    },
    {
      "@type": "WebPage",
      "@id": canonical + "#webpage",
      url: canonical,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": absoluteUrl("/#organization") },
    },
    faqGraph(HOME_FAQS, canonical),
  ];
  return {
    meta: socialMeta(HOME_TITLE, HOME_DESCRIPTION, "/"),
    links: [{ rel: "canonical", href: canonical }],
    scripts: [ldScript(graph)],
  };
}

export function serviceHead(service: Service) {
  const canonical = absoluteUrl(service.path) ?? "";
  const graph = [
    organizationGraph(),
    { "@type": "WebPage", "@id": canonical, url: canonical, name: service.title, description: service.description, inLanguage: seoConfig.language },
    {
      "@type": "Service",
      "@id": canonical + "#service",
      name: service.serviceName,
      serviceType: "Website design and development",
      description: service.description,
      provider: { "@id": absoluteUrl("/#organization") },
      areaServed: seoConfig.areaServed.map((name) => ({ "@type": "Place", name })),
      url: canonical,
    },
    breadcrumbGraph([
      { name: "Home", path: "/" },
      { name: service.label, path: service.path },
    ]),
    faqGraph(service.faqs, canonical),
  ];
  return { meta: socialMeta(service.title, service.description, service.path), links: [{ rel: "canonical", href: canonical }], scripts: [ldScript(graph)] };
}

export function simplePageHead(path: string, title: string, description: string, crumb?: string, extra: unknown[] = []) {
  const canonical = absoluteUrl(path) ?? "";
  const graph: unknown[] = [organizationGraph(), ...extra];
  if (crumb) graph.push(breadcrumbGraph([{ name: "Home", path: "/" }, { name: crumb, path }]));
  return { meta: socialMeta(title, description, path), links: [{ rel: "canonical", href: canonical }], scripts: [ldScript(graph)] };
}

export function pageCanonicalHead(path: string) {
  const link = canonicalLink(path);
  return {
    links: link ? [link] : [],
  };
}
