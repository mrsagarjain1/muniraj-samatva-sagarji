"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { samadhan } from "../lib/datasets/samadhan";
import { TabButton } from "../components/TabButton";

const QUICK_TOPICS = [
  { label: "All", q: "" },
  { label: "गुरु / Guru", q: "गुरु" },
  { label: "मंदिर / मूर्ति", q: "मूर्ति" },
  { label: "कर्म / Karma", q: "कर्म" },
  { label: "चातुर्मास", q: "चातुर्मास" },
  { label: "Family / Life", q: "life" },
  { label: "Spiritual / Soul", q: "spiritual" },
  { label: "Mind / शान्ति", q: "मन" },
];

export function SamadhanExplorer() {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(48);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return samadhan.items;
    return samadhan.items.filter((item) =>
      item.question.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-[110rem] px-[var(--page-gutter)] py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-rule/70 pb-8 lg:flex-row lg:items-center">
        <div className="relative flex-1 max-w-2xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(48);
            }}
            placeholder="Search any question in Hindi or English..."
            aria-label="Search Jigyasa Samadhan questions"
            className="w-full rounded-xl border border-rule bg-cream py-3 pl-10 pr-4 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <TabButton
            href={samadhan.youtubePlaylistUrl}
            label="YouTube Playlist"
            external
          />
          <TabButton
            href={samadhan.instagramUrl}
            label="@wonderful_samadhan"
            external
          />
        </div>
      </div>

      {/* Topic chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {QUICK_TOPICS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => {
              setQuery(t.q);
              setVisibleCount(48);
            }}
            className={`rounded-lg px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] transition-colors ${
              query.toLowerCase() === t.q.toLowerCase()
                ? "bg-text text-cream"
                : "border border-rule/70 bg-cream text-body hover:border-saffron hover:text-saffron"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-muted">
        Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} questions
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-rule/60 bg-cream p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            No questions matched &ldquo;{query}&rdquo;. Try another Hindi or English keyword.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-3.5 md:grid-cols-2">
          {filtered.slice(0, visibleCount).map((item) => (
            <a
              key={item.index}
              href={item.answerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-xl border border-rule/70 bg-cream p-5 transition-all hover:border-saffron hover:shadow-xs"
            >
              <div>
                <p className="font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                  प्रश्न #{String(item.index).padStart(3, "0")} · {item.platform}
                </p>
                <p className="mt-1.5 text-base font-medium leading-relaxed text-text group-hover:text-saffron">
                  {item.question}
                </p>
                <span className="mt-3 inline-block font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-muted group-hover:text-saffron">
                  उत्तर देखें (Watch Answer) →
                </span>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 60)}
            className="rounded-lg bg-text px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-cream transition-colors hover:bg-saffron"
          >
            Load More ({filtered.length - visibleCount} remaining)
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filtered.length)}
            className="rounded-lg border border-rule bg-cream px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-text transition-colors hover:border-saffron hover:text-saffron"
          >
            Show All {filtered.length}
          </button>
        </div>
      )}
    </div>
  );
}
