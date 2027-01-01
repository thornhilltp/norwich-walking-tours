"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/tracking";
import { OFF_SEASON_CTA, useOffSeason } from "@/components/useOffSeason";

// 'About Tom' link swapped for 'What is a free tour?' per Tom 2026-05-19.
// Reasoning: the free-tour model is the consideration-stage question first-
// time visitors actually have ('how does this work / what's the catch'),
// and that page directly addresses it. About Tom still exists at /about
// and is reached via the AboutSectionV2 'or contact me direct' link plus
// internal copy mentions. Not gone, just demoted from top nav.
// Nav order (Tom 2026-05-19, final):
//   The Tour > About > What is a free tour? > Private Tours > Contact
// 'About' was briefly removed earlier today then added back per Tom.
// "Our Tours" dropdown (Tom 2026-09-28). The free tour has its own page
// since the brand homepage went live. Add a tour here only once its page
// is real and indexable.
// Seasonal walks (Tom 2027-01-01): a themed walk sits in this menu only in
// its season. The rest of the year its page stays live for Google, linked
// from the footer. Put its line back when its dates are in the booking app:
//   { label: "Dark History Tour", href: "/tours/dark-history-of-norwich" }          Oct, Nov
//   { label: "A Very Norwich Christmas", href: "/tours/a-very-norwich-christmas" }  Dec
// Private Tours moved in here so the menu never holds a single tour.
const tourLinks = [
  { label: "Free Walking Tour", href: "/tours/free-walking-tour" },
  { label: "Private Tours", href: "/private-tours" },
];

const navLinks = [
  { label: "Our Guides", href: "/our-guides" },
  { label: "What Is a Free Tour?", href: "/what-is-a-free-tour" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);
  const pathname = usePathname();
  // Homepage (Tom 2026-10-21): "Book a tour" glides to Pick your walk, so
  // people choose the right tour first. Everywhere else it goes to /book.
  const onHome = pathname === "/";
  // Christmas tour (Tom 2026-11-19): a paid walk with its own booking
  // widget on the page, so the nav button books that, not the free tour.
  const onXmas = pathname === "/tours/a-very-norwich-christmas";
  const bookHref = onHome ? "/#pick-your-walk" : onXmas ? "#book" : "/book";
  // Out of season it asks for an email instead. Dark History's button books
  // the free tour (/book), so it stays as it is.
  const xmasOff = useOffSeason(pathname) && onXmas;
  const bookLabel = xmasOff ? OFF_SEASON_CTA : onXmas ? "Book your ticket" : "Book a tour";
  const bookEvent = xmasOff ? "notify_cta_click" : "book_cta_click";
  const toWalks = (e: { preventDefault: () => void }) => {
    const el = onHome ? document.getElementById("pick-your-walk") : null;
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  // Nav is transparent at top of pages with dark image heroes (the
  // homepage film and the free tour photo hero). Otherwise opaque so nav
  // text is legible against cream content bg.
  const hasDarkHero = pathname === "/" || pathname === "/tours/free-walking-tour" || pathname === "/tours/feminists-friars-and-fires" || onXmas;
  const isOpaque = scrolled || mobileOpen || !hasDarkHero;
  // Dark History pages: black bar with white links when scrolled (Tom
  // 2026-10-11). lightUI = the cream bar styling everywhere else.
  const night = (pathname ?? "").startsWith("/tours/dark-history");
  const lightUI = isOpaque && !night;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setToursOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isOpaque
          ? night
            ? "bg-[#121211]/95 backdrop-blur-sm shadow-sm border-b border-white/10"
            : "bg-brand-bg/95 backdrop-blur-sm shadow-sm border-b border-brand-accent/10"
          : "bg-black/20 backdrop-blur-sm"
      }`}
    >
      <div className="brand-container">
        <nav
          className="flex items-center justify-between h-24"
          aria-label="Main navigation"
        >
          {/* Logo — sized larger on desktop for brand presence.
              Mobile stays moderate so the wordmark doesn't crowd the
              hamburger at 375px viewports. */}
          <a href="/" aria-label="Norwich Free Walking Tours, home">
            <Image
              src={lightUI ? "/Logo_1.svg" : "/Logo_2.svg"}
              alt="Norwich Free Walking Tours"
              width={500}
              height={500}
              unoptimized
              className={`w-auto object-contain transition-all duration-300 ${
                isOpaque ? "h-[60px] md:h-[72px]" : "h-[68px] md:h-[84px]"
              }`}
              priority
            />
          </a>

          {/* Desktop links — wavy walking-path underline on hover, matching
              the ScrollTrail dashed-thread aesthetic (Tom 2026-05-19).
              Active link (matches current pathname) gets the underline
              permanently revealed + brand-accent / white text. SVG uses
              currentColor so dashes inherit the link's colour. */}
          <div className="hidden md:flex items-center gap-6">
            <div
              className="relative"
              onMouseEnter={() => setToursOpen(true)}
              onMouseLeave={() => setToursOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setToursOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={toursOpen}
                aria-haspopup="true"
                onClick={() => setToursOpen((v) => !v)}
                className={`inline-flex items-center gap-1 text-sm font-medium pb-2 transition-colors duration-150 ${
                  lightUI
                    ? "text-brand-text/70 hover:text-brand-accent"
                    : "text-white hover:text-[#5AE19E]"
                }`}
              >
                Our Tours
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${toursOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {/* pt-2 bridges the gap so the menu doesn't close on the way down */}
              <div className={`absolute left-0 top-full pt-2 ${toursOpen ? "block" : "hidden"}`}>
                <ul className="min-w-[200px] bg-white rounded-xl shadow-lg border border-brand-accent/15 py-2 m-0 list-none">
                  {tourLinks.map((t) => (
                    <li key={t.href}>
                      <a
                        href={t.href}
                        className="block px-4 py-2.5 text-sm font-medium text-brand-text/80 hover:text-brand-accent hover:bg-brand-accent/5"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const textClass = lightUI
                ? isActive
                  ? "text-brand-accent"
                  : "text-brand-text/70 hover:text-brand-accent"
                : isActive
                  ? "text-white"
                  : night
                    ? "text-white hover:text-[#5AE19E]"
                    : "text-white/80 hover:text-white";
              const clipClass = isActive
                ? "[clip-path:inset(0_0_0_0)]"
                : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]";
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative text-sm font-medium pb-2 transition-colors duration-150 ${textClass}`}
                >
                  {link.label}
                  <svg
                    viewBox="0 0 60 6"
                    preserveAspectRatio="none"
                    className={`absolute bottom-0 left-0 w-full h-[6px] pointer-events-none transition-[clip-path] duration-500 ease-out ${clipClass}`}
                    aria-hidden="true"
                  >
                    <path
                      d="M 1 3 Q 10 0 20 3 T 40 3 T 59 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="1 4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </a>
              );
            })}
            <a
              href={bookHref}
              onClick={(e) => {
                trackEvent(bookEvent, { location: "nav_desktop" });
                toWalks(e);
              }}
              className="btn-cta inline-flex items-center h-10 px-5 text-base bg-brand-accent hover:bg-brand-accent/90 text-white rounded-xl transition-colors duration-150 focus-brand"
            >
              {bookLabel}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden flex items-center justify-center w-11 h-11 rounded-lg transition-colors duration-150 focus-brand ${
              lightUI
                ? "text-brand-text hover:bg-brand-accent/10"
                : "text-white hover:bg-white/15"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden bg-brand-bg border-t border-brand-accent/10 transition-all duration-200 ${
          mobileOpen ? "max-h-[34rem] opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="brand-container py-4 flex flex-col gap-1">
          <p className="px-3 pt-1 pb-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-text/50">
            Our Tours
          </p>
          {tourLinks.map((t) => (
            <a
              key={t.href}
              href={t.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium px-3 pl-6 py-2.5 rounded-lg text-brand-text/80 hover:text-brand-accent hover:bg-brand-accent/5"
            >
              {t.label}
            </a>
          ))}
          <div className="my-1 border-t border-brand-accent/10" />
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`text-base font-medium transition-colors duration-150 px-3 py-2.5 rounded-lg ${
                  isActive
                    ? "text-brand-accent bg-brand-accent/5 font-semibold"
                    : "text-brand-text/80 hover:text-brand-accent hover:bg-brand-accent/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="mt-2 pt-2 border-t border-brand-accent/10">
            <a
              href={bookHref}
              onClick={(e) => {
                trackEvent(bookEvent, { location: "nav_mobile" });
                setMobileOpen(false);
                toWalks(e);
              }}
              className="btn-cta flex items-center justify-center w-full h-11 bg-brand-accent text-white rounded-xl hover:bg-brand-accent/90 transition-colors duration-150 text-base"
            >
              {bookLabel}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
