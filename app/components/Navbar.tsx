'use client';

import React,{ useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "story", section: "story" },
  { href: "https://devlabs.club/register", label: "join us", section: "join-us", id: "join-us-link" },
  { href: "https://devlabs.club/events", label: "events", section: "events" },
  { href: "https://devlabs.club/sponsor", label: "sponsor", section: "sponsor" },
  { href: "https://devlabs.club/find-talent", label: "find talent", section: "find-talent" },
];

const SOCIALS = [
  {
    href: "mailto:people@devlabs.club",
    icon: "/socials/gmail.svg",
    alt: "email",
  },
  {
    href: "https://www.instagram.com/devlabs.asu/",
    icon: "/socials/instagram.svg",
    alt: "insta",
  },
  {
    href: "https://discord.gg/4XPKg2nWcj",
    icon: "/socials/discord.svg",
    alt: "discord",
  },
];

const ROTATIONS: Record<string, string> = {
  story: "-3deg",
  "join-us": "2deg",
  events: "1deg",
  sponsor: "-1deg",
  "find-talent": "3deg",
};

export default function Navbar() {
  // ----- State -----
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);
  const [highlight, setHighlight] = useState<{
    width: number;
    left: number;
    rotate: string;
    visible: boolean;
  }>({ width: 0, left: 0, rotate: "-2deg", visible: false });

  const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const highlightRef = useRef<HTMLDivElement>(null);

  // ----- Detect Auth Status -----
  useEffect(() => {
    let ignore = false;
    async function getAuth() {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
        });
        if (!ignore && res.ok) {
          const data = await res.json();
          setIsAuthed(!!data.user);
        } else if (!ignore) {
          setIsAuthed(false);
        }
      } catch (e) {
        if (!ignore) setIsAuthed(false);
      }
    }
    getAuth();
    return () => { ignore = true; };
  }, []);

  // ----- Update Highlight -----
  useEffect(() => {
    const updateActiveLink = () => {
      const path = window.location.pathname;
      let activeIndex = navLinkRefs.current.findIndex(
        (ref, i) => {
          let href = NAV_LINKS[i].href;
          return (href === path || (path === "/" && href === "/"));
        }
      );
      if (
        activeIndex !== -1 &&
        navLinkRefs.current[activeIndex] &&
        highlightRef.current &&
        navLinkRefs.current[activeIndex]?.parentElement
      ) {
        const el = navLinkRefs.current[activeIndex]!;
        const container = el.parentElement!;
        const elRect = el.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const offsetY = elRect.top - containerRect.top;
        setHighlight({
          width: elRect.height,
          left: offsetY,
          rotate: "0deg",
          visible: true,
        });
      } else {
        setHighlight((h) => ({ ...h, visible: false }));
      }
    };

    updateActiveLink();
    window.addEventListener("resize", updateActiveLink);
    return () => window.removeEventListener("resize", updateActiveLink);
  }, [isAuthed]);

  // ----- Mobile menu close on nav -----
  function closeMobileMenu() {
    setMobileOpen(false);
  }

  // ----- Classes helpers / Tailwind -> className -----
  // (Added only minimum helper for navigation highlight animation)
  // --- Render ---
  return (
    <>
      <nav
        className="fixed top-0 left-0 z-50 w-full h-16 md:h-screen md:w-24"
        style={{ WebkitBackdropFilter: "blur(16px)" }}
      >
        <div className="relative flex flex-row md:flex-col items-center justify-center md:justify-between h-full px-4 py-2 md:py-8 border-b md:border-r border-white/20 bg-white/10 backdrop-blur-lg backdrop-filter shadow-lg shadow-black/10">
          {/* Logo section */}
          <div className="hidden md:flex flex-col items-center gap-6 relative z-10">
            <a href="/">
              <img src="/logo.svg" alt="devlabs-logo" className="h-12 w-12" />
            </a>
            <img src="/asu.png" alt="asu-logo" className=" w-auto" />
          </div>
          {/* Mobile centered logo */}
          <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <a href="/" className="pointer-events-auto">
              <img src="/logo.svg" alt="devlabs-logo" className="h-8 w-8" />
            </a>
          </div>
          {/* Desktop Navigation - Vertically Centered */}
          <div className="hidden md:flex flex-col items-center gap-6 relative">
            {/* Orange highlight */}
            <div
              id="active-highlight"
              ref={highlightRef}
              className="absolute bg-gradient-to-b from-orange-500/80 to-orange-400/80 w-16 transition-all duration-300 ease-out pointer-events-none left-1/2 transform -translate-x-1/2 rounded-full opacity-50 -rotate-10"
              style={{
                opacity: highlight.visible ? 1 : 0,
                height: highlight.width || 0,
                top: highlight.left || 0,
                transition: "all 300ms cubic-bezier(0.4,0,0.2,1)",
            
                backdropFilter: "blur(2px)",
                zIndex: 1,
              }}
            />
            {NAV_LINKS.map((link, i) => {
              
              let href =
                link.label === "join us"
                  ? isAuthed === null
                    ? link.href
                    : isAuthed
                      ? "/dashboard"
                      : "/register"
                  : link.href;
              return (
                <a
                  key={link.section}
                  ref={(el) => { navLinkRefs.current[i] = el; }}
                  href={href}
                  className={
                    [
                      "nav-link relative z-10 text-white/80 hover:text-white transition-colors duration-200 ease-in-out text-xs font-medium px-3 py-2 text-center",
                      (typeof window !== "undefined" &&
                        (window.location.pathname === link.href ||
                          (window.location.pathname === "/" && link.href === "/")))
                        ? "active"
                        : "",
                    ].join(" ")
                  }
                  data-section={link.section}
                  id={link.id}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          {/* Desktop Social Links */}
          <div className="hidden md:flex flex-col items-center gap-6 relative z-10">
            {SOCIALS.map((s) => (
              <a
                href={s.href}
                className="transition-transform duration-200 ease-in-out hover:scale-110"
                key={s.icon}
                target="_blank"
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <img
                  className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity duration-200 ease-in-out"
                  src={s.icon}
                  alt={s.alt}
                />
              </a>
            ))}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden ml-auto z-10">
            <button
              id="mobile-menu-btn"
              className="flex items-center justify-center w-8 h-8 text-white hover:text-orange-400 transition-colors duration-200"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={
          [
            "md:hidden fixed top-16 left-0 right-0 border-b border-white/20 bg-white/10 backdrop-blur-lg backdrop-filter shadow-lg shadow-black/10 overflow-hidden transform origin-top transition-all duration-300 ease-out",
            mobileOpen ? "scale-y-100 opacity-100 max-h-[80vh]" : "max-h-0 scale-y-0 opacity-0",
          ].join(" ")
        }
        style={{
          background:
            "linear-gradient(135deg,rgba(255,255,255,0.15) 0%,rgba(255,255,255,0.05) 100%)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.1)",
        }}
      >
        <div className="px-6 py-6 space-y-6 h-full flex flex-col">
          {/* Mobile nav links */}
          <div className="space-y-4 flex-1">
            {NAV_LINKS.map((link, i) => {
              let href =
                link.label === "join us"
                  ? isAuthed === null
                    ? link.href
                    : isAuthed
                      ? "/dashboard"
                      : "/register"
                  : link.href;
              return (
                <a
                  key={link.section + "-mobile"}
                  href={href}
                  id={
                    link.label === "join us"
                      ? "join-us-link-mobile"
                      : undefined
                  }
                  className="block text-white/80 hover:text-white transition-colors duration-200 ease-in-out text-sm font-medium py-2 px-3 hover:bg-white/10"
                  data-section={link.section}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          {/* Mobile socials */}
          <div className="flex justify-center items-center gap-6">
            {SOCIALS.map((s) => (
              <a
                href={s.href}
                className="transition-transform duration-200 ease-in-out hover:scale-110"
                key={s.icon + "-mobile"}
                target="_blank"
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <img
                  className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity duration-200 ease-in-out"
                  src={s.icon}
                  alt={s.alt}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
      {/* CSS override for Navbar glass + highlight, scoped */}
      <style>{`
        nav > div {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.15) 0%,
            rgba(255, 255, 255, 0.05) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.2),
            inset 0 1px 1px rgba(255, 255, 255, 0.1);
        }
        .nav-link.active {
          color: white;
          font-weight: 600;
        }
      `}</style>
    </>
  );
}