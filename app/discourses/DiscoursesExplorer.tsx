"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, PlayCircle, Presentation, Search } from "lucide-react";
import { discourses } from "../lib/datasets/discourses";

export function DiscoursesExplorer() {
  const [dravyaQuery, setDravyaQuery] = useState("");
  const [dravyaLimit, setDravyaLimit] = useState(36);
  const [vishapaharQuery, setVishapaharQuery] = useState("");
  const [activeSeason, setActiveSeason] = useState(discourses.seasons[0].id);

  const filteredDravya = useMemo(() => {
    const q = dravyaQuery.trim().toLowerCase();
    if (!q) return discourses.brihadDravyaEpisodes;
    return discourses.brihadDravyaEpisodes.filter((ep) =>
      ep.title.toLowerCase().includes(q)
    );
  }, [dravyaQuery]);

  const filteredVishapahar = useMemo(() => {
    const q = vishapaharQuery.trim().toLowerCase();
    if (!q) return discourses.vishapaharTalks;
    return discourses.vishapaharTalks.filter((t) =>
      t.title.toLowerCase().includes(q)
    );
  }, [vishapaharQuery]);

  const currentSeason =
    discourses.seasons.find((s) => s.id === activeSeason) ?? discourses.seasons[0];

  return (
    <div className="mx-auto max-w-[110rem] space-y-20 px-[var(--page-gutter)] py-16">
      {/* Quick Jump Bar */}
      <nav
        aria-label="Discourse sections"
        className="flex flex-wrap gap-2 border-b border-rule/60 pb-6"
      >
        {[
          { href: "#daily", label: "Daily Live" },
          { href: "#pravachan-series", label: "15 Granth Series" },
          { href: "#brihad-dravya-sangrah", label: `Brihad Dravya (${discourses.brihadDravyaEpisodes.length})` },
          { href: "#vishapahar", label: `Vishapahar & Life (${discourses.vishapaharTalks.length})` },
          { href: "#seasons", label: "Seasons 01–05" },
          { href: "#special-talks", label: "Special Talks" },
          { href: "#pathshala", label: "Digital Pathshala" },
        ].map((lnk) => (
          <a
            key={lnk.href}
            href={lnk.href}
            className="rounded-lg border border-rule/70 bg-cream px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-text transition-colors hover:border-saffron hover:text-saffron"
          >
            {lnk.label}
          </a>
        ))}
      </nav>

      {/* Daily Running + Featured Playlists */}
      <section id="daily">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Daily &amp; Featured Playlists
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Core Spiritual Series
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {discourses.featuredPlaylists.map((pl) => (
            <a
              key={pl.id}
              href={pl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-5 transition-colors hover:border-saffron"
            >
              <div>
                <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                  {pl.tag}
                </span>
                <h3 className="dev-serif mt-2 text-base font-bold leading-snug text-text group-hover:text-saffron">
                  {pl.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">
                  {pl.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-text group-hover:text-saffron">
                Watch on YouTube <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 15 Granth Pravachan Series */}
      <section id="pravachan-series" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          प्रवचन संग्रह · Scripture Playlists
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          15 Foundational Jain Granth Series
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {discourses.pravachanSeries.map((s, idx) => (
            <a
              key={s.id}
              href={s.url}
              target={s.internal ? undefined : "_blank"}
              rel={s.internal ? undefined : "noopener noreferrer"}
              className="group flex items-start justify-between gap-4 rounded-xl border border-rule/70 bg-cream p-5 transition-colors hover:border-saffron"
            >
              <div className="flex gap-3.5">
                <span className="font-mono text-xs text-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="dev-serif text-lg font-bold text-text group-hover:text-saffron">
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="mt-1 text-xs leading-relaxed text-body">
                      {s.description}
                    </p>
                  )}
                  {s.author && (
                    <p className="mt-1.5 font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.08em] text-saffron">
                      {s.author}
                    </p>
                  )}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* 390 Brihad Dravya Sangrah Episodes */}
      <section id="brihad-dravya-sangrah" className="border-t border-rule pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              बृहद् द्रव्य संग्रह · Complete Index ({discourses.brihadDravyaEpisodes.length} Lectures)
            </p>
            <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
              Brihad Dravya Sangrah Archive
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={dravyaQuery}
              onChange={(e) => {
                setDravyaQuery(e.target.value);
                setDravyaLimit(36);
              }}
              placeholder="Search 390 lectures (e.g. जीव, सुख, कर्म)..."
              aria-label="Search Brihad Dravya Sangrah lectures"
              className="w-full rounded-xl border border-rule bg-cream py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
            />
          </div>
        </div>

        <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          Showing {Math.min(dravyaLimit, filteredDravya.length)} of{" "}
          {filteredDravya.length} matching lectures
        </p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDravya.slice(0, dravyaLimit).map((ep) => (
            <a
              key={`${ep.index}-${ep.url}`}
              href={ep.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-rule/60 bg-cream px-4 py-3 transition-colors hover:border-saffron"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[0.65rem] max-sm:text-[0.6875rem] text-saffron">
                  #{String(ep.index).padStart(3, "0")}
                </span>
                <span className="truncate text-sm font-medium text-text group-hover:text-saffron">
                  {ep.title}
                </span>
              </div>
              <PlayCircle className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>

        {dravyaLimit < filteredDravya.length && (
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setDravyaLimit((n) => n + 60)}
              className="rounded-lg bg-text px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-cream transition-colors hover:bg-saffron"
            >
              Load More ({filteredDravya.length - dravyaLimit} remaining)
            </button>
            <button
              type="button"
              onClick={() => setDravyaLimit(filteredDravya.length)}
              className="rounded-lg border border-rule bg-cream px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-text transition-colors hover:border-saffron hover:text-saffron"
            >
              Show All {filteredDravya.length}
            </button>
          </div>
        )}
      </section>

      {/* 45 Vishapahar & Practical Life Discourses */}
      <section id="vishapahar" className="border-t border-rule pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              विषापहार स्तोत्र एवं जीवनोपयोगी प्रवचन · {discourses.vishapaharTalks.length} Talks
            </p>
            <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
              Practical Clarity &amp; Bhakti Series
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={vishapaharQuery}
              onChange={(e) => setVishapaharQuery(e.target.value)}
              placeholder="Filter talks..."
              aria-label="Filter Vishapahar and practical life talks"
              className="w-full rounded-xl border border-rule bg-cream py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVishapahar.map((tk) => (
            <a
              key={`${tk.index}-${tk.url}`}
              href={tk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-rule/60 bg-cream px-4 py-3 transition-colors hover:border-saffron"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[0.65rem] max-sm:text-[0.6875rem] text-saffron">
                  {String(tk.index).padStart(2, "0")}
                </span>
                <span className="truncate text-sm font-medium text-text group-hover:text-saffron">
                  {tk.title}
                </span>
              </div>
              <PlayCircle className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* Seasons 01 to 05 */}
      <section id="seasons" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Special Sessions · Seasons 01 – 05
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Complete Youth Session Seasons
        </h2>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist">
          {discourses.seasons.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeSeason === s.id}
              onClick={() => setActiveSeason(s.id)}
              className={`rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                activeSeason === s.id
                  ? "bg-text text-cream"
                  : "border border-rule bg-cream text-body hover:border-saffron hover:text-saffron"
              }`}
            >
              {s.label} ({s.episodes.length})
            </button>
          ))}
        </div>

        <p className="mt-3 text-sm text-body">{currentSeason.subtitle}</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {currentSeason.episodes.map((ep) => (
            <a
              key={ep.url}
              href={ep.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-rule/70 bg-cream p-4 transition-colors hover:border-saffron"
            >
              <div>
                <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                  {currentSeason.label}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-text group-hover:text-saffron">
                  Episode {String(ep.index).padStart(2, "0")}
                </p>
              </div>
              <PlayCircle className="h-5 w-5 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* Special Talks & Digital Pathshala */}
      <div className="grid gap-12 border-t border-rule pt-14 lg:grid-cols-2">
        <section id="special-talks">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
            विशिष्ट तार्किक विषय · Special Talks
          </p>
          <h2 className="display mt-2 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
            Historical &amp; Rational Inquiries
          </h2>
          <ul className="mt-5 space-y-2.5">
            {discourses.specialTalks.map((st, idx) => (
              <li key={st.id}>
                <a
                  href={st.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-rule/70 bg-cream p-4 transition-colors hover:border-saffron"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-saffron">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="dev-serif text-base font-bold text-text group-hover:text-saffron">
                      {st.title}
                    </span>
                  </span>
                  <PlayCircle className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="pathshala">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
            WJ · Digital Pathshala
          </p>
          <h2 className="display mt-2 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
            All {discourses.digitalPathshala.length} Presentation Modules
          </h2>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {discourses.digitalPathshala.map((mod) => (
              <li key={mod.url}>
                <a
                  href={mod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-rule/70 bg-cream p-4 transition-colors hover:border-saffron"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold text-text group-hover:text-saffron">
                    <Presentation className="h-4 w-4 shrink-0 text-saffron" />
                    <span>{mod.title}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
