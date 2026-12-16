"use client";

import { useImmersiveContext } from "../components/immersive/ImmersiveProvider";

export function useTabVisibility(): boolean {
  return useImmersiveContext().tabVisible;
}
