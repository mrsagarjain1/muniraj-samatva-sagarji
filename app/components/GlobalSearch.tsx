"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { SearchItem } from "../lib/search-index";

interface SearchContextValue {
  open: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const SearchContext = createContext<SearchContextValue>({
  open: false,
  openSearch: () => {},
  closeSearch: () => {},
});

export function useGlobalSearch() {
  return useContext(SearchContext);
}

const CATEGORIES: Array<SearchItem["category"] | "All"> = [
  "All",
  "Discourse",
  "Samadhan",
  "Devotion",
  "Scripture",
  "Directory",
  "Archive Page",
];

export function GlobalSearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SearchItem["category"] | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The index lists every discourse, question, stotra and link on the site, about 700 KB of
  // text. It is fetched when search first opens, so it stays out of every page's first load.
  const [allItems, setAllItems] = useState<SearchItem[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);
  const loading = open && allItems.length === 0 && !loadFailed;

  useEffect(() => {
    if (!open || allItems.length > 0) return;
    let cancelled = false;
    import("../lib/search-index")
      .then((mod) => {
        if (cancelled) return;
        setAllItems(mod.getGlobalSearchIndex());
        setLoadFailed(false);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, allItems.length]);

  const results = useMemo(() => {
    if (!open) return [];
    const q = query.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
    return filtered.slice(0, 48);
  }, [allItems, category, open, query]);

  const value = useMemo<SearchContextValue>(
    () => ({
      open,
      openSearch: () => setOpen(true),
      closeSearch: () => setOpen(false),
    }),
    [open]
  );

  return (
    <SearchContext.Provider value={value}>
      {children}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search the Wonderful Jainism Sanctuary"
          className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/75 px-4 pb-8 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-text/20 bg-paper text-text shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-rule/60 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 1,100+ discourses, Samadhan Q&As, stotras, granths, Acharyas (Hindi or English)..."
                className="w-full bg-transparent text-base text-text placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule/60 text-body transition-colors hover:bg-text hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-rule/40 bg-paper-warm/70 px-5 py-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-2.5 py-1 pointer-coarse:py-2 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] transition-colors ${
                    category === cat
                      ? "bg-text text-cream"
                      : "border border-rule/60 bg-paper text-body hover:border-saffron hover:text-saffron"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <p
                  role="status"
                  className="py-12 text-center font-mono text-xs uppercase tracking-[0.12em] text-muted"
                >
                  {loading
                    ? "Loading the search index..."
                    : loadFailed
                      ? "The search index could not be loaded. Check your connection and try again."
                      : <>No matching entries found for &ldquo;{query}&rdquo;</>}
                </p>
              ) : (
                <ul className="divide-y divide-rule/30">
                  {results.map((item) => {
                    const row = (
                      <div className="group flex items-start justify-between gap-4 rounded-xl px-3.5 py-3 transition-colors hover:bg-paper-warm">
                        <div className="min-w-0">
                          <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                            {item.category}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold leading-snug text-text group-hover:text-saffron sm:text-base">
                            {item.title}
                          </p>
                          {item.subtitle && (
                            <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron" />
                      </div>
                    );

                    return (
                      <li key={item.id}>
                        {item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                          >
                            {row}
                          </a>
                        ) : (
                          <Link href={item.href} onClick={() => setOpen(false)}>
                            {row}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-rule/50 bg-paper-warm/60 px-5 py-2.5 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
              <span>Showing {results.length} of {allItems.length} indexed records</span>
              <span>ESC to close · Ctrl+K to toggle</span>
            </div>
          </div>
        </div>
      )}
    </SearchContext.Provider>
  );
}
