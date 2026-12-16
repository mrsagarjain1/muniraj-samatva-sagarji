"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { useImmersiveContext } from "./immersive/ImmersiveProvider";

export function MotionPolicy({ children }: { children: ReactNode }) {
  const { motionOverride } = useImmersiveContext();
  const reducedMotion =
    motionOverride === "off"
      ? "always"
      : motionOverride === "on"
      ? "never"
      : "user";

  return <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>;
}
