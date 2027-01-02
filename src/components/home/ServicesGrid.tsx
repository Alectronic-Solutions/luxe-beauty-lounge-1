import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { assetPath } from "@/lib/assetPath";
import css from "./alive.module.css";

const PHOTO: Record<string, string> = {
  "signature-facial": "gallery-1",
  "balayage-color": "gallery-2",
  "bridal-packages": "gallery-3",
  "brow-lash": "gallery-6",
  "body-treatments": "gallery-5",
  "nail-artistry": "gallery-9",
};

export function ServicesGrid() {
  return (
    <section aria-labelledby="menu-title" className="section-py bg-white">
      <div className="container-luxury">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="menu-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] text-plum">The whole menu is six things</h2>
          <Link href="/services" className="text-link">Full service details</Link>
        </div>
        <ul className="mt-8 border-t border-plum/25">
          {SERVICES.map((s) => (
            <li key={s.id} className="border-b border-plum/25">
              <Link href={`/services#${s.id}`} className="group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 py-5 sm:grid-cols-[8rem_1fr_auto] sm:gap-x-8 lg:grid-cols-[10rem_1fr_1.2fr_auto]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={assetPath(`/images/gallery/${PHOTO[s.id]}-sm.webp`)} alt="" loading="lazy" decoding="async" width={320} height={240} className={`${css.compact} aspect-square w-full rounded-lg object-cover sm:aspect-[4/3]`} />
                <span>
                  <span className="block font-display text-2xl leading-tight text-plum underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-rose-gold sm:text-3xl">{s.name}</span>
                  <span className="mt-1 block text-charcoal sm:hidden">{s.duration}, from {s.priceFrom}</span>
                </span>
                <span className="col-span-2 mt-3 block leading-relaxed text-charcoal sm:col-span-1 sm:col-start-2 sm:mt-1 lg:col-start-auto lg:mt-0">{s.description}</span>
                <span className="hidden text-right sm:col-start-3 sm:row-start-1 sm:block lg:col-start-auto lg:row-start-auto">
                  <span className="block text-lg font-medium text-plum">from {s.priceFrom}</span>
                  <span className="block text-charcoal">{s.duration}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg text-charcoal">Every first visit starts with a free fifteen-minute consultation.</p>
      </div>
    </section>
  );
}
