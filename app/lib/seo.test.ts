import type { Metadata } from "next";
import { describe, expect, it } from "vitest";
import { metadata as archive } from "../archive/page";
import { metadata as devotion } from "../devotion/page";
import { metadata as directory } from "../directory/page";
import { metadata as discourses } from "../discourses/page";
import { metadata as library } from "../library/page";
import { metadata as home } from "../page";
import { metadata as samadhan } from "../samadhan/page";
import { metadata as muniPage } from "../samatva-sagar-ji-maharaj/page";
import sitemap from "../sitemap";
import { hero, muni, seo, site } from "./content";
import {
  absoluteUrl,
  faqPageNode,
  jsonLdGraph,
  jsonLdString,
  pageNode,
  personNode,
  webSiteNode,
} from "./seo";

const pages: Array<{ path: string; metadata: Metadata }> = [
  { path: "/", metadata: home },
  { path: muni.path, metadata: muniPage },
  { path: "/discourses", metadata: discourses },
  { path: "/samadhan", metadata: samadhan },
  { path: "/devotion", metadata: devotion },
  { path: "/library", metadata: library },
  { path: "/directory", metadata: directory },
  { path: "/archive", metadata: archive },
];

const emDash = String.fromCharCode(0x2014);

function titleOf(m: Metadata): string {
  const t = m.title;
  if (typeof t === "object" && t !== null && "absolute" in t) return String(t.absolute);
  throw new Error("page title must be { absolute }");
}

describe("page metadata", () => {
  it("gives every page its own title and description", () => {
    const titles = pages.map((p) => titleOf(p.metadata));
    const descriptions = pages.map((p) => String(p.metadata.description));
    expect(new Set(titles).size).toBe(pages.length);
    expect(new Set(descriptions).size).toBe(pages.length);
  });

  it("keeps titles and descriptions inside what Google shows", () => {
    for (const p of pages) {
      const title = titleOf(p.metadata);
      const description = String(p.metadata.description);
      expect(title.length, title).toBeLessThanOrEqual(62);
      expect(title.length, title).toBeGreaterThanOrEqual(30);
      expect(description.length, description).toBeLessThanOrEqual(165);
      expect(description.length, description).toBeGreaterThanOrEqual(100);
      expect(title).not.toContain(emDash);
      expect(description).not.toContain(emDash);
    }
  });

  it("names Samatva Sagar on the pages that are about him", () => {
    for (const path of ["/", muni.path, "/discourses", "/samadhan"]) {
      const p = pages.find((x) => x.path === path)!;
      expect(`${titleOf(p.metadata)} ${p.metadata.description}`).toMatch(/Samatva Sagar/);
    }
  });

  it("sets a canonical address, link preview and card that match the page", () => {
    for (const p of pages) {
      const title = titleOf(p.metadata);
      expect(p.metadata.alternates?.canonical).toBe(p.path);
      expect(p.metadata.openGraph?.url).toBe(p.path);
      expect(p.metadata.openGraph?.title).toBe(title);
      expect(p.metadata.openGraph?.description).toBe(p.metadata.description);
      expect(p.metadata.twitter?.title).toBe(title);
      // Without its own images a page's openGraph would lose the link preview picture.
      expect(p.metadata.openGraph?.images).toBeTruthy();
    }
  });

  it("says his full name in the big home page headline, not just Samatva", () => {
    const { line1, line2, line3 } = hero.headline;
    expect(`${line1} ${line2} ${line3}`).toBe("The path of Samatva Sagar Ji Maharaj.");
  });

  it("uses the same title for the home page as the site defaults", () => {
    expect(titleOf(home)).toBe(seo.title);
    expect(home.description).toBe(seo.description);
  });
});

describe("sitemap", () => {
  const entries = sitemap();

  it("lists every page once, as full addresses on this site", () => {
    const urls = entries.map((e) => e.url).sort();
    expect(urls).toEqual(pages.map((p) => absoluteUrl(p.path)).sort());
    expect(urls.every((u) => u.startsWith(site.url))).toBe(true);
  });

  it("reports an honest date and no ignored hints", () => {
    for (const e of entries) {
      expect(e.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(e).not.toHaveProperty("priority");
      expect(e).not.toHaveProperty("changeFrequency");
    }
  });
});

describe("structured data", () => {
  const person = personNode();
  const website = webSiteNode();
  const faq = faqPageNode(
    { path: muni.path, title: muni.pageTitle, description: muni.pageDescription },
    muni.faq
  );

  it("describes the site with a name Google can use and the domain as a fallback", () => {
    expect(website["@type"]).toBe("WebSite");
    expect(website.name).toBe(site.name);
    expect(website.alternateName).toContain("samatvasagar.com");
    expect(website.url).toBe(absoluteUrl("/"));
  });

  it("keeps the person to facts that are verified or published by the portal", () => {
    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe("Samatva Sagar Ji Maharaj");
    expect(person.jobTitle).toBe("Digambar Jain Muni");
    // Nothing about birth, schools, employers, guru or diksha, and no personal channels.
    for (const key of [
      "birthDate",
      "birthPlace",
      "alumniOf",
      "worksFor",
      "parent",
      "children",
      "sameAs",
      "email",
      "telephone",
      "address",
    ]) {
      expect(person).not.toHaveProperty(key);
    }
  });

  it("mirrors the questions on the page into FAQ data, word for word", () => {
    expect(faq["@type"]).toBe("FAQPage");
    const questions = faq.mainEntity as Array<{
      name: string;
      acceptedAnswer: { text: string };
    }>;
    expect(questions).toHaveLength(muni.faq.length);
    questions.forEach((q, i) => {
      expect(q.name).toBe(muni.faq[i].question);
      expect(q.acceptedAnswer.text).toBe(muni.faq[i].answer);
    });
  });

  it("tells his earlier life only as the book's description, never as bare fact", () => {
    const text = muni.faq.map((f) => f.answer).join(" ");
    expect(text).toMatch(/According to the description of the book/);
    // Dates and places that nobody has confirmed in writing.
    for (const unconfirmed of ["1984", "Jabalpur", "Vidisha", "Bhilwara", "BITS", "2015"]) {
      expect(text).not.toContain(unconfirmed);
    }
  });

  it("writes JSON that cannot close its script tag early", () => {
    const graph = jsonLdGraph(website, person, pageNode({ path: "/", title: "<b>", description: "x" }));
    const text = jsonLdString(graph);
    expect(text).not.toContain("<");
    const parsed = JSON.parse(text);
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(parsed["@graph"]).toHaveLength(3);
    expect(parsed["@graph"][2].name).toBe("<b>");
  });

  it("has no em dash in the page text", () => {
    const all = JSON.stringify([muni, seo]);
    expect(all).not.toContain(emDash);
  });
});
