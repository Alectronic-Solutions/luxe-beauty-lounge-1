"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const SECTIONS = [
  {
    title: "What we aim for",
    body: `Anyone should be able to see the menu and ask for a visit on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.`,
  },
  {
    title: "How the site works",
    body: `Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.`,
  },
  {
    title: "What still falls short",
    body: `The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it. The gallery opens photos in a larger view, which you can close with the Escape key.`,
  },
  {
    title: "Visiting us",
    body: `Tell us when you book if you need a step-free way in, a seat you can transfer from, a quieter time of day or a product list to check for allergies. We will answer before you come.`,
  },
  {
    title: "Tell us",
    body: `If something on this site gets in your way, email hello@luxebeautylounge.example or call (209) 555-0144. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.`,
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VP = { once: true, amount: 0.1 } as const;

export default function AccessibilityPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="bg-ivory min-h-screen">
        {/* Hero header */}
        <div className="relative pt-40 pb-20 overflow-hidden" style={{ background: "#1C0B2E" }}>
          <div className="container-luxury max-w-3xl">
            <motion.h1
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="font-display text-ivory leading-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
            >
              Accessibility
            </motion.h1>
            <motion.p
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-sm text-ivory mt-4"
            >
              Last reviewed December 2026
            </motion.p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(to right,transparent,rgba(200,149,108,0.25),transparent)" }} aria-hidden />
        </div>

        <div className="container-luxury max-w-3xl py-20">
          {/* Intro */}
          <motion.p
            viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-body text-charcoal leading-[1.85] mb-14"
            style={{ fontSize: "1.0625rem" }}
          >
            How this site works for everyone, and who to tell when it does not.
          </motion.p>

          {/* Sections */}
          <div className="space-y-10">
            {SECTIONS.map((s, i) => (
              <motion.div
                key={i}
                viewport={VP}
                transition={{ duration: 0.55, delay: 0.04 * (i % 4), ease: EASE }}
                className="border-b border-charcoal/8 pb-10 last:border-0"
              >
                <div className="flex items-start gap-4 mb-3">
                  <h2 className="font-display text-plum" style={{ fontSize: "clamp(1.15rem, 1.8vw, 1.4rem)" }}>{s.title}</h2>
                </div>
                <p className="font-body text-charcoal leading-[1.85] [overflow-wrap:anywhere]">{s.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Back link */}
          <motion.div
            viewport={VP}
            transition={{ duration: 0.5 }}
            className="mt-16 pt-8 border-t border-charcoal/10 flex items-center justify-between"
          >
            <Link href="/" className="group inline-flex items-center gap-2 font-body text-sm text-rose-gold-deep hover:text-plum transition-colors duration-300">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden className="transition-transform duration-200 group-hover:-translate-x-1">
                <path d="M11 4H1M4 7L1 4L4 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Home
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
