"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/lib/constants";

// Reads "90 min", "45 to 75 min" and "2 to 4 hrs" into minutes. Bridal is quoted by hand, so it is left out.
function minutes(text: string): [number, number] | null {
  const n = text.match(/\d+/g)?.map(Number);
  if (!n) return null;
  const k = text.includes("hr") ? 60 : 1;
  return [n[0] * k, (n[1] ?? n[0]) * k];
}
const ITEMS = SERVICES.flatMap((s) => {
  const time = minutes(s.duration);
  return time ? [{ id: s.id, name: s.name, time, price: Number(s.priceFrom.replace(/\D/g, "")) }] : [];
});

const length = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)} hr` : ""}${m % 60 ? ` ${m % 60} min` : ""}`.trim();
const clock = (m: number) => {
  const t = 600 + Math.round(m / 5) * 5;
  const h = Math.floor(t / 60);
  return `${h > 12 ? h - 12 : h}:${String(t % 60).padStart(2, "0")}`;
};
const DAY = 600; // ten hours across the ribbon
const TONE = ["bg-rose-gold", "bg-champagne", "bg-white", "bg-rose-gold/70", "bg-champagne/70"];

export function VisitBuilder() {
  const [picked, setPicked] = useState<string[]>(["signature-facial", "brow-lash"]);
  const chosen = ITEMS.filter((i) => picked.includes(i.id));
  const low = chosen.reduce((n, i) => n + i.time[0], 0);
  const high = chosen.reduce((n, i) => n + i.time[1], 0);
  const price = chosen.reduce((n, i) => n + i.price, 0);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section aria-labelledby="build-title" className="bg-plum text-white">
      <div className="container-luxury section-py">
        <h2 id="build-title" className="font-display text-[clamp(2rem,3.6vw,3.25rem)]">Put a visit together</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <fieldset>
            <legend className="text-lg">Choose what you would like done.</legend>
            <div className="mt-4 border-t border-white/30">
              {ITEMS.map((i) => (
                <label key={i.id} className="flex min-h-[3.75rem] cursor-pointer items-center gap-4 border-b border-white/30 py-3 text-lg hover:bg-white/5">
                  <input type="checkbox" checked={picked.includes(i.id)} onChange={() => toggle(i.id)} className="h-6 w-6 shrink-0 accent-rose-gold" />
                  <span className="flex-1">{i.name}</span>
                  <span className="tabular-nums text-champagne">from ${i.price}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col justify-between gap-8">
            <div role="status" className="min-h-[9.5rem]">
              {chosen.length ? (
                <>
                  <p className="font-display text-[clamp(3rem,7vw,6rem)] leading-none text-champagne">from ${price}</p>
                  <p className="mt-4 max-w-lg text-xl leading-relaxed">
                    {low === high ? `About ${length(low)}` : `Between ${length(low)} and ${length(high)}`}. Arrive at 10:00 and you are out {low === high ? "around" : "by"} {clock(high)}.{high > 420 && " That is a long day, so we would offer to split it over two."}
                  </p>
                </>
              ) : (
                <p className="font-display text-3xl">Pick at least one and we will add up the time.</p>
              )}
            </div>
            <div aria-hidden="true">
              <div className="flex h-16 overflow-hidden bg-white/10 md:h-24">
                {ITEMS.map((i, n) => (
                  <span key={i.id} className={`${TONE[n]} h-full border-plum transition-[width] duration-500 ease-out motion-reduce:transition-none ${picked.includes(i.id) ? "border-r-4" : ""}`} style={{ width: picked.includes(i.id) ? `${(i.time[1] / DAY) * 100}%` : "0%" }} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-sm text-white/80"><span>10:00</span><span>12:30</span><span>3:00</span><span>5:30</span><span>8:00</span></div>
            </div>
            <p>
              <Link href={chosen.length ? `/booking?service=${chosen[0].id}` : "/booking"} className="btn-primary">Ask for this visit</Link>
            </p>
            <p className="max-w-lg text-white/80">Starting prices. Your final price and time are agreed at the consultation. Bridal is quoted separately.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
