"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SERVICES, CONTACT_INFO } from "@/lib/constants";
import { ThankYouModal } from "@/components/ui/ThankYouModal";

/* Social SVG icons */

export function Footer() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
    <footer className="relative bg-plum overflow-hidden" aria-label="Site footer">
      {/* Ambient glow */}

      {/* Top gradient rule */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(to right,transparent 0%,rgba(200,149,108,0.35) 30%,rgba(200,149,108,0.35) 70%,transparent 100%)" }}
        aria-hidden
      />

      {/* Newsletter strip */}
      <div
        className="relative"
        style={{ borderBottom: "1px solid rgba(200,149,108,0.1)" }}
      >
        <div className="container-luxury py-10 md:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-display text-ivory text-xl md:text-2xl leading-tight">
                A short email when the seasonal menu changes.
              </p>
              <p className="font-body text-sm text-ivory mt-1.5">Four a year. Unsubscribe any time.</p>
            </div>
            <form
              className="flex-shrink-0 w-full md:w-auto"
              aria-label="Newsletter signup"
              onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); setModalOpen(true); }}
            >
              <div className="flex gap-0 rounded-pill overflow-hidden border border-ivory/12 focus-within:border-rose-gold/50 transition-colors duration-300 w-full md:w-[360px]">
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 bg-transparent px-5 py-3 font-body text-sm text-ivory placeholder:text-ivory outline-none"
                />
                <button
                  type="submit"
                  className="btn-primary shrink-0 text-[0.95rem] px-5 py-3 rounded-none rounded-r-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
                  style={{ borderRadius: "0 9999px 9999px 0" }}
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="container-luxury pt-14 pb-10 md:pb-16">
        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-8 pb-14 border-b border-ivory/[0.07]">

          {/* Col 1: Logo + tagline + social */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <Link
              href="/"
              className="group inline-flex items-baseline gap-0 mb-5"
             
            >
              <span className="font-display text-[1.6rem] text-ivory group-hover:text-champagne transition-colors duration-300">
                Luxe
              </span>
              <span className="mx-2 self-stretch w-px bg-rose-gold/50 translate-y-[3px]" aria-hidden />
              <span className="font-display text-[1.6rem] italic text-rose-gold group-hover:text-champagne transition-colors duration-300">
                Beauty
              </span>
            </Link>

            <p className="font-body text-[0.95rem] text-ivory leading-[1.75] max-w-[220px] mx-auto md:mx-0">
              Skin, hair, brows, nails and bridal in Larkmoor. One client per room.
            </p>

          </div>

          {/* Col 2: Navigation */}
          <div className="pt-8 border-t border-ivory/[0.07] lg:pt-0 lg:border-t-0">
            <p className="font-body text-[0.95rem] text-rose-gold-light mb-5">
              Pages
            </p>
            <ul className="space-y-1" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 py-1.5 font-body text-[0.95rem] text-ivory hover:text-ivory transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/booking"
                  className="group inline-flex items-center gap-2 py-1.5 font-body text-[0.95rem] text-rose-gold hover:text-rose-gold-light transition-colors duration-300"
                >
                  Book a visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="pt-8 border-t border-ivory/[0.07] lg:pt-0 lg:border-t-0">
            <p className="font-body text-[0.95rem] text-rose-gold-light mb-5">
              Services
            </p>
            <ul className="space-y-1" role="list">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="group inline-flex items-center gap-2 py-1.5 font-body text-[0.95rem] text-ivory hover:text-ivory transition-colors duration-300"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact + hours */}
          <div className="col-span-2 lg:col-span-1 pt-8 border-t border-ivory/[0.07] lg:pt-0 lg:border-t-0">
            <p className="font-body text-[0.95rem] text-rose-gold-light mb-5">
              Find us
            </p>

            <div className="sm:grid sm:grid-cols-2 lg:block gap-x-6">
              <address className="not-italic space-y-3 font-body text-[0.95rem] text-ivory">
                <div className="leading-relaxed">
                  <p className="text-ivory">{CONTACT_INFO.area}</p>
                  <p className="text-[0.95rem] text-ivory mt-1 max-w-[260px]">
                    Private studio. Address shared with your booking confirmation.
                  </p>
                </div>
                <div>
                  <a href={CONTACT_INFO.phoneHref} className="inline-block py-1 hover:text-ivory transition-colors duration-300">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
                <div>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="inline-block py-1 hover:text-ivory transition-colors duration-300 break-all">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </address>

              {/* Hours */}
              <div className="mt-6 pt-5 border-t border-ivory/[0.07] sm:mt-0 sm:pt-0 sm:border-t-0 lg:mt-6 lg:pt-5 lg:border-t space-y-1 font-body text-[0.95rem] text-ivory leading-relaxed">
                <p>{CONTACT_INFO.hours.weekday}</p>
                <p>{CONTACT_INFO.hours.saturday}</p>
                <p>{CONTACT_INFO.hours.sunday}</p>
                <p className="text-ivory">Closed Mondays</p>
              </div>
            </div>
          </div>

        </div>

        {/* Back to top */}
        <div className="pt-8 flex justify-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 font-body text-[0.95rem] text-ivory hover:text-rose-gold transition-colors duration-300 focus-visible:text-rose-gold py-2"
            aria-label="Back to top"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden
            >
              <path d="M7 11V3M3 6l4-4 4 4" />
            </svg>
            Back to top
          </button>
        </div>

        {/* Bottom bar */}
        <div className="grid gap-3 pt-6 text-[0.95rem] text-center lg:grid-cols-[1fr_auto] lg:gap-x-10 lg:text-left">
          <p className="text-ivory ">
            &copy; {new Date().getFullYear()} Luxe Beauty Lounge. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 text-ivory">
            <Link href="/privacy-policy" className="whitespace-nowrap py-2 hover:text-ivory transition-colors duration-300">Privacy Policy</Link>
            <Link href="/terms-of-service" className="whitespace-nowrap py-2 hover:text-ivory transition-colors duration-300">Terms of Service</Link>
            <Link href="/accessibility" className="whitespace-nowrap py-2 hover:text-ivory transition-colors duration-300">Accessibility</Link>
          </div>

          <p className="text-ivory lg:col-span-2">
            Demo site by{" "}
            <a href="https://alectronicsolutions.com" target="_blank" rel="noopener noreferrer" className="text-ivory hover:text-champagne transition-colors duration-300">
              Alectronic Solutions
            </a>
            . Photos from Pexels:{" "}
            {[["Shiny Diamond", "shiny-diamond"], ["Gustavo Fring", "gustavo-fring"], ["Ionela Mat", "ionela-mat-268382825"], ["Masood Aslami", "masoodaslami"], ["Gabriel Puyén", "gabrielpuyen"], ["Fall Fall", "fall-fall-516408511"]].map(([name, user], i) => (
              <span key={user}>
                {i > 0 && ", "}
                <a href={`https://www.pexels.com/@${user}/`} target="_blank" rel="noopener noreferrer" className="text-ivory hover:text-champagne transition-colors duration-300">{name}</a>
              </span>
            ))}
            {[["Kampus Production", 8834088], ["Ivan S", 5659020], ["Arina Krasnikova", 7752412], ["Luis Morales Torres", 41757814], ["Casa Rio Beauty Salon", 41062000], ["Rita Bepita", 36593691], ["Kaboompics", 7588357], ["Max Vakhtbovych", 6899554], ["Polina", 8100691], ["elena_ sher", 34941685], ["cottonbro studio", 3993455], ["Maria Isadora", 18090215], ["Тарапата Анна", 10600182]].map(([name, id]) => (
              <span key={id}>, <a href={`https://www.pexels.com/photo/${id}/`} target="_blank" rel="noopener noreferrer" className="text-ivory hover:text-champagne transition-colors duration-300">{name}</a></span>
            ))}
          </p>
        </div>
      </div>
    </footer>
    <ThankYouModal
      open={modalOpen}
      onClose={() => setModalOpen(false)}
      title="You would be on the list"
      message="This is a demo salon, so nothing was sent. On a working site you would get seasonal news and first pick of new treatments."
    />
    </>
  );
}
