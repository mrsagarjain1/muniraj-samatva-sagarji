"use client";

import { useEffect, useState } from "react";
import { useTabVisibility } from "../hooks/useTabVisibility";

function formatIndiaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  } catch {
    return "";
  }
}

export function IstClockBadge() {
  const tabVisible = useTabVisibility();
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const update = () => setTimeStr(formatIndiaTime(new Date()));
    update();
    if (!tabVisible) return;
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, [tabVisible]);

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-text/15 bg-cream/90 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-body">
      <span className="inline-flex items-center gap-1.5 text-text">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-sage"
          style={{ boxShadow: "0 0 0 3px rgba(77,119,96,0.22)" }}
        />
        Daily Jinavani
      </span>
      <span aria-hidden="true" className="text-rule">
        ·
      </span>
      <span>8:45 AM · 3:30 PM · 6:30 PM IST</span>
      {timeStr && (
        <>
          <span aria-hidden="true" className="hidden text-rule sm:inline">
            ·
          </span>
          <span className="hidden text-saffron sm:inline">India {timeStr}</span>
        </>
      )}
    </div>
  );
}
