import { describe, expect, it } from "vitest";
import { homeSections, mainNav, navLinks } from "./content";

describe("top navigation covers every section", () => {
  it("links to every page", () => {
    const hrefs = mainNav.map((l) => l.href);
    for (const page of navLinks) expect(hrefs).toContain(page.href);
  });

  it("links to every home section that has no page of its own", () => {
    const sectionLinks = mainNav.filter((l) => l.sectionId).map((l) => l.sectionId);
    expect(sectionLinks).toEqual(["vision", "journey", "gallery", "connect"]);
  });

  it("only points section links at real home sections", () => {
    const ids = homeSections.map((s) => s.id) as string[];
    for (const l of mainNav) {
      if (l.sectionId) {
        expect(ids).toContain(l.sectionId);
        expect(l.href).toBe(`/#${l.sectionId}`);
      }
    }
  });

  it("has no duplicate links and no em dash in labels", () => {
    const hrefs = mainNav.map((l) => l.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    const emDash = String.fromCharCode(0x2014);
    for (const l of mainNav) expect(l.label).not.toContain(emDash);
  });
});
