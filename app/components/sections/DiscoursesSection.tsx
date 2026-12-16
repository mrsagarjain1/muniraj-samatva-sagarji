"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, PlayCircle, Presentation, Search } from "lucide-react";
import { discourses } from "../../lib/datasets/discourses";
import { samadhan } from "../../lib/datasets/samadhan";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";
import { TabButton } from "../TabButton";
import { FocusTarget } from "../TopicFocus";

const SERIES_TAGS: Record<string, string[]> = {
  "rahasya-webseries": ["Karma", "Tatva", "Scripture"],
  "youth-special": ["Youth", "Workshop"],
  "brihad-dravya-playlist": ["Dravya", "Scripture"],
  "life-management": ["Youth", "Workshop", "Samatva"],
  "vishapahar-playlist": ["Bhakti", "Stotra"],
  "siddhoham-dhyan": ["Meditation", "Samatva"],
  "chaturmas-2025": ["Chaturmas", "Samatva"],
  "jigyasa-samadhan-playlist": ["Q&A", "Youth"],
};

export default function DiscoursesSection() {
  const [activeSeason, setActiveSeason] = useState(discourses.seasons[0].id);
  const [qaQuery, setQaQuery] = useState("");

  const selectedSeason =
    discourses.seasons.find((s) => s.id === activeSeason) ?? discourses.seasons[0];

  const filteredQa = useMemo(() => {
    const q = qaQuery.trim().toLowerCase();
    const list = q
      ? samadhan.items.filter((item) => item.question.toLowerCase().includes(q))
      : samadhan.items;
    return list.slice(0, 8);
  }, [qaQuery]);

  return (
    <section
      id="discourses"
      className="paper-grid-soft px-[var(--page-gutter)] pb-24 pt-20 text-text sm:pt-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <ScrollReveal>
          <div className="border-b border-rule pb-12">
            <SectionHeading
              eyebrow="Pravachan & Sessions"
              title="Listen to Jinavani."
              hindi="श्रमण मुनि श्री समत्व सागर जी महाराज के मुखारबिंद से अमृतमय वाणी"
              lead="Daily live broadcasts, 15 foundational Jain scripture series, 390 Brihad Dravya Sangrah episodes, 5 Youth Seasons, Digital Pathshala decks, and 223 Jigyasa Samadhan answers."
              count={discourses.pravachanSeries.length}
              align="center"
            />
          </div>
        </ScrollReveal>

        {/* Daily Currently Running Sessions */}
        <ScrollReveal className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                Currently Running · Daily Schedule
              </p>
              <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                Ongoing Live Playlists
              </h3>
            </div>
            <Link
              href="/discourses"
              className="font-mono text-xs uppercase tracking-[0.12em] text-text underline decoration-saffron underline-offset-4 hover:text-saffron pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
            >
              Open All 550+ Discourses →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {discourses.dailySessions.map((session, i) => (
              <a
                key={session.id}
                href={session.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-rule/70 bg-cream/90 p-4 transition-all hover:border-saffron hover:shadow-sm"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                    {String(i + 1).padStart(2, "0")} · {session.schedule}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-text group-hover:text-saffron">
                    {session.schedule.includes("6:30")
                      ? "Jigyasa Samadhan Live"
                      : session.schedule.includes("3:30")
                      ? "Panchastikaya Sangrah Pravachan"
                      : session.schedule.includes("8:45")
                      ? "Morning Swadhyaya & Pravachan"
                      : `Daily Discourse Series ${i + 1}`}
                  </p>
                </div>
                <PlayCircle className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-saffron" />
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured Web Series & Granth Pravachan Grid */}
        <ScrollReveal className="mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
            Must Watch · Core Series
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {discourses.featuredPlaylists.map((pl, idx) => (
              <FocusTarget
                key={pl.id}
                as="article"
                tags={SERIES_TAGS[pl.id] ?? ["Scripture"]}
                className="group flex flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-5 transition-colors hover:border-saffron"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                      {pl.tag}
                    </span>
                    <span className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="dev-serif mt-2.5 text-lg font-bold leading-snug text-text group-hover:text-saffron">
                    {pl.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-body">
                    {pl.subtitle}
                  </p>
                </div>
                <a
                  href={pl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 pointer-coarse:min-h-11 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-text transition-colors hover:text-saffron"
                >
                  <span>Open Playlist</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </FocusTarget>
            ))}
          </div>
        </ScrollReveal>

        {/* 15 Scripture Pravachan Index (Editorial 2-column ledger) */}
        <ScrollReveal className="mt-16 border-t border-rule pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                प्रवचन संग्रह · 15 Granth Discourses
              </p>
              <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                Scripture-by-Scripture Exposition
              </h3>
            </div>
            <TabButton href="/discourses#brihad-dravya-sangrah" label="390 Dravya Episodes" />
          </div>

          <div className="mt-7 grid gap-x-8 gap-y-1 md:grid-cols-2">
            {discourses.pravachanSeries.map((series, idx) => {
              const rowContent = (
                <div className="group flex items-start justify-between gap-4 border-b border-rule/60 py-4 transition-colors hover:border-saffron">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-[0.68rem] text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="dev-serif text-base font-bold text-text group-hover:text-saffron">
                        {series.title}
                      </p>
                      {series.description && (
                        <p className="mt-1 text-xs leading-relaxed text-body">
                          {series.description}
                        </p>
                      )}
                      {series.author && (
                        <p className="mt-1 font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
                          {series.author}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron" />
                </div>
              );

              return (
                <FocusTarget
                  key={series.id}
                  tags={["Scripture", "Dravya", "Karma", "Tatva"]}
                >
                  {series.internal ? (
                    <Link href={series.url}>{rowContent}</Link>
                  ) : (
                    <a href={series.url} target="_blank" rel="noopener noreferrer">
                      {rowContent}
                    </a>
                  )}
                </FocusTarget>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Seasons 01-05 Interactive Tabs + Digital Pathshala */}
        <div className="mt-16 grid gap-10 border-t border-rule pt-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              Special Sessions · Seasons 01 to 05
            </p>
            <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
              Youth &amp; Life Dialogues ({discourses.seasons.reduce((a, s) => a + s.episodes.length, 0)} Episodes)
            </h3>

            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Session seasons">
              {discourses.seasons.map((season) => (
                <button
                  key={season.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSeason === season.id}
                  onClick={() => setActiveSeason(season.id)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                    activeSeason === season.id
                      ? "bg-text text-cream"
                      : "border border-rule bg-cream text-body hover:border-saffron hover:text-saffron"
                  }`}
                >
                  {season.label} ({season.episodes.length})
                </button>
              ))}
            </div>

            <p className="mt-3 text-sm text-muted">{selectedSeason.subtitle}</p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {selectedSeason.episodes.slice(0, 9).map((ep) => (
                <a
                  key={ep.url}
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-lg border border-rule/60 bg-cream px-3 py-2.5 text-xs font-medium text-text transition-colors hover:border-saffron hover:text-saffron"
                >
                  <span className="truncate">
                    Ep {String(ep.index).padStart(2, "0")}
                  </span>
                  <PlayCircle className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-saffron" />
                </a>
              ))}
            </div>

            <div className="mt-5">
              <Link
                href="/discourses#seasons"
                className="font-mono text-xs uppercase tracking-[0.12em] text-saffron hover:underline pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
              >
                View all episodes across Seasons 01–05 →
              </Link>
            </div>
          </ScrollReveal>

          {/* Digital Pathshala Slides */}
          <ScrollReveal delay={0.06}>
            <div className="rounded-2xl border border-rule/70 bg-cream p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                WJ · Digital Pathshala
              </p>
              <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text">
                {discourses.digitalPathshala.length} Study Decks
              </h3>
              <p className="mt-1.5 text-sm text-body">
                Structured Google Slides presentations for self-study and community Pathshala classes.
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {discourses.digitalPathshala.slice(0, 6).map((mod) => (
                  <li key={mod.url}>
                    <a
                      href={mod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg border border-rule/50 bg-paper px-3.5 py-2.5 text-sm text-text transition-colors hover:border-saffron hover:text-saffron"
                    >
                      <span className="flex items-center gap-2.5">
                        <Presentation className="h-4 w-4 text-saffron" aria-hidden="true" />
                        <span>{mod.title}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-saffron" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <Link
                  href="/discourses#pathshala"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-text underline decoration-saffron underline-offset-4 hover:text-saffron pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
                >
                  Open all {discourses.digitalPathshala.length} Pathshala decks →
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Live Jigyasa Samadhan Quick Search Preview */}
        <ScrollReveal className="mt-16 border-t border-rule pt-12">
          <div className="rounded-2xl border border-text/15 bg-cream p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                  आपकी हर जिज्ञासा का समाधान · {samadhan.items.length} Answered Questions
                </p>
                <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                  Search a life or dharma question.
                </h3>
              </div>
              <TabButton href="/samadhan" label={`All ${samadhan.items.length} Questions`} />
            </div>

            <div className="relative mt-6">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={qaQuery}
                onChange={(e) => setQaQuery(e.target.value)}
                placeholder="Type in Hindi or English (e.g. मूर्ति, गुरु, मन शांत, karma, family, stress, chaturmas)..."
                aria-label="Filter Jigyasa Samadhan questions"
                className="w-full rounded-xl border border-rule bg-paper py-3 pl-10 pr-4 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
              />
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {filteredQa.map((item) => (
                <a
                  key={item.index}
                  href={item.answerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-rule/60 bg-paper/75 p-4 transition-colors hover:border-saffron hover:bg-paper"
                >
                  <div>
                    <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                      प्रश्न #{item.index} · {item.platform}
                    </span>
                    <p className="mt-1 text-sm font-medium leading-snug text-text group-hover:text-saffron">
                      {item.question}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
