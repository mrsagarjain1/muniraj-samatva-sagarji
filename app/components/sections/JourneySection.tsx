import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { media } from "../../lib/archive-data";
import { journey } from "../../lib/content";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";
import { FocusTarget } from "../TopicFocus";

export default function JourneySection() {
  return (
    <section
      id={journey.id}
      className="on-dark ink-grid px-[var(--page-gutter)] py-20 text-paper sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <ScrollReveal>
          <SectionHeading
            eyebrow={journey.eyebrow}
            title={journey.title}
            hindi="श्रमण मुनि श्री 108 समत्व सागर जी महाराज का जीवन परिचय"
            lead={journey.lead}
            tone="dark"
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Chronological Milestones */}
          <ol>
            {journey.milestones.map((entry, i) => (
              <FocusTarget
                as="li"
                key={entry.id}
                tags={entry.tags}
                className="name-row relative grid gap-x-6 border-t border-paper/15 py-9 sm:grid-cols-[4rem_minmax(0,1fr)]"
              >
                <span
                  aria-hidden="true"
                  className="mb-3 font-mono text-[0.7rem] leading-6 text-[#a49e94] sm:mb-0"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <ScrollReveal>
                  <article>
                    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-xs uppercase tracking-[0.12em]">
                        <span className="text-gold">{entry.years}</span>
                        <span aria-hidden="true" className="text-[#9e988e]">
                          {" · "}
                        </span>
                        <span className="text-[#a49e94]">{entry.place}</span>
                      </p>
                      {entry.current && (
                        <span className="inline-flex items-center gap-1.5 border border-paper/35 px-2 py-0.5 font-mono text-[10px] max-sm:text-[0.6875rem] uppercase tracking-[0.16em] text-paper">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-saffron"
                          />
                          {journey.nowLabel}
                        </span>
                      )}
                    </header>

                    <h3 className="display mt-3 text-[clamp(1.6rem,3.6vw,3.4rem)] leading-[1.08] tracking-[-0.04em]">
                      {entry.phase}
                    </h3>

                    {entry.subtitle && (
                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-gold/85">
                        {entry.subtitle}
                      </p>
                    )}

                    <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#beb8ae]">
                      {entry.summary}
                    </p>

                    {entry.highlight && (
                      <p className="mt-4 flex max-w-3xl gap-2 text-sm font-semibold leading-relaxed text-gold sm:text-base">
                        <span aria-hidden="true">▸</span>
                        <span>{entry.highlight}</span>
                      </p>
                    )}
                  </article>
                </ScrollReveal>
              </FocusTarget>
            ))}
          </ol>

          {/* Sticky Vitals + Diksha Media + Muni Sangh Sidebar */}
          <ScrollReveal className="space-y-8 lg:sticky lg:top-24 lg:self-start" delay={0.05}>
            {/* Sacred Vitals */}
            <div className="border-t-2 border-paper pt-5">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-gold">
                Sacred Vitals · संक्षिप्त परिचय
              </h3>
              <dl className="divide-y divide-paper/10 text-sm">
                {journey.vitals.map((row) => (
                  <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-2 py-2.5">
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[#a49e94]">
                      {row.label}
                    </dt>
                    <dd className="text-paper/95">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Diksha & Biography Media Links */}
            <div className="border-t border-paper/20 pt-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-gold">
                Diksha &amp; Profile Archives
              </h3>
              <ul className="space-y-2">
                {media.profileVideos.map((vid) => (
                  <li key={vid.url}>
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-lg border border-paper/15 bg-ink-2/80 px-3 py-2.5 text-xs text-paper/90 transition-colors hover:border-gold hover:text-gold"
                    >
                      <span>{vid.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#a49e94] group-hover:text-gold" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Muni Sangh Spotlight: Muni Shri Suprabhat Sagar Ji Maharaj */}
            <div className="rounded-xl border border-paper/15 bg-ink-2 p-5">
              <p className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.16em] text-gold">
                Muni Sangh · संघ परिचय
              </p>
              <div className="mt-3 flex items-center gap-3.5">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-paper/20">
                  <Image
                    src={media.suprabhatSagar.portrait}
                    alt={media.suprabhatSagar.name}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="dev-serif text-base font-bold text-paper">
                    {media.suprabhatSagar.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#b5afa5]">
                    पूर्व नाम: बा. ब्र. आधीश भैया जी · दीक्षा: 17 अप्रैल 2026 (टीकमगढ़)
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {media.suprabhatSagar.resources.slice(0, 4).map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-paper/20 px-2.5 py-1 pointer-coarse:py-2 font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.08em] text-paper/85 transition-colors hover:border-gold hover:text-gold"
                  >
                    <span>{r.title.slice(0, 20)}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>

              {media.sanghResources.length > 0 && (
                <div className="mt-4 border-t border-paper/10 pt-3">
                  <p className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-[#a49e94]">
                    Muni Sangh Documents ({media.sanghResources.length})
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {media.sanghResources.slice(0, 5).map((sr, idx) => (
                      <a
                        key={sr.url}
                        href={sr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded border border-paper/15 px-2 py-1 pointer-coarse:py-3 font-mono text-[0.62rem] max-sm:text-[0.6875rem] text-paper/80 hover:border-gold hover:text-gold"
                      >
                        Archive {idx + 1} ↗
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
