"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
}

export function AnimatedCounter({ value, duration = 1.1 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const [animated, setAnimated] = useState<string | null>(null);

  useEffect(() => {
    if (!inView || target === null || reduced) return;

    let raf = 0;
    const start = performance.now();
    const ms = duration * 1000;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      setAnimated(`${current}${suffix}`);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setAnimated(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix, value, duration, reduced]);

  const shown =
    inView && !reduced && target !== null && animated !== null ? animated : value;

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
