"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, CONTACT_INFO } from "@/lib/constants";
import { assetPath } from "@/lib/assetPath";
import { useFocusTrap } from "@/lib/useFocusTrap";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  // trailingSlash: true means the path can arrive as "/services/" or "/services"
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Trap focus in the open mobile menu, close on Escape, and return focus to
  // the hamburger button when it closes.
  useFocusTrap(menuRef, menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Track the header's real rendered height (announcement bar + nav row) so
  // the mobile menu, and any page content that needs to sit below the fixed
  // header (e.g. a sticky sub-nav), can stay in sync with the announcement
  // bar's open/close animation instead of a stale hardcoded offset.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => {
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--nav-h", `${h}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div className="sticky top-0 z-50 h-0">
      <header
        ref={headerRef}
        className={`absolute inset-x-0 top-0 transition-colors duration-500 ease-in-out bg-plum`}
      >
        <nav
          className="container-luxury h-[72px] flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-md"
            
          >
            <Image
              src={assetPath("/images/logo.webp")}
              alt=""
              width={52}
              height={52}
              unoptimized
              className="h-12 w-auto drop-shadow-md"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[1.25rem] text-ivory group-hover:text-champagne transition-colors duration-300">
                Luxe Beauty
              </span>
              <span className="font-body text-[0.95rem] text-rose-gold-light mt-0.5">
                Lounge
              </span>
            </div>
          </Link>

          {/* ── Desktop links ── */}
          <ul className="hidden lg:flex items-center gap-8 xl:gap-10" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`group relative font-body text-[0.95rem] transition-colors duration-300 ${
                      active
                        ? "text-rose-gold"
                        : "text-ivory hover:text-ivory"
                    }`}
                  >
                    {label}
                    {/* Underline, always rendered, width animated via CSS */}
                    <span
                      aria-hidden
                      className={`absolute -bottom-1.5 left-0 h-px bg-rose-gold origin-left transition-transform duration-300 ease-out w-full ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Book Now CTA ── */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className="hidden xl:block font-body text-[0.95rem] text-ivory hover:text-ivory transition-colors duration-300"
            >
              {CONTACT_INFO.phone}
            </a>
            <Link
              href="/booking"
              className="btn-primary whitespace-nowrap px-6 py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              Book Now
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={(e) => {
              // The bars above the header may still be showing, so the menu starts at the header's real bottom edge.
              document.documentElement.style.setProperty('--menu-top', `${e.currentTarget.closest('header')?.getBoundingClientRect().bottom ?? 0}px`);
              setMenuOpen((v) => !v);
            }}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden relative z-50 flex flex-col justify-center gap-[5px] w-11 h-11 -mr-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold rounded"
          >
            <motion.span
              animate={
                menuOpen
                  ? { rotate: 45, y: 7, backgroundColor: "#FBF8FB" }
                  : { rotate: 0, y: 0, backgroundColor: "#FBF8FB" }
              }
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="block h-px w-6 mx-auto rounded-full origin-center"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-px w-4 mx-auto rounded-full bg-ivory/60 origin-center"
            />
            <motion.span
              animate={
                menuOpen
                  ? { rotate: -45, y: -7, backgroundColor: "#FBF8FB" }
                  : { rotate: 0, y: 0, backgroundColor: "#FBF8FB" }
              }
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="block h-px w-6 mx-auto rounded-full origin-center"
            />
          </button>
        </nav>
      </header>
      </div>

      {/* ── Mobile fullscreen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-[45] flex flex-col bg-plum lg:hidden overflow-y-auto overscroll-contain"
            style={{ top: "var(--menu-top)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Subtle glow accents */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            </div>

            {/* Nav links */}
            <div className="relative flex flex-col items-center justify-center flex-1 gap-1 px-8 py-10">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full text-center"
                >
                  <Link
                    href={href}
                    className={`block font-display py-3 border-b border-ivory/8 transition-colors duration-200 ${
                      pathname === href ? "text-rose-gold" : "text-ivory hover:text-champagne"
                    }`}
                    style={{ fontSize: "clamp(1.6rem, 7vw, 2.2rem)" }}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + NAV_LINKS.length * 0.06 + 0.04 }}
                className="mt-8"
              >
                <Link
                  href="/booking"
                  className="btn-primary px-9 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                >
                  Reserve Your Visit
                </Link>
              </motion.div>
            </div>

            {/* Footer row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="relative px-8 py-6 flex justify-between items-center border-t border-ivory/10"
              style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 1.5rem))" }}
            >
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-body text-[0.95rem] text-ivory hover:text-ivory py-2"
              >
                {CONTACT_INFO.phone}
              </a>
              <Image
                src={assetPath("/images/logo.webp")}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-9 w-auto opacity-30"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
