"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { assetPath } from "@/lib/assetPath";
import css from "./ShadeFan.module.css";

type Shade = [name: string, color: string];

/** Made-up shade names, one set for each kind of visit. */
export const SHADES = {
  brow: [["Oat", "#c9a67c"], ["Biscuit", "#b48b5e"], ["Honeycomb", "#a5763f"], ["Hazel", "#8c6239"], ["Walnut", "#734c2c"], ["Cocoa", "#5f3d27"], ["Umber", "#4d3122"], ["Soot", "#3a2720"], ["Ink", "#241a1a"]],
  skin: [["Milk", "#f3e7d6"], ["Oat", "#e6d1b4"], ["Rose clay", "#d9a59a"], ["Pink salt", "#e8bdb2"], ["Honey", "#dba45c"], ["Calendula", "#e0b14e"], ["Green clay", "#9caa82"], ["Aloe", "#b7cba3"], ["Chamomile", "#efdc9f"]],
  hair: [["Pearl", "#e9dcc3"], ["Wheat", "#d9b981"], ["Butter", "#cfa25f"], ["Caramel", "#b67a3f"], ["Copper", "#a4562b"], ["Chestnut", "#7b4326"], ["Mocha", "#5c3825"], ["Espresso", "#3b2620"], ["Raven", "#211a20"]],
  bridal: [["Veil", "#f6eee6"], ["Petal", "#f1d6d0"], ["Peony", "#e7b1b3"], ["First dance", "#d98f98"], ["Garden", "#c4737c"], ["Champagne", "#e6cb9f"], ["Bouquet", "#a9545f"], ["Dusk", "#8b5f79"], ["Toast", "#b98a6d"]],
  nails: [["Slip", "#eccfc4"], ["Ballet", "#e6a9a6"], ["Coral", "#dd6b57"], ["Cherry", "#b3202e"], ["Oxblood", "#6f1526"], ["Plum", "#4b1d49"], ["Violet hour", "#6d4f93"], ["Slate", "#4b5a6b"], ["Rose gold", "#c8956c"]],
} satisfies Record<string, Shade[]>;

export type ShadeSet = keyof typeof SHADES;

/** Pictures of the blades in public/scenes/blades, nine per set in this order. */
const SETS: ShadeSet[] = ["brow", "skin", "hair", "bridal", "nails"];
const blade = (set: ShadeSet, n: number) => assetPath(`/scenes/blades/${String(SETS.indexOf(set) * 9 + n).padStart(2, "0")}.avif`);

/**
 * Opens as the page scrolls and closes for a beat when the set of shades changes.
 * With `onPick` the blades are buttons; without it the fan is only a picture.
 */
export function ShadeFan({ set, picked = -1, onPick, className }: { set: ShadeSet; picked?: number; onPick?: (index: number) => void; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<ShadeSet>(set);
  const closing = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (closing.current) return;
      const p = still ? 0.8 : Math.min(1, window.scrollY / (window.innerHeight * 0.55));
      el.style.setProperty("--open", (0.76 + p * 0.24).toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    let timer = 0;
    if (set !== shown) {
      SHADES[set].forEach((_, n) => { new Image().src = blade(set, n); });
      if (still) setShown(set);
      else {
        closing.current = true;
        el.style.setProperty("--open", "0.06");
        timer = window.setTimeout(() => { setShown(set); closing.current = false; update(); }, 330);
      }
    } else update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); clearTimeout(timer); closing.current = false; };
  }, [set, shown]);

  const shades = SHADES[shown];
  const mid = (shades.length - 1) / 2;
  return (
    <div ref={box} className={`${css.table} ${className ?? ""}`} style={{ "--top": `url(${assetPath("/scenes/table.avif")})`, "--top-small": `url(${assetPath("/scenes/table-small.avif")})` } as CSSProperties} aria-hidden={onPick ? undefined : true}>
      <div className={css.fan} role={onPick ? "group" : undefined} aria-label={onPick ? "Shades. Pick one to pull it out." : undefined}>
        {shades.map(([name, color], n) => {
          const style = { "--i": n - mid, "--n": n, "--c": color } as CSSProperties;
          const face = (
            <span className={css.card} style={{ backgroundImage: `url(${blade(shown, n)})` }}>
              <span className={css.label}>{name}</span>
            </span>
          );
          return onPick ? (
            <button key={n} type="button" className={css.blade} style={style} aria-pressed={n === picked} aria-label={name} onClick={() => onPick(n === picked ? -1 : n)}>{face}</button>
          ) : (
            <span key={n} className={css.blade} style={{ ...style, cursor: "default" }}>{face}</span>
          );
        })}
        <span className={css.pin} />
      </div>
    </div>
  );
}
