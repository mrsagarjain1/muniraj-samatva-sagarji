"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "../hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-saffron"
      style={{ scaleX: progress }}
      aria-hidden="true"
    />
  );
}
