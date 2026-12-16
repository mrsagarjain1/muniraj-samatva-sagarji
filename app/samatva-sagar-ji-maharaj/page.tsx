import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { hero, muni, site } from "../lib/content";
import {
  faqPageNode,
  jsonLdGraph,
  pageMetadata,
  personNode,
  siteUpdated,
} from "../lib/seo";

const page = {
  path: muni.path,
  title: muni.pageTitle,
  description: muni.pageDescription,
};

export const metadata: Metadata = pageMetadata(page);

/** The questions on this page go to search engines as FAQ data, word for word. */
const jsonLd = jsonLdGraph(faqPageNode(page, muni.faq), personNode());

const updated = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(siteUpdated));

const facts = [
  { label: "Tradition", value: "Digambar Jain" },
  { label: "Role", value: "Muni (monk)" },
  { label: "Hindi name", value: site.saintHindiName },
  { label: "Portal title", value: muni.portalTitle },
  { label: "Pravachan", value: "In Hindi, every day" },
  { label: "Daily times (IST)", value: hero.dailyTimes.map((t) => t.time).join(" · ") },
];

/** A link in a row under an answer. On a touch screen the row is tall enough to tap. */
const rowLinkCls =
  "inline-flex items-center gap-1 text-text underline decoration-saffron/70 underline-offset-4 transition-colors hover:text-saffron pointer-coarse:min-h-11";

/** A link inside a sentence. It stays inline so the sentence wraps normally. */
const textLinkCls =
  "text-text underline decoration-saffron/70 underline-offset-4 transition-colors hover:text-saffron";

/** Wraps each run of Devanagari in a span that sets Hindi as its language and the site's Devanagari font. */
function MixedText({ text }: { text: string }) {
  const parts = text.split(/([\u0900-\u097F]+(?:[ \u0900-\u097F]*[\u0900-\u097F])?)/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="hi" className="dev-serif">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function SamatvaSagarJiMaharajPage() {
  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow={muni.eyebrow}
        title={muni.title}
        hindi={site.saintHindiName}
        lead={muni.lead}
      />

      <div className="mx-auto grid max-w-[110rem] gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 px-[var(--page-gutter)] py-14 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        {/* Photo and quick facts. First on a phone, in the right column from 1024px. */}
        <aside className="space-y-8 lg:col-start-2 lg:row-start-1 lg:self-start">
          <figure className="mx-auto w-[min(78vw,20rem)] lg:mx-0 lg:w-full lg:max-w-[22rem]">
            <div className="border-[0.6rem] border-b-[1.75rem] border-cream bg-cream shadow-[0_0.75rem_1.5rem_rgba(38,28,19,0.16)]">
              <div className="relative aspect-[1221/1288] w-full overflow-hidden">
                <Image
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 22rem, 78vw"
                  className="object-cover object-top"
                  preload
                  fetchPriority="high"
                />
              </div>
            </div>
            <figcaption className="mt-2 text-center font-mono text-[0.7rem] uppercase tracking-[0.14em] text-body max-sm:text-[0.6875rem]">
              {muni.honorific} {muni.shortName}
            </figcaption>
          </figure>

          <dl className="divide-y divide-rule/60 border-y border-text/80 text-sm">
            {facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 py-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted max-sm:text-[0.6875rem]">
                  {fact.label}
                </dt>
                <dd className="text-text">
                  <MixedText text={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        </aside>

        {/* The questions, answered in full sentences. */}
        <div className="max-w-3xl space-y-10 lg:col-start-1 lg:row-start-1">
          {muni.faq.map((item) => (
            <section key={item.question}>
              <h2 className="display text-[clamp(1.45rem,2.5vw,2.1rem)] leading-[1.12] tracking-[-0.03em] text-text">
                {item.question}
              </h2>
              <p className="mt-3 text-base leading-[1.8] text-body sm:text-[1.0625rem]">
                <MixedText text={item.answer} />
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] max-sm:text-[0.75rem]">
                {item.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={rowLinkCls}
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={link.href} className={rowLinkCls}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <nav aria-label="More from this site" className="border-t-2 border-text pt-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-text">
              Explore the archive
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {muni.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-rule/70 bg-cream/70 p-3.5 transition-colors hover:border-saffron hover:bg-cream pointer-coarse:min-h-11"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-text group-hover:text-saffron">
                        {item.label}
                      </span>
                      <span lang="hi" className="dev-serif block text-xs text-muted">
                        {item.hindi}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="border-t border-rule/70 pt-5 text-sm leading-relaxed text-body">
            Sources: the Wonderful Jainism portal (
            <a
              href={site.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkCls}
            >
              wonderfuljainism.com
            </a>
            ) and the Google Books description of{" "}
            <a
              href={muni.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkCls}
            >
              {muni.bookTitle}
            </a>
            . Last updated {updated}.
          </p>
        </div>
      </div>
    </main>
  );
}
