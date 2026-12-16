"use client";

import { useEffect } from "react";

const INPUT_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
const REAIM_AFTER_MS = [250, 800, 1600];

/**
 * Opening a link such as /#journey in a fresh tab makes the browser start a smooth scroll
 * (the site sets `scroll-behavior: smooth`) while the long home page is still loading, and
 * that scroll is dropped, so the visitor stays near the top. This makes the first jump
 * instant, then re-aims briefly while fonts and pictures settle. It stops at the first touch,
 * wheel or key press. Moving between pages is handled by Next.js (see data-scroll-behavior
 * on <html> in layout.tsx), so this only runs once, on the first load.
 */
export function InitialHashScroll() {
  useEffect(() => {
    if (window.location.hash.length < 2) return;
    const id = decodeURIComponent(window.location.hash.slice(1));

    const jump = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    };

    jump();
    const timers = REAIM_AFTER_MS.map((ms) => window.setTimeout(jump, ms));
    const stop = () => timers.forEach((t) => window.clearTimeout(t));
    INPUT_EVENTS.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));

    return () => {
      stop();
      INPUT_EVENTS.forEach((e) => window.removeEventListener(e, stop));
    };
  }, []);

  return null;
}
