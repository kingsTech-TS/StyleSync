"use client";

import { useEffect, useState } from "react";
import { Check, CloudSun, CloudRain, Sun } from "lucide-react";

type Piece = { slot: string; name: string; swatch: string };
type Fit = { no: string; occasion: string; weather: string; Icon: typeof Sun; pieces: Piece[] };

// Sample outfits for the auth showcase. Each one is a "tag" the wardrobe prints.
const FITS: Fit[] = [
  {
    no: "014",
    occasion: "Sunday brunch",
    weather: "21°C · Sunny",
    Icon: Sun,
    pieces: [
      { slot: "Top", name: "Linen camp shirt", swatch: "#f3e6cf" },
      { slot: "Bottom", name: "Pleated chinos", swatch: "#b08d64" },
      { slot: "Shoes", name: "White leather sneakers", swatch: "#fafafa" },
      { slot: "Accessory", name: "Tortoise sunglasses", swatch: "#6b3f22" },
    ],
  },
  {
    no: "027",
    occasion: "Office, then dinner",
    weather: "14°C · Showers",
    Icon: CloudRain,
    pieces: [
      { slot: "Outer", name: "Navy trench coat", swatch: "#24304a" },
      { slot: "Top", name: "Fine-knit turtleneck", swatch: "#2b2522" },
      { slot: "Bottom", name: "Wide-leg trousers", swatch: "#8a8580" },
      { slot: "Shoes", name: "Chelsea boots", swatch: "#4a2f22" },
    ],
  },
  {
    no: "039",
    occasion: "Gallery opening",
    weather: "18°C · Clouds",
    Icon: CloudSun,
    pieces: [
      { slot: "Dress", name: "Slip dress, olive", swatch: "#5f6b3a" },
      { slot: "Outer", name: "Cropped denim jacket", swatch: "#5b7aa6" },
      { slot: "Shoes", name: "Strappy sandals", swatch: "#c89a6a" },
      { slot: "Accessory", name: "Gold hoops", swatch: "#d4a84a" },
    ],
  },
];

const TICKER = [
  "Linen camp shirt",
  "Wide-leg trousers",
  "Chelsea boots",
  "Slip dress",
  "Navy trench",
  "Gold hoops",
  "Pleated chinos",
  "Denim jacket",
  "Fine-knit turtleneck",
  "White sneakers",
];

/** A shuffling stack of garment tags, each one an outfit pulled from your wardrobe. */
export function TagShowcase() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % FITS.length), 5200);
    return () => clearInterval(t);
  }, []);

  const fit = FITS[i];

  return (
    <div aria-hidden className="absolute inset-0">
      {/* stitched dot grid, like the weave of a fabric */}
      <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(white_1px,transparent_1.4px)] [background-size:18px_18px]" />

      <div className="absolute inset-x-0 top-[34%] bottom-20 flex items-center justify-center">
        <div className="relative w-[min(340px,72%)]">
          {/* the tags behind, peeking out of the stack */}
          <div className="absolute inset-0 translate-x-6 translate-y-3 rotate-[7deg] rounded-[22px] bg-white/25" />
          <div className="absolute inset-0 -translate-x-4 translate-y-1 -rotate-[5deg] rounded-[22px] bg-white/40" />

          {/* the tag string */}
          <svg
            className="absolute -top-24 left-1/2 h-28 w-24 -translate-x-1/2 text-white/70"
            viewBox="0 0 96 112"
            fill="none"
          >
            <path d="M48 112 C 44 70, 70 50, 58 0" stroke="currentColor" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
          </svg>

          <div key={fit.no} className="tag-in relative -rotate-2 rounded-[22px] bg-surface p-6 text-ink shadow-2xl shadow-black/25">
            {/* punched hole */}
            <span className="absolute top-3.5 left-1/2 size-4 -translate-x-1/2 rounded-full bg-accent ring-4 ring-surface-3" />

            <div className="mt-4 flex items-baseline justify-between">
              <p className="font-display text-4xl leading-none">
                Fit <span className="text-accent">Nº{fit.no}</span>
              </p>
              <span className="flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-muted">
                <fit.Icon className="size-3.5" />
                {fit.weather}
              </span>
            </div>
            <p className="mt-1.5 text-[13px] text-muted">{fit.occasion}</p>

            <ul className="mt-5 flex flex-col gap-2.5 border-t border-dashed border-line pt-4">
              {fit.pieces.map((p, n) => (
                <li
                  key={p.slot + p.name}
                  className="piece-in flex items-center gap-3"
                  style={{ animationDelay: `${300 + n * 260}ms` }}
                >
                  <span
                    className="size-7 shrink-0 rounded-lg ring-1 ring-black/10"
                    style={{ background: p.swatch }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold tracking-[0.12em] text-faint uppercase">{p.slot}</span>
                    <span className="block truncate text-[14px] font-medium">{p.name}</span>
                  </span>
                  <Check className="size-4 text-success" strokeWidth={3} />
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-end justify-between border-t border-dashed border-line pt-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] text-faint uppercase">Sourced from</p>
                <p className="text-[13px] font-semibold">Your wardrobe · 100%</p>
              </div>
              {/* a little barcode */}
              <div className="flex h-8 items-end gap-[2px]">
                {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3].map((w, k) => (
                  <span key={k} className="h-full bg-ink" style={{ width: w }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* progress pips */}
      <div className="absolute bottom-16 left-1/2 flex -translate-x-1/2 gap-1.5">
        {FITS.map((f, n) => (
          <span key={f.no} className={`h-1.5 rounded-full bg-white transition-all ${n === i ? "w-6" : "w-1.5 opacity-40"}`} />
        ))}
      </div>

      {/* wardrobe ticker */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/20 py-3">
        <div className="marquee flex w-max gap-8 text-[13px] font-medium whitespace-nowrap text-white/80">
          {[...TICKER, ...TICKER].map((t, k) => (
            <span key={k} className="flex items-center gap-8">
              {t}
              <span className="size-1 rounded-full bg-white/50" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
