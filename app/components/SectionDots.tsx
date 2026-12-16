"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { homeSections } from "../lib/content";

export function SectionDots() {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    homeSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[entries.length - 1]?.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    const onScroll = () => setVisible(window.scrollY > 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.aside
      aria-label="Page chapters"
      className="fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 20 }}
      transition={{ duration: 0.35 }}
    >
      {homeSections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          title={label}
          className="group flex items-center justify-end gap-2"
        >
          <span className="rounded bg-paper/95 px-1.5 py-0.5 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron opacity-0 shadow-xs transition-opacity duration-200 group-hover:opacity-100">
            {label}
          </span>
          <motion.span
            className="block rounded-full bg-saffron ring-1 ring-paper/80 transition-all duration-300"
            animate={{
              width: active === id ? 20 : 6,
              height: 6,
              opacity: active === id ? 1 : 0.4,
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        </a>
      ))}
    </motion.aside>
  );
}
