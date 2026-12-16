"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type MotionOverride = "auto" | "on" | "off";

export interface ImmersiveContextValue {
  motionEnabled: boolean;
  tabVisible: boolean;
  motionOverride: MotionOverride;
  setMotionOverride: (override: MotionOverride) => void;
}

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const ImmersiveContext = createContext<ImmersiveContextValue | null>(null);

function hasMatchMedia(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function";
}

function subscribeToMotionPreference(onChange: () => void): () => void {
  if (!hasMatchMedia()) return () => {};
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readSystemMotionEnabled(): boolean {
  return hasMatchMedia() ? !window.matchMedia(MOTION_QUERY).matches : true;
}

function readServerMotionEnabled(): boolean {
  return false;
}

function subscribeToVisibility(onChange: () => void): () => void {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function readTabVisible(): boolean {
  return document.visibilityState !== "hidden";
}

function readServerTabVisible(): boolean {
  return true;
}

export function ImmersiveProvider({ children }: { children: ReactNode }) {
  const systemMotionEnabled = useSyncExternalStore(
    subscribeToMotionPreference,
    readSystemMotionEnabled,
    readServerMotionEnabled
  );
  const tabVisible = useSyncExternalStore(
    subscribeToVisibility,
    readTabVisible,
    readServerTabVisible
  );
  const [motionOverride, setMotionOverride] = useState<MotionOverride>("auto");

  const motionEnabled =
    motionOverride === "auto" ? systemMotionEnabled : motionOverride === "on";

  const value = useMemo<ImmersiveContextValue>(
    () => ({ motionEnabled, tabVisible, motionOverride, setMotionOverride }),
    [motionEnabled, tabVisible, motionOverride]
  );

  return (
    <ImmersiveContext.Provider value={value}>
      {children}
    </ImmersiveContext.Provider>
  );
}

export function useImmersiveContext(): ImmersiveContextValue {
  const context = useContext(ImmersiveContext);
  if (context === null) {
    throw new Error(
      "useImmersiveContext must be used within an <ImmersiveProvider>"
    );
  }
  return context;
}
