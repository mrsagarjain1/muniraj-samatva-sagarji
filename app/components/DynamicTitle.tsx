"use client";

import { useEffect } from "react";
import { homeSections, sectionTitles, seo } from "../lib/content";

/** A scroll, key press or tap that a person made (a script or a robot scrolling would not fire these). */
const USER_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Shows the section on screen in the browser tab while someone reads the home page.
 *
 * It waits for the first real scroll, key press or tap. Without that wait the title would
 * change at page load (the first section is already on screen), so a search engine that opens
 * the page without scrolling would read a different title than the one in the page's metadata.
 */
export function DynamicTitle() {
  useEffect(() => {
    let personIsHere = false;
    const onUserEvent = () => {
      personIsHere = true;
      USER_EVENTS.forEach((name) => window.removeEventListener(name, onUserEvent));
    };
    USER_EVENTS.forEach((name) =>
      window.addEventListener(name, onUserEvent, { passive: true })
    );

    const observers: IntersectionObserver[] = [];

    homeSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (!personIsHere) return;
          if (!entries[entries.length - 1]?.isIntersecting) return;
          document.title = id === "hero" ? seo.title : (sectionTitles[id] ?? seo.title);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      USER_EVENTS.forEach((name) => window.removeEventListener(name, onUserEvent));
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return null;
}
