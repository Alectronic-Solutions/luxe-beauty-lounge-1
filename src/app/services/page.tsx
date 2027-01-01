import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { VisitBuilder } from "@/components/services/VisitBuilder";
import { SERVICES } from "@/lib/constants";
import { assetPath } from "@/lib/assetPath";
import css from "@/components/home/alive.module.css";

const PHOTO: Record<string, { src: string; alt: string }> = {
  "signature-facial": { src: "gallery-1", alt: "A facialist rolling a rose quartz roller along a client's cheek" },
  "balayage-color": { src: "gallery-2", alt: "Long hair with hand-painted caramel balayage" },
  "bridal-packages": { src: "gallery-3", alt: "A bride's low updo pinned with small white flowers" },
  "brow-lash": { src: "gallery-6", alt: "Close view of a groomed brow and lifted lashes" },
  "body-treatments": { src: "gallery-5", alt: "Warm stones laid out on a folded towel" },
  "nail-artistry": { src: "gallery-4", alt: "Plum and chrome gel nails" },
};

const VISIT = [
  { label: "We talk", body: "Fifteen minutes, free on your first visit. We listen before we touch." },
  { label: "We look", body: "Your skin, your hair, or both, before anything is decided." },
  { label: "We work", body: "One client per room. Nobody is waiting for you to finish." },
  { label: "You leave with a plan", body: "What to do at home, and when it is worth coming back." },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <PageHeader photo="hair" title="Six services, done properly" subtitle="We offer fewer than most salons, on purpose. Every first visit starts with a free consultation.">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {SERVICES.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-link inline-block py-1">{s.name}</a></li>
            ))}
          </ul>
        </PageHeader>

        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={i % 2 ? "bg-ivory-dark" : "bg-white"}>
            <div className={`mx-auto grid max-w-[1440px] md:grid-cols-2 ${i % 2 ? "md:[&>div:first-child]:order-last" : ""}`}>
              <div className={`${css.window} relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[36rem]`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetPath(`/images/gallery/${PHOTO[s.id].src}.webp`)} srcSet={`${assetPath(`/images/gallery/${PHOTO[s.id].src}-sm.webp`)} 720w, ${assetPath(`/images/gallery/${PHOTO[s.id].src}.webp`)} 1600w`} sizes="(min-width: 768px) 50vw, 100vw" alt={PHOTO[s.id].alt} loading={i ? "lazy" : "eager"} decoding="async" width={1600} height={1200} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
                <h2 id={`${s.id}-title`} className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-plum">{s.name}</h2>
                <p className="mt-3 text-xl font-medium text-plum">From {s.priceFrom}, {s.duration === "Custom" ? "length to suit the party" : s.duration}</p>
                <p className="mt-5 max-w-lg text-lg leading-relaxed">{s.description}</p>
                {s.id === "signature-facial" && <p className="mt-4 max-w-lg text-lg leading-relaxed">Cleanse, exfoliation, extractions, mask and a lymphatic massage are always part of it. The rest depends on what we find.</p>}
                <p className="mt-7"><Link href={`/booking?service=${s.id}`} className="btn-primary">Book {s.name.toLowerCase()}</Link></p>
              </div>
            </div>
          </section>
        ))}

        <VisitBuilder />

        <section aria-labelledby="visit-title" className="section-py bg-white text-plum">
          <div className="container-luxury">
            <h2 id="visit-title" className="font-display text-[clamp(2rem,3.6vw,3.25rem)]">How a visit goes</h2>
            <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {VISIT.map((v) => (
                <li key={v.label} className="border-t border-rose-gold pt-4">
                  <h3 className="font-display text-2xl">{v.label}</h3>
                  <p className="mt-2 leading-relaxed">{v.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
