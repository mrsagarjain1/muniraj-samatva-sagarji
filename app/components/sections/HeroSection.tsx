import Image from "next/image";
import Link from "next/link";
import { hero, metrics, muni, site, vision } from "../../lib/content";
import { Drift } from "../Drift";
import { IstClockBadge } from "../IstClockBadge";
import { SocialIcon, type SocialName } from "../SocialIcon";
import { TabButton } from "../TabButton";

function delay(seconds: number, tilt?: string): React.CSSProperties {
  return {
    "--d": `${seconds}s`,
    ...(tilt ? { "--tilt": tilt } : {}),
  } as React.CSSProperties;
}

const quickIcons: { name: SocialName; label: string; href: string }[] = [
  {
    name: "YouTube",
    label: "Wonderful Jainism YouTube",
    href: site.youtubeUrl,
  },
  {
    name: "Instagram",
    label: "Wonderful Jainism Instagram",
    href: "https://www.instagram.com/wonderful_jainism/",
  },
  {
    name: "WhatsApp",
    label: "WhatsApp Community",
    href: "https://chat.whatsapp.com/BlTDSEoqpXTLgh6G8cXsGI",
  },
  {
    name: "App",
    label: "Download iOS App",
    href: "https://apps.apple.com/au/app/wonderful-jainism/id6795473762",
  },
  {
    name: "Book",
    label: "Mantra & Mastery Book",
    href: "https://books.google.co.in/books?id=sG4OEgAAQBAJ&newbks=0&printsec=frontcover&pg=PA3&dq=mantra+%26+mastery:+from+microchips+to+asceticism&hl=en&source=newbks_fb&redir_esc=y#v=onepage&q=mantra%20%26%20mastery%3A%20from%20microchips%20to%20asceticism&f=false",
  },
];

const stickers = [
  {
    value: metrics.discourses,
    label: "Discourses & Videos",
    className: "lg:left-[var(--page-edge)] lg:top-[17%]",
    tilt: "-6deg",
    d: 0.55,
    rise: 75,
  },
  {
    value: metrics.samadhan,
    label: "Jigyasa Samadhan",
    className: "lg:right-[var(--page-edge)] lg:top-[20%]",
    tilt: "5.5deg",
    d: 0.68,
    rise: 50,
  },
  {
    value: metrics.pagesArchived,
    label: "Verified Archives",
    className: "lg:right-[var(--page-edge)] lg:bottom-[14%]",
    tilt: "-4deg",
    d: 0.8,
    rise: 95,
  },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="paper-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[var(--page-gutter)] pb-20 pt-24 text-text sm:pb-24 sm:pt-28"
    >
      {/* Gentle warm sunlight wash across the paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, rgba(255,250,240,0.65), transparent 52%), linear-gradient(125deg, rgba(200,150,82,0.08), transparent 55%)",
        }}
      />

      {/* Munishri portrait sticker: bottom-left corner from 1280px, centered above the headline below that */}
      <Drift
        rise={110}
        className="hero-portrait z-[1] order-first mx-auto mb-6 w-[min(62vw,16rem)] sm:mb-7 sm:w-[clamp(15rem,32vw,19rem)] xl:absolute xl:bottom-[9%] xl:left-[var(--page-edge)] xl:z-auto xl:order-none xl:mb-0"
      >
        <div className="sticker" style={delay(0.32, "-4.5deg")}>
          <div className="border-[0.5rem] border-b-[1.5rem] border-cream bg-cream xl:border-[0.65rem] xl:border-b-[2rem]">
            <div className="relative aspect-[1221/1288] w-full overflow-hidden">
              <Image
                src={hero.photo.src}
                alt={hero.photo.alt}
                fill
                quality={100}
                sizes="(min-width: 1920px) 480px, (min-width: 1280px) 25vw, (min-width: 640px) 304px, 62vw"
                className="object-cover object-top"
                preload
                fetchPriority="high"
              />
            </div>
          </div>
          <p className="mt-1.5 text-center font-mono text-[0.62rem] max-sm:text-[0.6875rem] uppercase tracking-[0.14em] max-sm:tracking-[0.05em] text-balance text-body xl:text-[0.7rem]">
            Muni Shri 108 Samatva Sagar Ji
          </p>
        </div>
      </Drift>

      {/* Floating editorial stat stickers */}
      {stickers.map((sticker) => (
        <Drift
          key={sticker.label}
          rise={sticker.rise}
          className={`absolute hidden lg:block ${sticker.className}`}
        >
          <div
            aria-hidden="true"
            className="sticker border border-text/10 bg-cream px-5 py-4 text-center"
            style={delay(sticker.d, sticker.tilt)}
          >
            <p className="display text-3xl tracking-[-0.045em] text-text xl:text-4xl">
              {sticker.value}
            </p>
            <p className="mt-1 font-mono text-[0.63rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-body">
              {sticker.label}
            </p>
          </div>
        </Drift>
      ))}

      <div className="relative z-10 mx-auto flex w-full max-w-[110rem] flex-col items-center text-center">
        <p
          className="reveal-up mb-5 max-w-full font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-text sm:text-xs"
          style={delay(0.05)}
        >
          <span
            aria-hidden="true"
            className="mr-2 inline-block h-2 w-2 rounded-full bg-saffron align-middle"
          />
          <span className="align-middle">{hero.badge}</span>
        </p>

        {/* Three lines, so the font is 0.77 times the old two-line size: the widest line ("Samatva Sagar")
            is as wide as "The path of" was, and the portrait sizing in globals.css (.hero-portrait) still fits. */}
        <h1 className="display text-[clamp(2.6rem,6.5vw,7.9rem)] leading-[0.95] tracking-[-0.04em] text-text">
          <span className="mask-line">
            <span className="mask-inner" style={delay(0.1)}>
              {hero.headline.line1}
            </span>{" "}
          </span>
          <span className="mask-line">
            <span className="mask-inner text-saffron" style={delay(0.22)}>
              {hero.headline.line2}
            </span>{" "}
          </span>
          <span className="mask-line">
            <span className="mask-inner text-saffron" style={delay(0.34)}>
              {hero.headline.line3}
            </span>
          </span>
        </h1>

        <p
          className="reveal-up dev-serif mt-4 text-lg text-body sm:mt-5 sm:text-2xl"
          style={delay(0.36)}
        >
          {hero.hindiSubtitle}
        </p>

        <p
          className="reveal-up mx-auto mt-4 max-w-xl text-sm leading-relaxed text-body sm:mt-6 sm:text-lg"
          style={delay(0.48)}
        >
          <span className="font-semibold text-text">{hero.intro}</span>{" "}
          <span>
            {hero.detail.before}
            <Link
              href={muni.path}
              className="underline decoration-saffron/60 underline-offset-4 transition-colors hover:text-saffron"
            >
              {site.saintName}
            </Link>
            {hero.detail.after}
          </span>
        </p>

        <div
          className="reveal-up mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:mt-8"
          style={delay(0.58)}
        >
          <TabButton href={hero.primaryCta.href} label={hero.primaryCta.label} />
          <TabButton href={hero.secondaryCta.href} label={hero.secondaryCta.label} />
          <ul className="flex items-center gap-2.5">
            {quickIcons.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-key !h-11 !w-11"
                >
                  <SocialIcon name={item.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="reveal-up mt-7 flex flex-col items-center gap-2.5 sm:mt-9"
          style={delay(0.68)}
        >
          <IstClockBadge />
        </div>
      </div>

      <a
        href={`#${vision.id}`}
        className="reveal-up absolute bottom-4 left-1/2 z-10 flex min-h-11 -translate-x-1/2 items-center gap-2.5 px-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-text"
        style={delay(1.0)}
      >
        <span>Enter Sanctuary</span>
        <span aria-hidden="true" className="cue-arrow text-lg">
          ↓
        </span>
      </a>
    </section>
  );
}
