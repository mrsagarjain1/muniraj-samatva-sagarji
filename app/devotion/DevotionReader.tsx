"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Music2, Plus } from "lucide-react";
import { devotion } from "../lib/datasets/devotion";

export function DevotionReader() {
  const [fontScale, setFontScale] = useState(1);

  return (
    <div className="mx-auto max-w-[110rem] space-y-20 px-[var(--page-gutter)] py-16">
      {/* Reader Controls & Quick Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule/70 pb-6">
        <nav aria-label="Devotion sections" className="flex flex-wrap gap-2">
          {[
            { href: "#stotras", label: `Sanskrit Stotras (${devotion.stotras.length})` },
            { href: "#bhajans", label: `Munishri Bhajans (${devotion.bhajans.length})` },
            { href: "#aarti", label: `Aarti Sangrah (${devotion.aartis.length})` },
            { href: "#pooja", label: "Muni Shri Poojan" },
            { href: "#abhay-kumar", label: `Dr. Abhay Kumar Ji (${devotion.abhayKumarBhajans.length})` },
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

        <div className="flex items-center gap-2 rounded-lg border border-rule/70 bg-cream px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-body">
          <span>Text Size</span>
          <button
            type="button"
            aria-label="Decrease reading text size"
            onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
            className="flex h-6 w-6 items-center justify-center rounded border border-rule hover:border-saffron hover:text-saffron pointer-coarse:h-10 pointer-coarse:w-10"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="min-w-[2.5rem] text-center text-text">
            {Math.round(fontScale * 100)}%
          </span>
          <button
            type="button"
            aria-label="Increase reading text size"
            onClick={() => setFontScale((s) => Math.min(1.45, Number((s + 0.1).toFixed(2))))}
            className="flex h-6 w-6 items-center justify-center rounded border border-rule hover:border-saffron hover:text-saffron pointer-coarse:h-10 pointer-coarse:w-10"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Sanskrit & Hindi Stotras (Full Text) */}
      <section id="stotras" className="space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
            रचयिता · मुनि श्री 108 समत्व सागर जी महाराज
          </p>
          <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
            Complete Stotra Lyrics
          </h2>
        </div>

        <div className="space-y-6">
          {devotion.stotras.map((st, idx) => (
            <article
              key={st.id}
              id={st.id}
              className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-saffron">
                Stotra {String(idx + 1).padStart(2, "0")}
              </p>
              <h3 className="dev-serif mt-1.5 border-b border-rule/50 pb-4 text-2xl font-bold text-text sm:text-3xl">
                {st.title}
              </h3>
              <div
                className="dev-serif mt-6 whitespace-pre-line text-text"
                style={{ fontSize: `${1.05 * fontScale}rem`, lineHeight: 2.05 }}
              >
                {st.text}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Munishri Bhajan Recordings */}
      <section id="bhajans" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          Audio &amp; Video Recordings · {devotion.bhajans.length} Bhajans
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Spiritual Bhajans Composed by Munishri
        </h2>

        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {devotion.bhajans.map((b, idx) => (
            <a
              key={b.id}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-3 rounded-xl border border-rule/70 bg-cream p-5 transition-colors hover:border-saffron"
            >
              <div>
                <p className="font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                  {String(idx + 1).padStart(2, "0")} · YouTube
                </p>
                <h3 className="dev-serif mt-1 text-lg font-bold text-text group-hover:text-saffron">
                  {b.title}
                </h3>
                {b.credits && (
                  <p className="mt-1 text-xs text-muted">{b.credits}</p>
                )}
              </div>
              <Music2 className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>
      </section>

      {/* All 6 Aartis */}
      <section id="aarti" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          आरती संग्रह · Complete Text ({devotion.aartis.length} Aartis)
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Acharya Shri &amp; Munishri Aarti Sangrah
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {devotion.aartis.map((aa) => (
            <article
              key={aa.id}
              id={aa.id}
              className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-8"
            >
              <p className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                {aa.category}
              </p>
              <h3 className="dev-serif mt-1.5 border-b border-rule/50 pb-3 text-xl font-bold text-text">
                {aa.title}
              </h3>
              <div
                className="dev-serif mt-5 whitespace-pre-line text-text"
                style={{ fontSize: `${1.0 * fontScale}rem`, lineHeight: 1.95 }}
              >
                {aa.text}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Complete Muni Shri Poojan */}
      <section id="pooja" className="border-t border-rule pt-14">
        <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-saffron">
            रचयिता · {devotion.pooja.author}
          </p>
          <h2 className="dev-serif mt-2 border-b border-rule/50 pb-4 text-3xl font-bold text-text">
            {devotion.pooja.title}
          </h2>
          <div
            className="dev-serif mt-6 whitespace-pre-line text-text"
            style={{ fontSize: `${1.05 * fontScale}rem`, lineHeight: 2.05 }}
          >
            {devotion.pooja.text}
          </div>
        </article>
      </section>

      {/* Dr. Abhay Kumar Ji Jain Bhajans + Music Playlists */}
      <section id="abhay-kumar" className="border-t border-rule pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
          डॉ. अभय कुमार जी जैन रचित जैन भजन (मुनि श्री के गृहस्थ अवस्था के पिताश्री)
        </p>
        <h2 className="display mt-2 text-3xl tracking-[-0.03em] text-text sm:text-4xl">
          Devotional Compositions ({devotion.abhayKumarBhajans.length})
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {devotion.abhayKumarBhajans.map((item, idx) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-rule/70 bg-cream px-4 py-3.5 transition-colors hover:border-saffron"
            >
              <span className="flex min-w-0 items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[0.65rem] max-sm:text-[0.6875rem] text-saffron">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-sm font-medium text-text group-hover:text-saffron">
                  {item.title}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {devotion.musicPlaylists.map((mp) => (
            <a
              key={mp.url}
              href={mp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rule bg-cream px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-text transition-colors hover:border-saffron hover:text-saffron"
            >
              <span>{mp.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
