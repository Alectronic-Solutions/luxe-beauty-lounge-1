import { TESTIMONIALS } from "@/lib/constants";

const PICKS = [3, 2, 4];

export function Testimonials() {
  return (
    <section aria-labelledby="words-title" className="section-py bg-champagne">
      <div className="container-luxury">
        <h2 id="words-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] text-plum">The kind of thing we want to hear</h2>
        <p className="mt-3 text-lg text-plum">Luxe is a fictional salon. These sample quotes were written for the demo.</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          {PICKS.map((id, i) => {
            const t = TESTIMONIALS.find((x) => x.id === id)!;
            return (
              <figure key={id} className={i === 0 ? "lg:row-span-2" : "border-t border-plum/40 pt-6"}>
                <blockquote className={`font-display text-plum ${i === 0 ? "text-[clamp(1.75rem,3.4vw,3.1rem)] leading-[1.18]" : "text-xl leading-snug sm:text-2xl"}`}>“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-plum">{t.name}, sample quote for {t.service.toLowerCase()}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
