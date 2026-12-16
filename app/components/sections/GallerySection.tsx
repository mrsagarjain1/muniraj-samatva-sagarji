import { ArrowUpRight, Camera, Sparkles } from "lucide-react";
import { media } from "../../lib/archive-data";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="bg-paper px-[var(--page-gutter)] py-20 text-text sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Darshan, Wallpapers & Golden Moments"
            title="Visual Archives & Events."
            hindi="एचडी छायाचित्र, दैनिक सूक्तियाँ, वॉलपेपर एवं स्वर्णिम पल"
            lead="Official Google Drive HD photography folders, daily spiritual quotes, wallpapers, and recent Golden Moments from Chaturmas and Vihar."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {media.galleries.map((item, idx) => (
            <ScrollReveal key={item.url} delay={(idx % 3) * 0.04}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-rule/70 bg-cream p-6 transition-all hover:border-saffron hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Camera className="h-5 w-5 text-saffron" aria-hidden="true" />
                    <span className="font-mono text-[0.65rem] max-sm:text-[0.6875rem] text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="dev-serif mt-4 text-lg font-bold text-text group-hover:text-saffron">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-text group-hover:text-saffron">
                  <span>Open Folder</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Golden Moments / Latest Events Reels */}
        <ScrollReveal className="mt-14 border-t border-rule pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-saffron" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                Latest Events · Golden Moments ({media.goldenMoments.length} Reels)
              </h3>
            </div>
            <a
              href="https://www.instagram.com/wonderful_jainism/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.12em] text-text hover:text-saffron pointer-coarse:inline-block pointer-coarse:py-3.5 pointer-coarse:-my-3.5"
            >
              Follow @wonderful_jainism ↗
            </a>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {media.goldenMoments.map((m, idx) => (
              <a
                key={m.id}
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-rule/70 bg-cream px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-text transition-colors hover:border-saffron hover:text-saffron"
              >
                <span>Moment {String(idx + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
