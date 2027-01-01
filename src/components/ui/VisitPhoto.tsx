"use client";

import { useEffect, useRef } from "react";
import type { Path } from "@/lib/photo-gl";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";

/** Photos in public/photos/visit, by what they show. The first four match the visits on the home page. */
export const PHOTOS = ["brow", "skin", "hair", "bridal", "nails", "serum"] as const;
export type VisitPhotoName = (typeof PHOTOS)[number];

const camera: Path = (_, p) => ({ z: 0.3 * p, zoom: 1.02 + 0.1 * p });

/** A real treatment photo. The camera leans in as the page scrolls, and a new pick dissolves into the next photo. */
export function VisitPhoto({ show, first, className }: { show: VisitPhotoName; first?: VisitPhotoName; className?: string }) {
  const scene = useRef<PhotoHandle>(null);
  const at = PHOTOS.indexOf(show);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const draw = (jump?: boolean) => {
      frame = 0;
      scene.current?.to(at, still ? 0 : Math.min(1, window.scrollY / (window.innerHeight * 0.9)), jump);
    };
    draw(still);
    if (still) return;
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(() => draw()); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [at]);
  return <PhotoScene handle={scene} dir="visit" count={PHOTOS.length} first={PHOTOS.indexOf(first ?? show)} width={1200} height={1300} path={camera} phone="(max-width: 1023px)" className={className} />;
}
