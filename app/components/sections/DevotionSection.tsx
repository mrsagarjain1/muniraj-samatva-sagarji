"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpenText, Music2 } from "lucide-react";
import { devotion } from "../../lib/datasets/devotion";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";
import { TabButton } from "../TabButton";
import { FocusTarget } from "../TopicFocus";

type DevotionTab = "bhajans" | "stotras" | "aartis" | "pooja";

export default function DevotionSection() {
  const [tab, setTab] = useState<DevotionTab>("stotras");
  const [selectedStotra, setSelectedStotra] = useState(0);
  const [selectedAarti, setSelectedAarti] = useState(0);

  return (
    <section
      id="devotion"
      className="bg-paper px-[var(--page-gutter)] py-20 text-text sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="भक्ति एवं स्तोत्र · Devotional Sanctuary"
              title="Bhajans, Stotras & Aarti."
              hindi="मुनि श्री द्वारा रचित मधुर आध्यात्मिक भजन, संस्कृत स्तोत्र, आरती एवं पूजन"
              lead="Read complete Sanskrit and Hindi lyrics in a calm, distraction-free manuscript layout, or listen directly on YouTube."
            />
            <TabButton href="/devotion" label="Open Sacred Reader" />
          </div>
        </ScrollReveal>

        {/* Minimalistic Reader Tabs */}
        <div
          role="tablist"
          aria-label="Devotional texts"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(
            [
              { id: "stotras", label: `Sanskrit Stotras (${devotion.stotras.length})` },
              { id: "bhajans", label: `Bhajans (${devotion.bhajans.length})` },
              { id: "aartis", label: `Aarti Sangrah (${devotion.aartis.length})` },
              { id: "pooja", label: "Muni Shri Poojan" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                tab === item.id
                  ? "bg-text text-cream"
                  : "border border-rule bg-cream text-body hover:border-saffron hover:text-saffron"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <FocusTarget tags={["Bhakti", "Stotra", "Aarti", "Pooja"]} className="mt-8">
          {/* TAB 1: Sanskrit & Hindi Stotras with Full Lyrics */}
          {tab === "stotras" && (
            <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
              <div className="space-y-2">
                {devotion.stotras.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStotra(idx)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      selectedStotra === idx
                        ? "border-saffron bg-cream shadow-xs"
                        : "border-rule/60 bg-paper-warm/50 hover:border-saffron"
                    }`}
                  >
                    <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                      Stotra {String(idx + 1).padStart(2, "0")}
                    </p>
                    <p className="dev-serif mt-1 text-lg font-bold text-text">
                      {st.title}
                    </p>
                  </button>
                ))}
              </div>

              <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-9">
                <div className="flex items-center justify-between border-b border-rule/50 pb-4">
                  <div>
                    <p className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
                      रचयिता · मुनि श्री 108 समत्व सागर जी महाराज
                    </p>
                    <h3 className="dev-serif mt-1 text-2xl font-bold text-text">
                      {devotion.stotras[selectedStotra]?.title}
                    </h3>
                  </div>
                  <BookOpenText className="h-5 w-5 text-saffron" aria-hidden="true" />
                </div>
                <div className="dev-serif mt-6 max-h-[26rem] overflow-y-auto whitespace-pre-line pr-2 text-base leading-[2] text-text sm:text-lg">
                  {devotion.stotras[selectedStotra]?.text}
                </div>
              </article>
            </div>
          )}

          {/* TAB 2: Bhajan Video/Audio Collection */}
          {tab === "bhajans" && (
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {devotion.bhajans.map((b, idx) => (
                <a
                  key={b.id}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-rule/70 bg-cream p-4 transition-colors hover:border-saffron"
                >
                  <div>
                    <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                      {String(idx + 1).padStart(2, "0")} · Bhajan
                    </span>
                    <p className="dev-serif mt-1 text-base font-bold text-text group-hover:text-saffron">
                      {b.title}
                    </p>
                    {b.credits && (
                      <p className="mt-1 text-xs text-muted">{b.credits}</p>
                    )}
                  </div>
                  <Music2 className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-saffron" />
                </a>
              ))}
            </div>
          )}

          {/* TAB 3: Aarti Sangrah */}
          {tab === "aartis" && (
            <div className="grid gap-6 lg:grid-cols-[21rem_minmax(0,1fr)]">
              <div className="space-y-2">
                {devotion.aartis.map((aa, idx) => (
                  <button
                    key={aa.id}
                    type="button"
                    onClick={() => setSelectedAarti(idx)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      selectedAarti === idx
                        ? "border-saffron bg-cream shadow-xs"
                        : "border-rule/60 bg-paper-warm/50 hover:border-saffron"
                    }`}
                  >
                    <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                      {aa.category}
                    </p>
                    <p className="dev-serif mt-1 text-sm font-bold text-text">
                      {aa.title}
                    </p>
                  </button>
                ))}
              </div>

              <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-9">
                <h3 className="dev-serif border-b border-rule/50 pb-4 text-2xl font-bold text-text">
                  {devotion.aartis[selectedAarti]?.title}
                </h3>
                <div className="dev-serif mt-6 max-h-[26rem] overflow-y-auto whitespace-pre-line pr-2 text-base leading-[2] text-text sm:text-lg">
                  {devotion.aartis[selectedAarti]?.text}
                </div>
              </article>
            </div>
          )}

          {/* TAB 4: Complete Muni Shri Poojan */}
          {tab === "pooja" && (
            <article className="rounded-2xl border border-rule/70 bg-cream p-6 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-saffron">
                रचयिता · {devotion.pooja.author}
              </p>
              <h3 className="dev-serif mt-1.5 text-2xl font-bold text-text sm:text-3xl">
                {devotion.pooja.title}
              </h3>
              <div className="dev-serif mt-6 max-h-[28rem] overflow-y-auto whitespace-pre-line pr-2 text-base leading-[2] text-text sm:text-lg">
                {devotion.pooja.text}
              </div>
            </article>
          )}
        </FocusTarget>

        {/* Music Playlists + Dr. Abhay Kumar Ji Jain Bhajans Strip */}
        <ScrollReveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule/60 pt-6">
          <div className="flex flex-wrap gap-2.5">
            {devotion.musicPlaylists.map((mp) => (
              <a
                key={mp.url}
                href={mp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-cream px-3.5 py-1.5 pointer-coarse:py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-text transition-colors hover:border-saffron hover:text-saffron"
              >
                <span>{mp.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <a
            href="/devotion#abhay-kumar"
            className="font-mono text-xs uppercase tracking-[0.12em] text-saffron hover:underline pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
          >
            + {devotion.abhayKumarBhajans.length} Bhajans by Dr. Abhay Kumar Ji Jain →
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
