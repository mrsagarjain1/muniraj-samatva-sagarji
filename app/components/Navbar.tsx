"use client";

import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { homeSections, mainNav, navLinks, site, type NavItem } from "../lib/content";
import { useActiveSection } from "../hooks/useActiveSection";
import { SamatvaMeter } from "./SamatvaMeter";
import { useGlobalSearch } from "./GlobalSearch";
import { useImmersiveContext } from "./immersive/ImmersiveProvider";

const MENU_STYLES = [
  { color: "text-menu-1", outline: false, align: "justify-start", tilt: "-1deg" },
  { color: "text-menu-2", outline: true, align: "justify-end", tilt: "0.7deg" },
  { color: "text-menu-3", outline: false, align: "justify-start", tilt: "-0.6deg" },
  { color: "text-menu-4", outline: true, align: "justify-end", tilt: "0.9deg" },
  { color: "text-menu-1", outline: false, align: "justify-start", tilt: "-0.8deg" },
  { color: "text-menu-2", outline: true, align: "justify-end", tilt: "0.6deg" },
];

const SECTION_IDS = homeSections.map((s) => s.id);

/**
 * Link to a section of the home page. On the home page it is a plain anchor, so the browser
 * scrolls there smoothly (the site sets scroll-behavior: smooth). From any other page it is a
 * Next.js link to /#id, which opens the home page and jumps to the section.
 */
function HashLink({
  onHome,
  id,
  ...rest
}: { onHome: boolean; id: string } & Omit<ComponentPropsWithoutRef<"a">, "href">) {
  return onHome ? <a href={`#${id}`} {...rest} /> : <Link href={`/#${id}`} {...rest} />;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openSearch } = useGlobalSearch();
  const { motionEnabled, setMotionOverride } = useImmersiveContext();
  const onHome = pathname === "/";
  const activeSection = useActiveSection(SECTION_IDS, onHome);

  // A page link is active on its own page. A section link is active while that section
  // is crossing the middle of the screen on the home page.
  const isActive = (item: NavItem) =>
    item.sectionId ? activeSection === item.sectionId : pathname === item.href;

  useEffect(() => {
    // Same width as the `menu` breakpoint in globals.css (84rem).
    const query = window.matchMedia("(min-width: 84rem)");
    const handler = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-text/15 bg-paper/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[calc(110rem+2*var(--page-gutter))] items-center justify-between gap-4 px-[var(--page-gutter)] py-2.5 md:py-3"
      >
        <div className="flex items-center gap-3 md:gap-5">
          <Link
            href="/"
            aria-label={site.name}
            className="display flex min-h-11 items-center gap-2 whitespace-nowrap text-[1.05rem] leading-none tracking-[-0.055em] text-text min-[360px]:text-[1.2rem] md:text-[1.45rem]"
          >
            <Image
              src="/images/wj-logo.webp"
              alt=""
              width={40}
              height={40}
              loading="eager"
              className="h-8 w-8 shrink-0 md:h-9 md:w-9"
            />
            <span>{site.name}</span>
          </Link>
          <SamatvaMeter className="rounded-md bg-ink-2 px-2.5 py-1.5" />
        </div>

        {/* Desktop links: every page and every home section */}
        <div className="hidden items-center gap-4 menu:flex 2xl:gap-6">
          <ul className="flex items-center gap-3.5 2xl:gap-5">
            {mainNav.map((l) => {
              const active = isActive(l);
              const props = {
                "aria-current": active ? (l.sectionId ? ("location" as const) : ("page" as const)) : undefined,
                className: `relative flex min-h-11 items-center whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.08em] transition-colors after:absolute after:bottom-2 after:left-0 after:h-0.5 after:bg-saffron after:transition-all ${
                  active
                    ? "text-saffron after:w-full"
                    : "text-text after:w-0 hover:text-saffron hover:after:w-full"
                }`,
              };
              return (
                <li key={l.href}>
                  {l.sectionId ? (
                    <HashLink onHome={onHome} id={l.sectionId} {...props}>
                      {l.label}
                    </HashLink>
                  ) : (
                    <Link href={l.href} {...props}>
                      {l.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sanctuary (Ctrl+K)"
            title="Search (Ctrl+K)"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-text/20 bg-cream font-mono text-[0.68rem] uppercase tracking-[0.1em] text-body transition-colors hover:border-saffron hover:text-saffron min-[1680px]:h-auto min-[1680px]:w-auto min-[1680px]:gap-2 min-[1680px]:px-3 min-[1680px]:py-1.5"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden min-[1680px]:inline">Search</span>
            <kbd className="hidden rounded border border-rule/60 bg-paper px-1 text-[0.6rem] max-sm:text-[0.6875rem] text-muted min-[1680px]:inline">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1 menu:hidden">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sanctuary"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-text transition-colors hover:text-saffron"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative flex h-12 w-12 items-center justify-center"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span
              className="absolute h-[3px] w-[23px] rounded-[3px] bg-text transition-transform duration-300"
              style={{ transform: menuOpen ? "rotate(45deg)" : "translateY(-7px)" }}
            />
            <span
              className="absolute h-[3px] w-4 rounded-[3px] bg-text transition-opacity duration-200"
              style={{
                opacity: menuOpen ? 0 : 1,
                transform: "translateX(-3.5px)",
              }}
            >
              <span className="absolute left-[19px] top-0 h-[3px] w-1 rounded-sm bg-saffron" />
            </span>
            <span
              className="absolute h-[3px] w-[14px] rounded-[3px] bg-text transition-transform duration-300"
              style={{
                transform: menuOpen
                  ? "rotate(-45deg) scaleX(1.64)"
                  : "translate(4.5px, 7px)",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="absolute left-0 right-0 top-full z-40 h-[100dvh] overflow-y-auto bg-ink-2 menu:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav
              aria-label="Menu"
              className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-[680px] flex-col justify-center gap-1 px-6 pb-28 pt-6"
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="mb-1 flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.18em] text-gold"
              >
                ← Sanctuary Home
              </Link>
              {navLinks.map((l, i) => {
                const style = MENU_STYLES[i % MENU_STYLES.length];
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    style={{ transform: `rotate(${style.tilt})` }}
                    className={`display flex min-h-[3.75rem] items-center gap-3 py-1.5 text-[clamp(2rem,10vw,4.5rem)] leading-[0.95] tracking-[-0.055em] sm:min-h-[4.5rem] sm:py-2 ${style.color} ${style.align} ${
                      style.outline ? "text-outline" : ""
                    }`}
                  >
                    <span>{l.label}</span>
                  </Link>
                );
              })}

              <div className="mt-5 border-t border-paper/15 pt-4">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-gold">
                  On the home page
                </p>
                <ul className="mt-1 grid grid-cols-2 gap-x-4">
                  {homeSections.map((s) => {
                    const active = onHome && activeSection === s.id;
                    return (
                      <li key={s.id}>
                        <HashLink
                          onHome={onHome}
                          id={s.id}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "location" : undefined}
                          className={`flex min-h-11 items-center font-mono text-sm uppercase tracking-[0.12em] transition-colors ${
                            active ? "text-gold" : "text-menu-1 hover:text-gold"
                          }`}
                        >
                          {s.label}
                        </HashLink>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* On phones the floating motion switch is hidden because it covered the text, so it lives here. */}
              <button
                type="button"
                onClick={() => setMotionOverride(motionEnabled ? "off" : "on")}
                aria-pressed={!motionEnabled}
                className="mt-2 flex min-h-11 items-center gap-2.5 self-start font-mono text-sm uppercase tracking-[0.12em] text-menu-1 transition-colors hover:text-gold sm:hidden"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${motionEnabled ? "bg-sage" : "bg-muted"}`}
                  style={motionEnabled ? { boxShadow: "0 0 0 3px rgba(77,119,96,0.28)" } : undefined}
                />
                {motionEnabled ? "Motion on" : "Motion off"}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
