import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { discourses, media } from "../../lib/archive-data";
import { metrics, vision } from "../../lib/content";
import { canFollowTopic } from "../../lib/focus";
import { AnimatedCounter } from "../AnimatedCounter";
import { ScrollReveal } from "../ScrollReveal";
import { TabButton } from "../TabButton";
import { TopicChip } from "../TopicFocus";

const chipCls =
  "border border-text/65 px-2.5 py-1 pointer-coarse:py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.07em] text-text";

export default function VisionSection() {
  const titleWords = vision.title.split(" ");

  return (
    <section
      id={vision.id}
      className="bg-paper px-[var(--page-gutter)] py-20 text-text sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-x-[clamp(2rem,7vw,7rem)] gap-y-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Left: Giant display heading + philosophy narrative */}
          <div>
            <ScrollReveal>
              <h2 className="display text-[clamp(3.6rem,7.2vw,7.4rem)] leading-[0.94] tracking-[-0.045em] text-text">
                {titleWords.map((word, index) => (
                  <span key={`${word}-${index}`} className="block">
                    {word}
                  </span>
                ))}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="mt-[clamp(2rem,4.5vh,3.8rem)] max-w-[42rem] space-y-5 text-[clamp(0.95rem,1.1vw,1.06rem)] leading-[1.8] text-body">
                {vision.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Verified Sanctuary Metrics */}
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {[
                  { value: metrics.discourses, label: "Discourses" },
                  { value: metrics.samadhan, label: "Samadhan Q&A" },
                  { value: metrics.granthDocs, label: "Granths & Docs" },
                  { value: metrics.directoryLinks, label: "Jain Links" },
                ].map((stat) => (
                  <div key={stat.label} className="border-t border-text pt-3">
                    <dd className="display text-3xl tracking-[-0.04em] text-text">
                      <AnimatedCounter value={stat.value} />
                    </dd>
                    <dt className="mt-1 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          </div>

          {/* Right: Topic Filter Pillars + Apps & Quick Portals */}
          <ScrollReveal delay={0.08} className="space-y-10 lg:pt-4">
            <div className="border-t-2 border-text pt-5">
              <h3 className="mb-1.5 font-mono text-xs font-normal uppercase tracking-[0.16em] text-saffron">
                {vision.pillarsLabel}
              </h3>
              <p className="mb-6 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-muted">
                {vision.pillarsHint}
              </p>

              <div className="space-y-5">
                {vision.pillarGroups.map((group) => (
                  <div
                    key={group.name}
                    className="grid gap-3 border-b border-rule/70 pb-5 last:border-b-0 sm:grid-cols-[9rem_1fr]"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                      {group.name}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          {canFollowTopic(item) ? (
                            <TopicChip topic={item} className={chipCls} />
                          ) : (
                            <span className={chipCls}>{item}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Explore WJ: Apps, Help & Key Portals */}
            <div className="border-t-2 border-text pt-5">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-text">
                Explore WJ · Apps & Portals
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {media.appsAndHelp.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-start justify-between gap-3 rounded-xl border border-rule/70 bg-cream/70 p-3.5 transition-colors hover:border-saffron hover:bg-cream"
                  >
                    <div>
                      <p className="text-sm font-semibold text-text group-hover:text-saffron">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron" />
                  </a>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {vision.coreLinks.map((lnk) => (
                  <a
                    key={lnk.label}
                    href={lnk.href}
                    target={lnk.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      lnk.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-text/20 bg-paper-warm px-3 py-1.5 pointer-coarse:py-2.5 font-mono text-[0.66rem] max-sm:text-[0.6875rem] uppercase tracking-[0.08em] text-text transition-colors hover:border-saffron hover:text-saffron"
                  >
                    <span>{lnk.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Must Watch Documentary + Book Spotlight */}
        <ScrollReveal className="mt-16 border-t border-rule/70 pt-12">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Official Documentary */}
            <article className="group flex flex-col justify-between rounded-2xl border border-rule/60 bg-cream/80 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-saffron">
                  Must Watch · Documentary
                </p>
                <h3 className="display mt-2 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                  {discourses.documentary.title}
                </h3>
                <p className="mt-1.5 text-sm text-body">
                  Discover the life, intellect, and serene monastic radiance of{" "}
                  {discourses.documentary.subtitle}.
                </p>

                <div className="crop-frame mt-5">
                  <a
                    href={discourses.documentary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/9] w-full overflow-hidden rounded-lg bg-ink"
                  >
                    <Image
                      src={discourses.documentary.image}
                      alt={discourses.documentary.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors group-hover:bg-ink/15">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 text-saffron shadow-lg transition-transform group-hover:scale-105">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <TabButton
                  href={discourses.documentary.url}
                  label="Watch Documentary"
                  external
                />
              </div>
            </article>

            {/* Book: Mantra & Mastery */}
            <article className="group flex flex-col justify-between rounded-2xl border border-rule/60 bg-cream/80 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-saffron">
                  Featured Book · Biography
                </p>
                <h3 className="display mt-2 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                  Mantra &amp; Mastery: From Microchips to Asceticism
                </h3>
                <p className="mt-1.5 text-sm text-body">
                  The remarkable story of leaving Qualcomm &amp; BITS-Pilani
                  engineering excellence for Digambar Jain monasticism.
                </p>

                <div className="crop-frame mt-5">
                  <a
                    href="https://books.google.co.in/books?id=sG4OEgAAQBAJ&newbks=0&printsec=frontcover&pg=PA3&dq=mantra+%26+mastery:+from+microchips+to+asceticism&hl=en&source=newbks_fb&redir_esc=y#v=onepage&q=mantra%20%26%20mastery%3A%20from%20microchips%20to%20asceticism&f=false"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/9] w-full overflow-hidden rounded-lg bg-paper-warm"
                  >
                    <Image
                      src="/images/book-banner.png"
                      alt="Mantra and Mastery: From Microchips to Asceticism book banner"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <TabButton
                  href="https://books.google.co.in/books?id=sG4OEgAAQBAJ&newbks=0&printsec=frontcover&pg=PA3&dq=mantra+%26+mastery:+from+microchips+to+asceticism&hl=en&source=newbks_fb&redir_esc=y#v=onepage&q=mantra%20%26%20mastery%3A%20from%20microchips%20to%20asceticism&f=false"
                  label="Read on Google Books"
                  external
                />
              </div>
            </article>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
