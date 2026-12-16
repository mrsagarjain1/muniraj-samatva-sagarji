import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookMarked, FileText } from "lucide-react";
import { directory, library } from "../../lib/archive-data";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";
import { TabButton } from "../TabButton";
import { FocusTarget } from "../TopicFocus";

export default function LibrarySection() {
  const { acharyaVishuddha, pramukhGranths, jainGranthPdfs, sahityaEssays, symposiums } =
    library;

  return (
    <section
      id="library"
      className="paper-grid-soft px-[var(--page-gutter)] py-20 text-text sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <ScrollReveal>
          <div className="border-b border-rule pb-12">
            <SectionHeading
              eyebrow="ग्रंथालय एवं संपूर्ण जैन धर्म · Scriptures & Lineage"
              title="Granths, Sahitya & Sampoorna Jain Dharma."
              hindi="आचार्य श्री विशुद्ध सागर जी महाराज, प्रमुख जैन ग्रंथ, आध्यात्मिक साहित्य एवं संपूर्ण जैन डायरेक्टरी"
              lead="Access downloadable Jain scripture PDFs, Acharya Shri's 64+ Hindi/English literary works, 10 original essays, 10 institutional symposiums, Aahar Charya guidelines, and a 350+ entry Jain community directory."
              align="center"
            />
          </div>
        </ScrollReveal>

        {/* Acharya Shri 108 Vishuddha Sagar Ji Maharaj Tribute Card */}
        <ScrollReveal className="mt-14">
          <FocusTarget
            as="article"
            tags={["Acharya", "Sangh", "Scripture"]}
            className="grid items-center gap-8 rounded-2xl border border-text/15 bg-cream p-6 sm:p-9 lg:grid-cols-[260px_minmax(0,1fr)]"
          >
            <div className="crop-frame mx-auto w-52 lg:w-full">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-paper-warm">
                <Image
                  src="/images/acharya-vishuddha.png"
                  alt={acharyaVishuddha.name}
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                Diksha Guru · आचार्य श्री परिचय
              </p>
              <h3 className="dev-serif mt-2 text-2xl font-bold leading-snug text-text sm:text-3xl">
                {acharyaVishuddha.name}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {acharyaVishuddha.facts.slice(0, 6).map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-rule/70 bg-paper px-2.5 py-1 text-xs text-body"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <TabButton
                  href="/library#acharya-vishuddha"
                  label={`${acharyaVishuddha.granths.length} Acharya Granths`}
                />
                <TabButton
                  href={acharyaVishuddha.officialSite}
                  label="vishuddhsagar.com"
                  external
                />
              </div>
            </div>
          </FocusTarget>
        </ScrollReveal>

        {/* 9 Pramukh Jain Granths + Downloadable PDFs */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <ScrollReveal>
            <div className="border-t-2 border-text pt-5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                  9 प्रमुख जैन ग्रन्थ · Foundational Canons
                </h3>
                <Link
                  href="/library#pramukh-granths"
                  className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-text hover:text-saffron pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
                >
                  Read All →
                </Link>
              </div>
              <ul className="mt-4 divide-y divide-rule/50">
                {pramukhGranths.map((g) => (
                  <li key={g.id} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="dev-serif text-base font-bold text-text">
                        {g.title}
                      </p>
                      <span className="shrink-0 font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-saffron">
                        {g.anuyog}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-body">
                      {g.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="border-t-2 border-text pt-5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                  जैन ग्रंथ PDF संग्रह · {jainGranthPdfs.length} Documents
                </h3>
                <Link
                  href="/library#granth-pdfs"
                  className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-text hover:text-saffron pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
                >
                  Open All {jainGranthPdfs.length} →
                </Link>
              </div>

              <ul className="mt-4 space-y-2">
                {jainGranthPdfs.slice(0, 10).map((pdf) => (
                  <li key={pdf.url}>
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg border border-rule/50 bg-cream px-3.5 py-2.5 transition-colors hover:border-saffron"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <FileText className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-text group-hover:text-saffron">
                            {pdf.title}
                          </p>
                          {pdf.subtitle && (
                            <p className="truncate text-[0.7rem] text-muted">
                              {pdf.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-saffron" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Sahitya Essays + Symposiums + Aahar Charya Callout */}
        <ScrollReveal className="mt-14 grid gap-5 md:grid-cols-3">
          <Link
            href="/library#sahitya"
            className="group rounded-2xl border border-rule/70 bg-cream p-6 transition-colors hover:border-saffron"
          >
            <BookMarked className="h-5 w-5 text-saffron" aria-hidden="true" />
            <p className="mt-3 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
              {sahityaEssays.length} Complete Essays
            </p>
            <h3 className="display mt-1 text-xl tracking-[-0.03em] text-text group-hover:text-saffron">
              आध्यात्मिक साहित्य (Sahitya)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Original essays on personality development, self-restraint, inner dialogue, and Dharma-niti.
            </p>
          </Link>

          <Link
            href="/library#symposiums"
            className="group rounded-2xl border border-rule/70 bg-cream p-6 transition-colors hover:border-saffron"
          >
            <BookMarked className="h-5 w-5 text-saffron" aria-hidden="true" />
            <p className="mt-3 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
              {symposiums.length} National Symposiums
            </p>
            <h3 className="display mt-1 text-xl tracking-[-0.03em] text-text group-hover:text-saffron">
              Universities, Jails &amp; Professional Meets
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Ajmer &amp; Tikamgarh Central Jails, CA &amp; Doctors Meets, Sanganer Sansthan, and colleges.
            </p>
          </Link>

          <Link
            href="/library#aahar-charya"
            className="group rounded-2xl border border-rule/70 bg-cream p-6 transition-colors hover:border-saffron"
          >
            <BookMarked className="h-5 w-5 text-saffron" aria-hidden="true" />
            <p className="mt-3 font-mono text-[0.65rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] text-saffron">
              Essential Shravak Guide
            </p>
            <h3 className="display mt-1 text-xl tracking-[-0.03em] text-text group-hover:text-saffron">
              मुनिराज की आहार चर्या एवं मर्यादाएँ
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Complete rules, purity observances, and etiquette for offering Aahar to Digambar Munis.
            </p>
          </Link>
        </ScrollReveal>

        {/* Sampoorna Jain Dharma Directory Preview */}
        <ScrollReveal className="mt-16 border-t border-rule pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                संपूर्ण जैन धर्म · {directory.categories.length} Curated Directories
              </p>
              <h3 className="display mt-1.5 text-2xl tracking-[-0.03em] text-text sm:text-3xl">
                Every Digambar Jain Resource in One Place
              </h3>
            </div>
            <TabButton href="/directory" label="Explore Full Directory" />
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {directory.categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/directory#${cat.id}`}
                className="group flex flex-col justify-between rounded-xl border border-rule/60 bg-cream p-4 transition-colors hover:border-saffron"
              >
                <div>
                  <span className="font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                    {cat.items.length} Entries
                  </span>
                  <h4 className="dev-serif mt-1 text-base font-bold text-text group-hover:text-saffron">
                    {cat.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted">{cat.englishTitle}</p>
                </div>
                <span className="mt-3 font-mono text-[0.64rem] max-sm:text-[0.6875rem] uppercase tracking-[0.1em] text-body group-hover:text-saffron">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
