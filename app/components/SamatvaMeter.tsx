"use client";

import { useState } from "react";
import { useMotionValueEvent } from "framer-motion";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { stageAtProgress, stageProgressPercent, STAGES } from "../lib/samatva";

export function SamatvaMeter({ className = "" }: { className?: string }) {
  const progress = useScrollProgress();
  const [value, setValue] = useState(0);

  useMotionValueEvent(progress, "change", (latest) => {
    setValue(latest);
  });

  const stage = stageAtProgress(value);
  const pct = stageProgressPercent(value);

  return (
    <div
      className={`hidden items-center gap-2.5 sm:inline-flex ${className}`}
      title={`Spiritual scroll path: ${stage.label} (${stage.sanskrit}), ${pct}%`}
      aria-label={`Reading progress ${pct}%, stage ${stage.label}`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full transition-colors duration-300"
        style={{ backgroundColor: stage.accent }}
      />
      <span className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-paper">
        {stage.label}
      </span>
      <span className="dev-serif text-xs text-gold/90">{stage.sanskrit}</span>
      {/* The six progress bars need room: shown on tablets and wide screens, hidden while the full top menu is tight (1344 to 1535px). */}
      <span className="hidden items-center gap-0.5 lg:inline-flex menu:hidden 2xl:inline-flex" aria-hidden="true">
        {STAGES.map((s, idx) => {
          const filled = idx <= STAGES.findIndex((x) => x.id === stage.id);
          return (
            <span
              key={s.id}
              className="h-1 w-2.5 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: filled ? stage.accent : "rgba(242,237,230,0.2)",
              }}
            />
          );
        })}
      </span>
    </div>
  );
}
