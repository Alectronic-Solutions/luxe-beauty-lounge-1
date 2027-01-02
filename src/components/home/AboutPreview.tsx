import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import css from "./alive.module.css";

export function AboutPreview() {
  return (
    <section aria-labelledby="founder-title" className="bg-plum text-white">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1fr_1.15fr]">
        <div className={css.portrait}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assetPath("/images/about-founder.webp")} srcSet={`${assetPath("/images/about-founder-sm.webp")} 720w, ${assetPath("/images/about-founder.webp")} 1440w`} sizes="(min-width: 1024px) 45vw, 100vw" alt="Isabelle Laurent, in a dark blouse, smiles down at a client in a salon cape" loading="lazy" decoding="async" width={1440} height={1920} className="h-[60svh] w-full object-cover object-[50%_35%] lg:h-full lg:max-h-[46rem]" />
          <span aria-hidden className={`${css.silk} ${css.left}`} />
          <span aria-hidden className={`${css.silk} ${css.right}`} />
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.5rem,6vw,4.5rem)] py-14 lg:px-20">
          <h2 id="founder-title" className="font-display text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08]">
            “Offer fewer things than you could, and do each one properly.”
          </h2>
          <p className="mt-5 text-lg">Isabelle Laurent, founder</p>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed">
            Isabelle spent ten years in destination spas before opening here in 2013. There are five people on the team,
            one client per room, and nobody books two people into the same hour.
          </p>
          <p className="mt-8"><Link href="/about" className="text-link text-link-light">Meet the five of us</Link></p>
        </div>
      </div>
    </section>
  );
}
