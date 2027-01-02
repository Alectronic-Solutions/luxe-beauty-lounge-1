import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { TEAM } from "@/lib/constants";
import { assetPath } from "@/lib/assetPath";
import css from "@/components/home/alive.module.css";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <PageHeader photo="serum" title="Five people, one client per room" subtitle="Luxe is not the biggest salon in Larkmoor. It is the one that never double-books." />

        <section aria-labelledby="story-title" className="bg-white">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
            <div className={css.portrait}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/images/about-founder.webp")} srcSet={`${assetPath("/images/about-founder-sm.webp")} 720w, ${assetPath("/images/about-founder.webp")} 1440w`} sizes="(min-width: 1024px) 50vw, 100vw" alt="Isabelle Laurent, in a dark blouse, smiles down at a client in a salon cape" width={1440} height={1920} className="h-[60svh] w-full object-cover object-[50%_35%] lg:h-full lg:max-h-[52rem]" />
              <span aria-hidden className={`${css.silk} ${css.left}`} />
              <span aria-hidden className={`${css.silk} ${css.right}`} />
            </div>
            <div className="flex flex-col justify-center px-[clamp(1.5rem,6vw,4.5rem)] py-14 lg:px-20">
              <h2 id="story-title" className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-plum">How it started</h2>
              <div className="mt-6 max-w-[36rem] space-y-5 text-lg leading-relaxed">
                <p>Isabelle Laurent worked as a facialist in San Francisco and at a resort in Napa. The part she remembered was never the product. It was whether the person doing the work was paying attention.</p>
                <p>She moved back to Larkmoor to be near family and opened Luxe in 2013, in a converted Victorian just off downtown. The rule on day one was one client per room, and it has not changed.</p>
                <p>There are five people here now, counting her. Isabelle still does most of the facials.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="team-title" className="section-py bg-ivory-dark">
          <div className="container-luxury">
            <h2 id="team-title" className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-plum">Who else you might see</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
              {TEAM.map((m) => (
                <li key={m.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={assetPath(m.src.replace(".webp", "-sm.webp"))} alt={m.name} loading="lazy" decoding="async" width={720} height={960} className="aspect-[4/5] w-full rounded-lg object-cover object-top" />
                  <h3 className="mt-3 font-display text-xl text-plum sm:text-2xl">{m.name}</h3>
                  <p className="mt-1 leading-snug">{m.role}</p>
                  <p className="mt-1 leading-snug">{m.specialty}</p>
                </li>
              ))}
            </ul>
            <p className="mt-12"><Link href="/booking" className="btn-primary">Book a visit</Link></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
