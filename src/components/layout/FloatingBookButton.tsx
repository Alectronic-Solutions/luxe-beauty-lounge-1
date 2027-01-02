"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_INFO } from "@/lib/constants";

export function FloatingBookButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [covered, setCovered] = useState(false);

  // Show after scrolling 120px, hide on booking page
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Get out of the way when a booking form or the footer is on screen, so the
  // bar never sits on top of form fields, links, or the submit button.
  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-float], footer");
    if (!targets.length) return;
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setCovered(onScreen.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => {
      io.disconnect();
      setCovered(false);
    };
  }, [pathname]);

  const isBookingPage = pathname.startsWith("/booking");
  const show = visible && !covered && !isBookingPage;

  // The right end is left open for the round chat button, which sits in the same bar.
  return (
    <div
      inert={!show}
      role="region" aria-label="Quick contact" data-action-bar className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.4fr] gap-2 bg-plum pl-3 pr-3 pt-3 transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${show ? "" : "translate-y-full"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a href={CONTACT_INFO.phoneHref} className="flex min-h-12 items-center justify-center rounded-full border border-ivory/60 text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne">
        Call
      </a>
      <Link href="/booking" className="flex min-h-12 items-center justify-center rounded-full bg-rose-gold font-medium text-plum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne">
        Book a visit
      </Link>
    </div>
  );
}
