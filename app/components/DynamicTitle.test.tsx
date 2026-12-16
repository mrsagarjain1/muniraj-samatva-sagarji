import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { homeSections, sectionTitles, seo } from "../lib/content";
import { DynamicTitle } from "./DynamicTitle";

type Callback = (entries: Array<{ isIntersecting: boolean }>) => void;
const callbacks = new Map<Element, Callback>();

class FakeIntersectionObserver {
  constructor(private readonly callback: Callback) {}
  observe(el: Element) {
    callbacks.set(el, this.callback);
  }
  unobserve() {}
  disconnect() {}
}

function sectionComesIntoView(id: string) {
  const el = document.getElementById(id)!;
  callbacks.get(el)!([{ isIntersecting: true }]);
}

describe("DynamicTitle", () => {
  beforeEach(() => {
    callbacks.clear();
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver =
      FakeIntersectionObserver;
    document.body.innerHTML = homeSections.map((s) => `<section id="${s.id}"></section>`).join("");
    document.title = seo.title;
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("leaves the page title alone until a person scrolls or taps", () => {
    render(<DynamicTitle />);
    sectionComesIntoView("hero");
    sectionComesIntoView("journey");
    expect(document.title).toBe(seo.title);
  });

  it("follows the section on screen after the first scroll", () => {
    render(<DynamicTitle />);
    fireEvent.wheel(window);
    sectionComesIntoView("journey");
    expect(document.title).toBe(sectionTitles.journey);
  });

  it("goes back to the page title when the hero is on screen again", () => {
    render(<DynamicTitle />);
    fireEvent.keyDown(window, { key: "ArrowDown" });
    sectionComesIntoView("devotion");
    expect(document.title).toBe(sectionTitles.devotion);
    sectionComesIntoView("hero");
    expect(document.title).toBe(seo.title);
  });
});
