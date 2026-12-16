"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Phone, Search } from "lucide-react";
import { directory } from "../lib/datasets/directory";

export function DirectoryExplorer() {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directory.categories
      .filter((cat) => selectedCat === "all" || cat.id === selectedCat)
      .map((cat) => ({
        ...cat,
        items: q
          ? cat.items.filter(
              (it) =>
                it.title.toLowerCase().includes(q) ||
                it.subtitle.toLowerCase().includes(q) ||
                cat.title.toLowerCase().includes(q) ||
                cat.englishTitle.toLowerCase().includes(q)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [query, selectedCat]);

  const totalShown = filteredCategories.reduce((s, c) => s + c.items.length, 0);

  return (
    <div className="mx-auto max-w-[110rem] px-[var(--page-gutter)] py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-rule/70 pb-6 lg:flex-row lg:items-center">
        <div className="relative flex-1 max-w-2xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Acharyas, Munis, Doctors, Scholars, Wikipedia, Temples, Printers, Samagri..."
            aria-label="Search Sampoorna Jain Dharma directory"
            className="w-full rounded-xl border border-rule bg-cream py-3 pl-10 pr-4 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
          />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
          Showing {totalShown} entries across {filteredCategories.length} categories
        </p>
      </div>

      {/* Category Filter Bar */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCat("all")}
          className={`rounded-lg px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] transition-colors ${
            selectedCat === "all"
              ? "bg-text text-cream"
              : "border border-rule/70 bg-cream text-body hover:border-saffron hover:text-saffron"
          }`}
        >
          All Categories
        </button>
        {directory.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`rounded-lg px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] transition-colors ${
              selectedCat === cat.id
                ? "bg-text text-cream"
                : "border border-rule/70 bg-cream text-body hover:border-saffron hover:text-saffron"
            }`}
          >
            {cat.englishTitle} ({cat.items.length})
          </button>
        ))}
      </div>

      {/* Category Sections */}
      <div className="mt-12 space-y-16">
        {filteredCategories.map((cat) => (
          <section key={cat.id} id={cat.id} className="border-t border-rule pt-10 first:border-t-0 first:pt-0">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              {cat.englishTitle} · {cat.items.length} Entries
            </p>
            <h2 className="dev-serif mt-1.5 text-2xl font-bold text-text sm:text-3xl">
              {cat.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-body">{cat.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item, idx) => {
                const isPhone = item.url.startsWith("tel:");
                return (
                  <a
                    key={`${cat.id}-${idx}-${item.url}`}
                    href={item.url}
                    target={isPhone ? undefined : "_blank"}
                    rel={isPhone ? undefined : "noopener noreferrer"}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-rule/60 bg-cream p-4 transition-colors hover:border-saffron"
                  >
                    <div className="min-w-0">
                      {"group" in item && typeof item.group === "string" && item.group !== "General" && (
                        <p className="font-mono text-[0.6rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-saffron">
                          {item.group}
                        </p>
                      )}
                      <p className="mt-0.5 text-sm font-semibold leading-snug text-text group-hover:text-saffron">
                        {item.title || "Open Link"}
                      </p>
                      {item.subtitle && (
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {item.subtitle}
                        </p>
                      )}
                      {isPhone && (
                        <p className="mt-1.5 font-mono text-[0.68rem] text-saffron">
                          {item.url.replace(/^tel:/, "")}
                        </p>
                      )}
                    </div>
                    {isPhone ? (
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                    ) : (
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
                    )}
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
