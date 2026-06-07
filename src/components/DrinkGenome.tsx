"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { GENOME_AXES, GENOME_DRINKS, type GenomeDrink } from "./content";

/* ─────────────────────────── helpers ─────────────────────────── */

function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(180,180,180,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(180,180,180,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

const SVG_W = 480;
const SVG_H = 480;
const CX = 240;
const CY = 240;
const R = 155;                // max spoke radius
const RING_COUNT = 4;
const LABEL_PUSH = 26;        // extra px beyond R for labels
const FONT_SMALL = "9.5px 'Space Grotesk', sans-serif";

// angle in radians for spoke i (0 = top, clockwise)
function spokeAngle(i: number): number {
  return (Math.PI * 2 * i) / GENOME_AXES.length - Math.PI / 2;
}

function spokePoint(i: number, frac: number): { x: number; y: number } {
  const a = spokeAngle(i);
  return {
    x: CX + R * frac * Math.cos(a),
    y: CY + R * frac * Math.sin(a),
  };
}

function labelPoint(i: number): { x: number; y: number } {
  const a = spokeAngle(i);
  return {
    x: CX + (R + LABEL_PUSH) * Math.cos(a),
    y: CY + (R + LABEL_PUSH) * Math.sin(a),
  };
}

function polygonPoints(drink: GenomeDrink): string {
  return GENOME_AXES.map((ax, i) => {
    const v = drink.scores[ax.key] ?? 0;
    const pt = spokePoint(i, v);
    return `${pt.x.toFixed(2)},${pt.y.toFixed(2)}`;
  }).join(" ");
}

/* label text-anchor by x position */
function textAnchor(x: number): "start" | "middle" | "end" {
  if (x < CX - 10) return "end";
  if (x > CX + 10) return "start";
  return "middle";
}

/* ─────────────────────────── constants ─────────────────────────── */

const DEFAULT_SELECTED: string[] = ["whisky", "water"];
const MAX_SELECTED = 3;

/* ─────────────────────────── component ─────────────────────────── */

export default function DrinkGenome() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);

  const selectedDrinks = GENOME_DRINKS.filter((d) => selected.includes(d.key));

  function toggleDrink(key: string) {
    setSelected((prev) => {
      if (prev.includes(key)) {
        // always allow deselect, but keep at least 1
        if (prev.length <= 1) return prev;
        return prev.filter((k) => k !== key);
      }
      if (prev.length >= MAX_SELECTED) {
        // replace oldest (first in array)
        return [...prev.slice(1), key];
      }
      return [...prev, key];
    });
  }

  /* ── ring grid paths ── */
  const ringPaths = Array.from({ length: RING_COUNT }, (_, ri) => {
    const frac = (ri + 1) / RING_COUNT;
    const pts = GENOME_AXES.map((_, i) => {
      const pt = spokePoint(i, frac);
      return `${pt.x.toFixed(2)},${pt.y.toFixed(2)}`;
    });
    return `M${pts[0]} L${pts.slice(1).join(" L")} Z`;
  });

  /* ── spoke lines ── */
  const spokes = GENOME_AXES.map((_, i) => {
    const end = spokePoint(i, 1.0);
    return { x1: CX, y1: CY, x2: end.x.toFixed(2), y2: end.y.toFixed(2) };
  });

  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 py-16">
      {/* ── heading ── */}
      <div className="mb-10 text-center">
        <p className="label-mono text-gold-400 tracking-widest text-xs mb-3 uppercase">
          <T v={{ en: "Flagship · Drink Genome", zh: "旗舰 · 饮品基因组" }} />
        </p>
        <h2 className="display text-3xl sm:text-4xl text-cream-50 mb-3 leading-tight">
          <T v={{ en: "The Drink Genome", zh: "饮品基因组" }} />
        </h2>
        <p className="text-cream-300 text-sm max-w-2xl mx-auto leading-relaxed">
          <T
            v={{
              en: "The periodic table of what we drink — 10 axes that expose the DNA of every beverage.",
              zh: "我们所饮之物的元素周期表——10 条轴，揭示每一种饮品的 DNA。",
            }}
          />
        </p>
      </div>

      {/* ── drink chip grid ── */}
      <div className="mb-8">
        <p className="label-mono text-cream-300/60 text-[0.65rem] uppercase tracking-widest mb-3 text-center">
          <T
            v={{
              en: "Select 1–3 drinks to compare (selecting a 4th replaces the oldest)",
              zh: "选择 1–3 种饮品对比（选第 4 种将替换最早选中的）",
            }}
          />
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {GENOME_DRINKS.map((d) => {
            const isSel = selected.includes(d.key);
            return (
              <button
                key={d.key}
                onClick={() => toggleDrink(d.key)}
                className="relative text-left rounded-lg px-3 py-2.5 transition-all duration-200 border"
                style={{
                  borderColor: isSel ? d.accent : hexA(d.accent, 0.25),
                  background: isSel ? hexA(d.accent, 0.14) : "rgba(255,255,255,0.03)",
                  boxShadow: isSel ? `0 0 12px ${hexA(d.accent, 0.3)}` : "none",
                }}
                aria-pressed={isSel}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="inline-block w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: d.accent }}
                  />
                  <span
                    className="text-[0.72rem] font-semibold leading-tight truncate"
                    style={{ color: isSel ? d.accent : "#e8dcc8" }}
                  >
                    {d.name[lang]}
                  </span>
                </div>
                <div className="text-[0.6rem] text-cream-300/50 leading-tight truncate">
                  {d.family[lang]} · {d.origin[lang]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── main content: radar + legend + bars ── */}
      <div className="glass rounded-2xl p-6 sm:p-8">

        {/* ── radar SVG ── */}
        <div className="flex justify-center mb-8">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            width={SVG_W}
            height={SVG_H}
            className="w-full max-w-[420px]"
            aria-label={lang === "zh" ? "饮品基因组雷达图" : "Drink Genome radar chart"}
          >
            {/* fine grid background */}
            <defs>
              <pattern id="grid-fine-dg" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width={SVG_W} height={SVG_H} fill="url(#grid-fine-dg)" rx="12" />

            {/* concentric rings */}
            {ringPaths.map((d, ri) => (
              <path
                key={ri}
                d={d}
                fill="none"
                stroke={ri === RING_COUNT - 1 ? "rgba(227,179,65,0.2)" : "rgba(255,255,255,0.07)"}
                strokeWidth={ri === RING_COUNT - 1 ? "1" : "0.75"}
              />
            ))}

            {/* ring fraction labels (25 50 75 100) */}
            {Array.from({ length: RING_COUNT }, (_, ri) => {
              const frac = (ri + 1) / RING_COUNT;
              const pct = Math.round(frac * 100);
              // place label just right of the top spoke
              const pt = spokePoint(0, frac);
              return (
                <text
                  key={ri}
                  x={(pt.x + 5).toFixed(2)}
                  y={(pt.y + 3).toFixed(2)}
                  fontSize="7"
                  fill="rgba(200,185,155,0.4)"
                  fontFamily="'Space Grotesk', monospace"
                >
                  {pct}
                </text>
              );
            })}

            {/* spokes */}
            {spokes.map((s, i) => (
              <line
                key={i}
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.75"
              />
            ))}

            {/* axis labels */}
            {GENOME_AXES.map((ax, i) => {
              const lp = labelPoint(i);
              const anchor = textAnchor(lp.x);
              const enName = ax.name.en;
              const zhName = ax.name.zh;
              return (
                <g key={ax.key}>
                  <text
                    x={lp.x.toFixed(2)}
                    y={(lp.y - 4).toFixed(2)}
                    textAnchor={anchor}
                    fontSize="8.5"
                    fontFamily="'Space Grotesk', sans-serif"
                    fontWeight="600"
                    fill="rgba(228,205,160,0.85)"
                    letterSpacing="0.03em"
                  >
                    {lang === "zh" ? zhName : enName}
                  </text>
                  {lang === "zh" && (
                    <text
                      x={lp.x.toFixed(2)}
                      y={(lp.y + 6).toFixed(2)}
                      textAnchor={anchor}
                      fontSize="7"
                      fontFamily="'Space Grotesk', sans-serif"
                      fill="rgba(200,185,155,0.45)"
                      letterSpacing="0.02em"
                    >
                      {enName}
                    </text>
                  )}
                </g>
              );
            })}

            {/* drink polygons — drawn back-to-front */}
            {selectedDrinks.map((drink) => {
              const pts = polygonPoints(drink);
              return (
                <g key={drink.key}>
                  <polygon
                    points={pts}
                    fill={hexA(drink.accent, 0.18)}
                    stroke={hexA(drink.accent, 0.9)}
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  {/* vertex dots */}
                  {GENOME_AXES.map((ax, i) => {
                    const v = drink.scores[ax.key] ?? 0;
                    const pt = spokePoint(i, v);
                    return (
                      <circle
                        key={ax.key}
                        cx={pt.x.toFixed(2)}
                        cy={pt.y.toFixed(2)}
                        r="3"
                        fill={drink.accent}
                        stroke={hexA(drink.accent, 0.4)}
                        strokeWidth="1"
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* center dot */}
            <circle cx={CX} cy={CY} r="3" fill="rgba(227,179,65,0.6)" />
          </svg>
        </div>

        {/* ── legend ── */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {selectedDrinks.map((d) => (
            <div key={d.key} className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 rounded-full flex-shrink-0 ring-1"
                style={{ background: d.accent, boxShadow: `0 0 6px ${hexA(d.accent, 0.5)}` }}
              />
              <span className="text-sm font-semibold" style={{ color: d.accent }}>
                {d.name[lang]}
              </span>
              <span className="text-xs text-cream-300/50">
                {d.family[lang]} · {d.origin[lang]}
              </span>
            </div>
          ))}
        </div>

        {/* ── per-axis bar table ── */}
        <div className="w-full max-w-2xl mx-auto">
          <p className="label-mono text-cream-300/50 text-[0.65rem] uppercase tracking-widest mb-4 text-center">
            <T v={{ en: "Axis breakdown", zh: "各轴拆解" }} />
          </p>
          <div className="space-y-2.5">
            {GENOME_AXES.map((ax) => (
              <div key={ax.key} className="grid grid-cols-[130px_1fr] items-center gap-3">
                {/* axis name */}
                <div className="text-right">
                  <span className="text-[0.72rem] text-cream-200 font-medium">
                    {ax.name[lang]}
                  </span>
                </div>
                {/* bar tracks */}
                <div className="flex flex-col gap-1">
                  {selectedDrinks.map((drink) => {
                    const score = drink.scores[ax.key] ?? 0;
                    const pct = Math.round(score * 100);
                    return (
                      <div key={drink.key} className="flex items-center gap-2">
                        <div
                          className="h-3 rounded-sm transition-all duration-500 flex-shrink-0"
                          style={{
                            width: `${Math.max(pct, 1)}%`,
                            background: `linear-gradient(90deg, ${hexA(drink.accent, 0.9)}, ${hexA(drink.accent, 0.55)})`,
                            boxShadow: pct > 10 ? `0 0 4px ${hexA(drink.accent, 0.35)}` : "none",
                            minWidth: pct === 0 ? "2px" : undefined,
                          }}
                        />
                        <span
                          className="tnum text-[0.6rem] tabular-nums text-right w-7 flex-shrink-0"
                          style={{ color: hexA(drink.accent, 0.85) }}
                        >
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── caption ── */}
      <p className="mt-6 text-center text-xs text-cream-300/45 leading-relaxed max-w-2xl mx-auto">
        <T
          v={{
            en: "This is the periodic table of what we drink. Whisky and water are near-opposites on almost every axis; green tea and kombucha are cousins — low sugar, shared acidity, shared mild carbonation, a common ferment ancestry.",
            zh: "这是我们所饮之物的元素周期表。威士忌与水在几乎每一条轴上都近乎相反；绿茶与康普茶则是近亲——低糖、共同的酸度、共同的温和碳酸、同源的发酵血统。",
          }}
        />
      </p>
    </section>
  );
}
