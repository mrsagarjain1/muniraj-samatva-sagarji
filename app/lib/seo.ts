import type { Metadata } from "next";
import { hero, muni, seo, site } from "./content";

/**
 * The date the pages last changed in a way a visitor would notice. The sitemap and the
 * structured data both report it. Search engines only trust a date that is honest, so change
 * it when you edit page content, not on every build.
 */
export const siteUpdated = "2026-12-16";

/**
 * A full address for a path on this site, for example absoluteUrl("/discourses"). The home page
 * has no trailing slash, the same as the canonical tag that Next.js writes for it.
 */
export function absoluteUrl(path = "/"): string {
  return path === "/" ? site.url : new URL(path, site.url).toString();
}

const websiteId = `${site.url}/#website`;
export const personId = `${absoluteUrl(muni.path)}#person`;

export interface PageSeo {
  /** Full title for the browser tab and for search results. About 60 characters at most. */
  title: string;
  /** About 120 to 160 characters. */
  description: string;
  /** The page's path, for example "/discourses". "/" is the home page. */
  path: string;
}

/**
 * The picture that link previews show. app/opengraph-image.tsx draws it at build time. A page
 * that sets openGraph without images would lose it (Next.js merges metadata one level deep and
 * does not carry the layout's image into a page's own openGraph), so every page names it here.
 * Twitter and X use the same picture when twitter.images is left out.
 */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${site.name} | ${site.saintName}`,
};

/**
 * Metadata for one page: its own title and description, its canonical address, and the link
 * preview tags (Open Graph and Twitter). Next.js merges metadata one level deep, so a page that
 * sets openGraph replaces the layout's whole openGraph object. That is why every page gets the
 * full set from here instead of inheriting part of it.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: seo.siteName,
      title,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ------------------------------------------------------------------------ */
/* Structured data (JSON-LD)                                                 */
/* ------------------------------------------------------------------------ */

type Json = Record<string, unknown>;

const websiteRef = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: absoluteUrl("/"),
};

/**
 * The site itself. Google reads the site name from this block on the home page. The lower-case
 * domain is listed as a second name so Google has a fallback if it will not use the first.
 */
export function webSiteNode(): Json {
  return {
    ...websiteRef,
    alternateName: [new URL(site.url).host, site.hindiName],
    description: seo.description,
    inLanguage: ["en", "hi"],
    about: { "@id": personId },
    creator: {
      "@type": "Person",
      name: site.developedBy.name,
      url: site.developedBy.url,
    },
  };
}

/**
 * The muni. Verified facts only (see the note on `muni` in content.ts). There is no sameAs list
 * on purpose: a Digambar muni keeps no digital accounts, and the YouTube and Instagram channels
 * belong to the community, not to him.
 */
export function personNode(): Json {
  const url = absoluteUrl(muni.path);
  return {
    "@type": "Person",
    "@id": personId,
    name: muni.shortName,
    honorificPrefix: muni.honorific,
    alternateName: muni.alternateNames,
    jobTitle: muni.jobTitle,
    description: muni.summary,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(hero.photo.src),
    knowsAbout: muni.knowsAbout,
  };
}

interface PageNodeOptions extends PageSeo {
  type?: "WebPage" | "CollectionPage" | "FAQPage";
  /** True when the page is about the muni, so the page points at his Person node. */
  aboutMuni?: boolean;
}

/** One page, tied to the site it belongs to. */
export function pageNode({
  title,
  description,
  path,
  type = "WebPage",
  aboutMuni = false,
}: PageNodeOptions): Json {
  const url = absoluteUrl(path);
  return {
    "@type": type,
    "@id": `${path === "/" ? `${url}/` : url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    dateModified: siteUpdated,
    isPartOf: websiteRef,
    ...(aboutMuni ? { about: { "@id": personId } } : {}),
  };
}

/** A page of questions and answers. The same list is shown on the page, word for word. */
export function faqPageNode(
  page: PageSeo,
  items: ReadonlyArray<{ question: string; answer: string }>
): Json {
  return {
    ...pageNode({ ...page, type: "FAQPage", aboutMuni: true }),
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function jsonLdGraph(...nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/**
 * Text for a <script type="application/ld+json"> tag. A "<" is escaped so that nothing in the
 * data can close the tag early (the Next.js JSON-LD guide recommends this).
 */
export function jsonLdString(data: Json): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
