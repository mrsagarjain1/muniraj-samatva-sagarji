"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const DRIFT_RANGE = 900;

interface DriftProps {
  children: ReactNode;
  className?: string;
  rise: number;
}

export function Drift({ children, className = "", rise }: DriftProps) {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const y = useTransform(scrollY, [0, DRIFT_RANGE], [0, reduced ? 0 : -rise]);

  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
