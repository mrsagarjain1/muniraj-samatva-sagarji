"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the home page section that is crossing the middle of the screen,
 * or null when `enabled` is false (on any page other than the home page).
 */
export function useActiveSection(ids: readonly string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const observers: IntersectionObserver[] = [];

    for (const id of key.split("|")) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[entries.length - 1]?.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [key, enabled]);

  return enabled ? active : null;
}
