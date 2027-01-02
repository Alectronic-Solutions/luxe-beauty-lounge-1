"use client";

import { useState } from "react";
import Link from "next/link";
import { OpeningVideo } from "@/components/ui/OpeningVideo";
import { VisitPhoto } from "@/components/ui/VisitPhoto";

const VISITS = [
  { time: "45 minutes", name: "Brow and lash lift", price: "from $75", detail: "Mapped, laminated and tinted. No strips, no glue, nothing to take off tonight.", href: "/services#brow-lash", photo: "brow" },
  { time: "90 minutes", name: "Signature facial", price: "from $185", detail: "We look at your skin first, then choose what goes on it. You leave with a plan, not a bag of products.", href: "/services#signature-facial", photo: "skin" },
  { time: "An afternoon", name: "Balayage and color", price: "from $220", detail: "Two to four hours, painted by hand. It grows out softly, so you can skip a season.", href: "/services#balayage-color", photo: "hair" },
  { time: "A wedding morning", name: "Hair and makeup for the party", price: "from $350", detail: "A trial run weeks before, then we come to you or you come to us. Nobody is late.", href: "/services#bridal-packages", photo: "bridal" },
] as const;

export function Hero() {
  const [pick, setPick] = useState(1);
  const visit = VISITS[pick];

  return (
    <>
    <section aria-labelledby="hero-title" className="opening">
      <OpeningVideo />
      <div className="opening-words">
        <h1 id="hero-title" className="font-display text-[clamp(3.1rem,6vw,6.5rem)] leading-[0.94] text-plum">
          The pink room in Larkmoor
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-plum lg:mt-7 lg:text-xl lg:leading-relaxed">
          Facials, color, brows and wedding mornings, by people who ask what you want before they start.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href="/booking" className="btn-primary">Book a visit</Link>
          <a href="#how-long" className="font-medium text-plum underline decoration-rose-gold decoration-2 underline-offset-[6px] hover:decoration-plum">Help me choose</a>
        </div>
      </div>
    </section>
    <section id="how-long" aria-labelledby="how-long-title" className="follow bg-blush" style={{ paddingTop: "var(--nav-h)" }}>
      <div className="grid lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-[1.08fr_1fr]">
        <div className="flex flex-col justify-center px-[clamp(1.5rem,6vw,4.5rem)] py-9 lg:py-14 lg:pl-[max(4.5rem,calc((100vw-1280px)/2+4.5rem))] lg:pr-16">
          <h2 id="how-long-title" className="font-display text-[clamp(2.7rem,5vw,5.25rem)] leading-[0.98] text-plum">
            How long have you got?
          </h2>

          <fieldset className="mt-7 lg:mt-10">
            <legend className="text-lg text-plum">Pick a length of time.</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {VISITS.map((v, i) => (
                <label key={v.time} className="cursor-pointer">
                  <input type="radio" name="visit" className="peer sr-only" checked={i === pick} onChange={() => setPick(i)} />
                  <span className="block rounded-pill border border-plum px-5 py-2.5 font-medium text-plum transition-colors hover:bg-white peer-checked:bg-plum peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum">
                    {v.time}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div aria-live="polite" className="mt-7 max-w-lg lg:mt-9 lg:min-h-[9.5rem]">
            <p className="font-display text-2xl text-plum sm:text-3xl">{visit.name}, {visit.price}</p>
            <p className="mt-2 text-lg leading-relaxed text-plum">{visit.detail}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/booking" className="btn-primary">Book this visit</Link>
            <Link href={visit.href} className="font-medium text-plum underline decoration-rose-gold decoration-2 underline-offset-[6px] hover:decoration-plum">See what it includes</Link>
          </div>
        </div>

        <div className="relative h-[26rem] lg:h-auto">
          <VisitPhoto show={visit.photo} first="skin" className="!absolute inset-0" />
        </div>
      </div>
    </section>
    </>
  );
}
