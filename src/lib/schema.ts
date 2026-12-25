import { SITE, canonicalUrl, absoluteImage } from "./seo";

/** Public profiles linked from the Contact page. */
export const SAME_AS = [
  "https://www.linkedin.com/in/albanjerome",
  "https://albanjerome.substack.com",
] as const;

function personNode(options?: {
  description?: string;
  url?: string;
  includeSameAs?: boolean;
}) {
  const { description, url = canonicalUrl("/about"), includeSameAs = false } =
    options ?? {};
  return {
    "@type": "Person",
    name: SITE.name,
    url,
    image: absoluteImage("/images/alban-jerome.png"),
    ...(description ? { description } : {}),
    ...(includeSameAs ? { sameAs: [...SAME_AS] } : {}),
  };
}

export function personSchema(options?: {
  description?: string;
  url?: string;
  includeSameAs?: boolean;
}) {
  return {
    "@context": "https://schema.org",
    ...personNode(options),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-US",
    publisher: {
      "@type": "Person",
      name: SITE.name,
      url: canonicalUrl("/about"),
    },
  };
}

export function blogPostingSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  themes?: string[];
  imagePath?: string;
}) {
  const pageUrl = canonicalUrl(input.path);
  const image = input.imagePath
    ? absoluteImage(input.imagePath)
    : absoluteImage("/images/alban-jerome.png");

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: "en-US",
    image,
    author: personNode({ url: canonicalUrl("/about") }),
    publisher: personNode({ url: canonicalUrl("/about") }),
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    url: pageUrl,
    ...(input.themes?.length
      ? { articleSection: input.themes.join(", ") }
      : {}),
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function collectionPageSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };
}