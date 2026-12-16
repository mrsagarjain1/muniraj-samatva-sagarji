"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronUp, Search } from "lucide-react";
import { pagesIndex } from "../lib/datasets/pages-index";

export function ArchiveExplorer() {
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pagesIndex.filter((p) => {
      if (sourceFilter !== "all" && p.source !== sourceFilter) return false;
      if (!q) return true;
      if (
        p.title.toLowerCase().includes(q) ||
        p.sourceUrl.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      ) {
        return true;
      }
      return p.links.some(
        (lk) =>
          lk.title.toLowerCase().includes(q) ||
          lk.url.toLowerCase().includes(q)
      );
    });
  }, [query, sourceFilter]);

  return (
    <div className="mx-auto max-w-[110rem] px-[var(--page-gutter)] py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-rule/70 pb-6 lg:flex-row lg:items-center">
        <div className="relative flex-1 max-w-2xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any of the 58 source pages or their embedded links..."
            aria-label="Search extracted pages archive"
            className="w-full rounded-xl border border-rule bg-cream py-3 pl-10 pr-4 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: `All (${pagesIndex.length})` },
            { id: "wonderfuljainism.com", label: "wonderfuljainism.com (37)" },
            { id: "taplink.cc (WJ Sister Hub)", label: "Sister Hubs (8)" },
            { id: "wonderfuljainism.in", label: "wonderfuljainism.in (13)" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSourceFilter(f.id)}
              className={`rounded-lg px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] transition-colors ${
                sourceFilter === f.id
                  ? "bg-text text-cream"
                  : "border border-rule/70 bg-cream text-body hover:border-saffron hover:text-saffron"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-muted">
        Showing {filtered.length} of {pagesIndex.length} REA-captured source pages
      </p>

      <div className="mt-6 space-y-3">
        {filtered.map((pg, idx) => {
          const isOpen = expandedId === pg.id;
          return (
            <article
              key={pg.id}
              className="rounded-2xl border border-rule/70 bg-cream p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em]">
                    <span className="text-saffron">
                      {String(idx + 1).padStart(2, "0")} · {pg.source}
                    </span>
                    <span className="text-rule">·</span>
                    <span className="text-muted">
                      {pg.linkCount > 0
                        ? `${pg.linkCount} Links`
                        : `${"textChars" in pg ? pg.textChars : 0} Chars`}
                    </span>
                    <span className="text-rule">·</span>
                    <span className="truncate text-muted">
                      Evidence {pg.evidenceId.slice(0, 14)}…
                    </span>
                  </div>

                  <h2 className="dev-serif mt-1 text-lg font-bold text-text">
                    {pg.title}
                  </h2>

                  <a
                    href={pg.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 break-all font-mono text-[0.68rem] text-muted hover:text-saffron pointer-coarse:py-2"
                  >
                    <span>{pg.sourceUrl}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </a>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link
                    href={pg.appRoute}
                    className="rounded-lg bg-text px-3.5 py-2 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-cream transition-colors hover:bg-saffron"
                  >
                    Open in Sanctuary
                  </Link>
                  {pg.links.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : pg.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-paper px-3 py-2 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-text transition-colors hover:border-saffron hover:text-saffron"
                    >
                      <span>{isOpen ? "Hide Links" : `Inspect ${pg.links.length} Links`}</span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {isOpen && pg.links.length > 0 && (
                <div className="mt-5 border-t border-rule/50 pt-4">
                  <ul className="grid max-h-96 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                    {pg.links.map((lk, i) => (
                      <li key={`${lk.url}-${i}`}>
                        <a
                          href={lk.url}
                          target={lk.url.startsWith("http") ? "_blank" : undefined}
                          rel={lk.url.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-2 rounded-lg border border-rule/50 bg-paper px-3 py-2 text-xs text-text transition-colors hover:border-saffron hover:text-saffron"
                        >
                          <span className="truncate">
                            {lk.title || lk.url}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 text-muted group-hover:text-saffron" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
