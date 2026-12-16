"use client";

import { useImmersiveContext } from "./immersive/ImmersiveProvider";

export function MotionToggle() {
  const { motionEnabled, setMotionOverride } = useImmersiveContext();

  return (
    <button
      type="button"
      onClick={() => setMotionOverride(motionEnabled ? "off" : "on")}
      aria-pressed={!motionEnabled}
      aria-label={
        motionEnabled ? "Turn off ambient motion" : "Turn on ambient motion"
      }
      title={motionEnabled ? "Turn off motion" : "Turn on motion"}
      className="fixed bottom-4 right-4 z-[90] flex items-center gap-2 max-sm:hidden rounded-lg border border-key-ink bg-key px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-key-ink shadow-[0_3px_#211f1d] transition-colors hover:bg-key-ink hover:text-cream"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          motionEnabled ? "bg-sage" : "bg-muted"
        }`}
        style={
          motionEnabled
            ? { boxShadow: "0 0 0 3px rgba(77,119,96,0.28)" }
            : undefined
        }
      />
      <span className="hidden sm:inline">
        {motionEnabled ? "Motion on" : "Motion off"}
      </span>
    </button>
  );
}
