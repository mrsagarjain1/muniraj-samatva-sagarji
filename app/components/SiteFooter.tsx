import Link from "next/link";
import { muni, navLinks, site } from "../lib/content";

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-paper/10 bg-ink px-[var(--page-gutter)] py-14 text-paper">
      <div className="mx-auto max-w-[110rem]">
        <div className="grid gap-10 border-b border-paper/15 pb-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
              {site.hindiName} · {site.tagline}
            </p>
            <h2 className="display mt-2 text-2xl tracking-[-0.03em] text-paper sm:text-3xl">
              {site.saintName}
            </h2>
            <p className="dev-serif mt-4 max-w-2xl text-sm leading-relaxed text-[#cfc9be]">
              {site.disclaimerHindi}
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#9e988e]">
              {site.disclaimerEnglish}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                Sanctuary
              </p>
              <ul className="mt-3 space-y-2 pointer-coarse:space-y-0 text-sm text-[#c8c2b7]">
                <li>
                  <Link href="/" className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href={muni.path}
                    className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  >
                    {muni.shortName}
                  </Link>
                </li>
                {navLinks.slice(0, 3).map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                Archives
              </p>
              <ul className="mt-3 space-y-2 pointer-coarse:space-y-0 text-sm text-[#c8c2b7]">
                {navLinks.slice(3).map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                Official Portals
              </p>
              <ul className="mt-3 space-y-2 pointer-coarse:space-y-0 text-sm text-[#c8c2b7]">
                <li>
                  <a
                    href={site.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  >
                    wonderfuljainism.com
                  </a>
                </li>
                <li>
                  <a
                    href={site.companionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  >
                    wonderfuljainism.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://vishuddhsagar.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  >
                    vishuddhsagar.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://jaindharm.info/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  >
                    jaindharm.info
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#9e988e] sm:flex-row sm:items-center">
          <p>{site.copyright} · Shrut Samvardhak Community</p>
          <p>
            Developed by: {site.developedBy.name}, {site.developedBy.place} (
            <a
              href={site.developedBy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="normal-case transition-colors hover:text-paper"
            >
              {site.developedBy.domain}
            </a>
            )
          </p>
        </div>
      </div>
    </footer>
  );
}
