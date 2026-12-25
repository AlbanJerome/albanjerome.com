export const SITE = {
  name: "Alban Jerome",
  title: "Alban Jerome",
  description:
    "Writing on capital, governance, and cross-border networks.",
  url: "https://albanjerome.com",
  tagline: "The best time to start building something was yesterday, the second best time is Now!",
  subtagline:
    "Scaling Startups | Fundraising | Governance | Venture Strategy",
  locale: "en_US",
  lang: "en",
  twitter: "@albanjerome",
  themeColor: "#faf9f7",
} as const;

/** Default social preview image (portrait; also used in Person schema). */
export const DEFAULT_OG_IMAGE = "/images/alban-jerome.png";
export const DEFAULT_OG_IMAGE_ALT = "Alban Jerome";
export const DEFAULT_OG_IMAGE_WIDTH = 512;
export const DEFAULT_OG_IMAGE_HEIGHT = 512;

export const META_DESCRIPTION_MAX = 160;
export const LIST_EXCERPT_MAX = 240;

export type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  ogType?: "website" | "article";
  ogImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  /** When true, emit WebSite JSON-LD (homepage only). */
  includeWebsiteSchema?: boolean;
  /** When true, emit robots noindex (404 and similar). */
  noindex?: boolean;
  /** When false, omit the canonical link (e.g. GitHub Pages 404.html). */
  includeCanonical?: boolean;
  /** Alt text for the Open Graph / Twitter image. */
  ogImageAlt?: string;
  /** Override Open Graph `og:url` (defaults to canonical; homepage used when `noindex`). */
  ogUrl?: string;
};

/** Truncate text for meta description tags without breaking mid-word. */
export function truncateMetaDescription(
  text: string,
  max = META_DESCRIPTION_MAX,
): string {
  const trimmed = text.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max).replace(/\s+\S*$/, "")}...`;
}

export function pageTitle(title?: string): string {
  if (!title || title === SITE.title) return SITE.title;
  return `${title} · ${SITE.name}`;
}

/** Canonical URLs match deployed paths (trailing slash on GitHub Pages). */
export function canonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const pathname =
    normalized === "/" || normalized === ""
      ? "/"
      : `${normalized.replace(/\/+$/, "")}/`;
  return new URL(pathname, SITE.url).toString();
}

export function absoluteImage(path = DEFAULT_OG_IMAGE): string {
  return new URL(path, SITE.url).toString();
}
