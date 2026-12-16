"use client";

import { useImmersiveContext } from "../components/immersive/ImmersiveProvider";

export function useReducedMotion(): boolean {
  return !useImmersiveContext().motionEnabled;
}
