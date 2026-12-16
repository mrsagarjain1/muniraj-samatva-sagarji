"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, FileText, MapPin, Search } from "lucide-react";
import { library } from "../lib/datasets/library";

export function LibraryExplorer() {
  const [pdfQuery, setPdfQuery] = useState("");
  const [acharyaQuery, setAcharyaQuery] = useState("");
  const [activeEssay, setActiveEssay] = useState(0);
  const [activeGlory, setActiveGlory] = useState(0);

  const filteredPdfs = useMemo(() => {
    const q = pdfQuery.trim().toLowerCase();
    if (!q) return library.jainGranthPdfs;
    return library.jainGranthPdfs.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }, [pdfQuery]);

  const filteredAcharyaGranths = useMemo(() => {
    const q = acharyaQuery.trim().toLowerCase();
    if (!q) return library.acharyaVishuddha.granths;
    return library.acharyaVishuddha.granths.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.subtitle.toLowerCase().includes(q)
    );
  }, [acharyaQuery]);

  const { acharyaVishuddha } = library;

  return (
    <div className="mx-auto max-w-[110rem] space-y-20 px-[var(--page-gutter)] py-16">
      {/* Quick Jump Nav */}
      <nav
        aria-label="Library sections"
        className="flex flex-wrap gap-2 border-b border-rule/70 pb-6"
      >
        {[
          { href: "#featured-docs", label: "Key Books & Portals" },
          { href: "#pramukh-granths", label: `9 Pramukh Granths` },
          { href: "#granth-pdfs", label: `Granth PDFs (${library.jainGranthPdfs.length})` },
          { href: "#acharya-vishuddha", label: `Acharya Shri (${acharyaVishuddha.granths.length})` },
          { href: "#sahitya", label: `Sahitya Essays (${library.sahityaEssays.length})` },
          { href: "#symposiums", label: `Symposiums (${library.symposiums.length})` },
          { href: "#glory", label: `Glory of Jainism (${library.gloryChapters.length})` },
          { href: "#aahar-charya", label: "Aahar Charya Guide" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-lg border border-rule/70 bg-cream px-3 py-1.5 pointer-coarse:py-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-text transition-colors hover:border-saffron hover:text-saffron"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Featured Books, Transcripts & Repositories */}
      <section id="featured-docs">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Featured Documents &amp; Portals
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Books, Transcripts &amp; Repositories
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {library.featuredDocuments.map((doc) => (
            <a
              key={doc.title}
              href={doc.url}
              target={doc.url.startsWith("http") ? "_blank" : undefined}
              rel={doc.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-5 transition-colors hover:border-saffron"
            >
              <div>
                <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                  {doc.category}
                </span>
                <h3 className="dev-serif mt-2 text-lg font-bold text-text group-hover:text-saffron">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">
                  {doc.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[0.66rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-text group-hover:text-saffron">
                Open Resource <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 9 Pramukh Jain Granths */}
      <section id="pramukh-granths" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          प्रमुख जैन ग्रन्थ · The Four Anuyogas
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          9 Foundational Jain Scriptures
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {library.pramukhGranths.map((g, idx) => (
            <article
              key={g.id}
              className="flex flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                    {g.anuyog}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="dev-serif mt-2 text-xl font-bold text-text">
                  {g.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {g.description}
                </p>
              </div>
              {g.url && (
                <a
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 pointer-coarse:min-h-11 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-saffron hover:underline"
                >
                  Open Scripture PDF / Link <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 33+ Jain Granth PDFs */}
      <section id="granth-pdfs" className="border-t border-rule pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              जैन ग्रंथ PDF · Google Drive Vault ({library.jainGranthPdfs.length})
            </p>
            <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
              Downloadable Jain Granths
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={pdfQuery}
              onChange={(e) => setPdfQuery(e.target.value)}
              placeholder="Search Granth PDFs..."
              aria-label="Search downloadable Jain Granth PDFs"
              className="w-full rounded-xl border border-rule bg-cream py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPdfs.map((pdf) => (
            <a
              key={pdf.url}
              href={pdf.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-3 rounded-xl border border-rule/70 bg-cream p-4 transition-colors hover:border-saffron"
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                <div className="min-w-0">
                  <p className="dev-serif text-base font-bold text-text group-hover:text-saffron">
                    {pdf.title}
                  </p>
                  {pdf.subtitle && (
                    <p className="mt-0.5 text-xs text-muted">{pdf.subtitle}</p>
                  )}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* Acharya Shri 108 Vishuddha Sagar Ji Maharaj Complete Archive */}
      <section id="acharya-vishuddha" className="border-t border-rule pt-14">
        <div className="grid gap-8 rounded-2xl border border-text/15 bg-cream p-6 sm:p-9 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div className="crop-frame mx-auto w-48 lg:w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-paper-warm">
              <Image
                src="/images/acharya-vishuddha.png"
                alt={acharyaVishuddha.name}
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              दीक्षा गुरु · Acharya Lineage Archive
            </p>
            <h2 className="dev-serif mt-2 text-2xl font-bold text-text sm:text-3xl">
              {acharyaVishuddha.name}
            </h2>

            {acharyaVishuddha.facts.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {acharyaVishuddha.facts.map((fact) => (
                  <span
                    key={fact}
                    className="rounded-md border border-rule/70 bg-paper px-2.5 py-1 text-xs text-body"
                  >
                    {fact}
                  </span>
                ))}
              </div>
            )}

            {acharyaVishuddha.map && (
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-saffron" />
                <span>
                  {acharyaVishuddha.map.title} ({acharyaVishuddha.map.lat},{" "}
                  {acharyaVishuddha.map.lng})
                </span>
              </p>
            )}

            {acharyaVishuddha.contacts.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {acharyaVishuddha.contacts.map((c) => (
                  <div
                    key={c.title + c.text.slice(0, 15)}
                    className="rounded-lg border border-rule/60 bg-paper p-3 text-xs text-body"
                  >
                    <p className="font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-saffron">
                      {c.title}
                    </p>
                    <p className="mt-1 whitespace-pre-line">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Acharya Shri Official Links, Certificates & Channels */}
        <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Acharya Shri Discourses, World Records &amp; Official Links ({acharyaVishuddha.links.length})
        </h3>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {acharyaVishuddha.links.map((lk) => (
            <a
              key={`${lk.title}-${lk.url}`}
              href={lk.url}
              target={lk.url.startsWith("http") ? "_blank" : undefined}
              rel={lk.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-2 rounded-xl border border-rule/60 bg-cream px-4 py-3 text-sm transition-colors hover:border-saffron"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-text group-hover:text-saffron">
                  {lk.title}
                </p>
                {lk.subtitle && (
                  <p className="truncate text-[0.7rem] text-muted">{lk.subtitle}</p>
                )}
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>

        {/* 64 Acharya Shri Granths */}
        <div className="mt-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              आचार्य श्री विरचित हिंदी / English ग्रंथ ({acharyaVishuddha.granths.length})
            </h3>
            <p className="mt-1 text-sm text-body">
              Complete literature authored by Acharya Shri 108 Vishuddha Sagar Ji Maharaj.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={acharyaQuery}
              onChange={(e) => setAcharyaQuery(e.target.value)}
              placeholder="Filter Acharya Shri Granths..."
              aria-label="Filter Acharya Shri Granths"
              className="w-full rounded-xl border border-rule bg-cream py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-saffron focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAcharyaGranths.map((g, idx) => (
            <a
              key={`${g.title}-${g.url}-${idx}`}
              href={g.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-rule/60 bg-cream px-4 py-3 transition-colors hover:border-saffron"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[0.64rem] max-sm:text-[0.6875rem] text-saffron">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text group-hover:text-saffron">
                    {g.title}
                  </p>
                  {g.subtitle && (
                    <p className="truncate text-[0.7rem] text-muted">{g.subtitle}</p>
                  )}
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* 10 Complete Sahitya Essays */}
      <section id="sahitya" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          आध्यात्मिक साहित्य · {library.sahityaEssays.length} Original Essays
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Spiritual Essays &amp; Reflections
        </h2>

        <div className="mt-7 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <div className="space-y-2">
            {library.sahityaEssays.map((essay, idx) => (
              <button
                key={essay.id}
                id={essay.id}
                type="button"
                onClick={() => setActiveEssay(idx)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  activeEssay === idx
                    ? "border-saffron bg-cream shadow-xs"
                    : "border-rule/60 bg-paper-warm/50 hover:border-saffron"
                }`}
              >
                <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                  Essay {String(idx + 1).padStart(2, "0")}
                </p>
                <p className="dev-serif mt-0.5 text-sm font-bold text-text">
                  {essay.title}
                </p>
              </button>
            ))}
          </div>

          <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-10">
            <div className="flex items-center justify-between border-b border-rule/50 pb-4">
              <h3 className="dev-serif text-2xl font-bold text-text sm:text-3xl">
                {library.sahityaEssays[activeEssay]?.title}
              </h3>
              <BookOpen className="h-5 w-5 shrink-0 text-saffron" />
            </div>
            <div className="dev-serif mt-6 whitespace-pre-line text-base leading-[1.95] text-text sm:text-lg">
              {library.sahityaEssays[activeEssay]?.text}
            </div>
          </article>
        </div>
      </section>

      {/* 10 Institutional Symposiums */}
      <section id="symposiums" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          National Outreach · {library.symposiums.length} Symposiums
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Colleges, Jails &amp; Professional Forums
        </h2>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {library.symposiums.map((sym, idx) => (
            <article
              key={sym.id}
              id={sym.id}
              className="flex flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-6"
            >
              <div>
                <p className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                  Symposium {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-1.5 text-xl tracking-[-0.02em] text-text">
                  {sym.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {sym.description}
                </p>
              </div>
              {sym.embedUrl && (
                <a
                  href={sym.embedUrl.replace("/embed/", "/watch?v=")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 pointer-coarse:min-h-11 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-saffron hover:underline"
                >
                  Watch Symposium Recording <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Glory of Wonderful Jainism (9 Chapters) */}
      <section id="glory" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Heritage &amp; History · {library.gloryChapters.length} Chapters
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Glory of Wonderful Jainism
        </h2>

        <div className="mt-7 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <div className="space-y-2">
            {library.gloryChapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveGlory(idx)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  activeGlory === idx
                    ? "border-saffron bg-cream shadow-xs"
                    : "border-rule/60 bg-paper-warm/50 hover:border-saffron"
                }`}
              >
                <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                  Chapter {String(idx + 1).padStart(2, "0")}
                </p>
                <p className="mt-0.5 text-sm font-bold text-text">{ch.title}</p>
              </button>
            ))}
          </div>

          <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-10">
            <h3 className="display border-b border-rule/50 pb-4 text-2xl tracking-[-0.02em] text-text">
              {library.gloryChapters[activeGlory]?.title}
            </h3>
            <div className="mt-6 whitespace-pre-line text-base leading-[1.9] text-body">
              {library.gloryChapters[activeGlory]?.text}
            </div>
          </article>
        </div>
      </section>

      {/* Complete Aahar Charya Rules & Etiquette */}
      <section id="aahar-charya" className="border-t border-rule pt-14">
        <article className="rounded-2xl border border-text/15 bg-cream p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
            श्रावक कर्तव्य · Complete Guidelines
          </p>
          <h2 className="dev-serif mt-2 border-b border-rule/50 pb-4 text-2xl font-bold text-text sm:text-3xl">
            {library.aaharCharya.title}
          </h2>
          <div className="dev-serif mt-6 space-y-6 whitespace-pre-line text-base leading-[1.95] text-text sm:text-lg">
            {library.aaharCharya.sections.map((sec, idx) => (
              <p key={idx}>{sec}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
