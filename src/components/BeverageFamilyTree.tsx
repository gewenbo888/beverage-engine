"use client";

import { useState, useCallback } from "react";
import { useLang, T } from "./lang";
import { BEVERAGE_FAMILIES } from "./content";

/* ── helpers ─────────────────────────────────────────────────────────── */
function hexA(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,100,80,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

/* ── layout constants ────────────────────────────────────────────────── */
const W = 640;
const H = 420;
const ROOT_X = 88;
const ROOT_Y = H / 2;
const N = BEVERAGE_FAMILIES.length; // 6
const FAN_TOP = 52;
const FAN_BOT = H - 52;
const FAN_X = 510;

// Family node positions — evenly distributed in vertical band
const NODE_POSITIONS = BEVERAGE_FAMILIES.map((_, i) => ({
  x: FAN_X,
  y: FAN_TOP + ((FAN_BOT - FAN_TOP) / (N - 1)) * i,
}));

// Midpoint control points for bezier (offset toward x-center for gentle curve)
const MID_X = (ROOT_X + FAN_X) / 2;

/* ── icon paths (tiny) ───────────────────────────────────────────────── */
const DROP_PATH =
  "M0,-10 C4,-4 9,3 9,8 A9,9 0 1,1 -9,8 C-9,3 -4,-4 0,-10 Z";

/* ── sub-components ──────────────────────────────────────────────────── */
function RootNode() {
  return (
    <g transform={`translate(${ROOT_X.toFixed(2)},${ROOT_Y.toFixed(2)})`}>
      {/* glow */}
      <circle cx="0" cy="0" r="34" fill="rgba(229,179,65,0.07)" />
      <circle cx="0" cy="0" r="24" fill="rgba(229,179,65,0.13)" />
      {/* droplet */}
      <path d={DROP_PATH} fill="#c8a84a" opacity="0.9" />
      {/* label */}
      <text
        textAnchor="middle"
        dominantBaseline="middle"
        y="22"
        fontSize="9"
        fontFamily="'Space Grotesk', sans-serif"
        fill="#e8c87a"
        letterSpacing="0.06em"
      >
        BEVERAGE
      </text>
      <text
        textAnchor="middle"
        dominantBaseline="middle"
        y="33"
        fontSize="8"
        fontFamily="'Noto Serif SC', serif"
        fill="#c8a84a"
        opacity="0.8"
      >
        饮料
      </text>
    </g>
  );
}

interface BranchProps {
  index: number;
  accent: string;
  active: boolean;
}
function Branch({ index, accent, active }: BranchProps) {
  const { x: tx, y: ty } = NODE_POSITIONS[index];
  const sx = ROOT_X;
  const sy = ROOT_Y;
  const d = `M${sx.toFixed(2)},${sy.toFixed(2)} C${MID_X.toFixed(2)},${sy.toFixed(2)} ${MID_X.toFixed(2)},${ty.toFixed(2)} ${tx.toFixed(2)},${ty.toFixed(2)}`;
  return (
    <>
      {/* base branch */}
      <path
        d={d}
        fill="none"
        stroke={hexA(accent, active ? 0.55 : 0.18)}
        strokeWidth={(active ? 2.4 : 1.2).toFixed(2)}
        strokeLinecap="round"
        style={{ transition: "stroke 0.35s, stroke-width 0.35s, stroke-opacity 0.35s" }}
      />
      {/* animated flow dashes */}
      {active && (
        <path
          d={d}
          fill="none"
          stroke={hexA(accent, 0.85)}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="6 18"
          strokeDashoffset="0"
          style={{ animation: "flowDash 1.4s linear infinite" }}
        />
      )}
    </>
  );
}

interface FamilyNodeProps {
  index: number;
  selected: boolean;
  onSelect: (i: number) => void;
}
function FamilyNodeSvg({ index, selected, onSelect }: FamilyNodeProps) {
  const { lang } = useLang();
  const fam = BEVERAGE_FAMILIES[index];
  const { x, y } = NODE_POSITIONS[index];
  const accent = fam.accent;
  const label = fam.name[lang];
  const isZh = lang === "zh";

  return (
    <g
      transform={`translate(${x.toFixed(2)},${y.toFixed(2)})`}
      style={{ cursor: "pointer" }}
      onClick={() => onSelect(index)}
      role="button"
      aria-pressed={selected}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(index)}
    >
      {/* glow when selected */}
      {selected && (
        <ellipse cx="0" cy="0" rx="62" ry="18" fill={hexA(accent, 0.12)} />
      )}
      {/* pill background */}
      <rect
        x="-58"
        y="-13"
        width="116"
        height="26"
        rx="13"
        ry="13"
        fill={selected ? hexA(accent, 0.22) : "rgba(20,14,8,0.6)"}
        stroke={accent}
        strokeWidth={selected ? "1.6" : "0.7"}
        strokeOpacity={selected ? 1 : 0.45}
        style={{ transition: "all 0.3s" }}
      />
      {/* accent left tab */}
      <rect
        x="-58"
        y="-13"
        width="6"
        height="26"
        rx="3"
        fill={accent}
        opacity={selected ? 0.9 : 0.4}
        style={{ transition: "opacity 0.3s" }}
      />
      {/* label */}
      <text
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={isZh ? "9.5" : "8.5"}
        fontFamily={isZh ? "'Noto Serif SC', serif" : "'Space Grotesk', sans-serif"}
        fill={selected ? accent : hexA(accent, 0.75)}
        letterSpacing={isZh ? "0.04em" : "0.05em"}
        style={{ transition: "fill 0.3s", userSelect: "none" }}
      >
        {label}
      </text>
    </g>
  );
}

/* ── main component ──────────────────────────────────────────────────── */
export default function BeverageFamilyTree() {
  const { lang } = useLang();
  const [selected, setSelected] = useState(0);

  const handleSelect = useCallback((i: number) => setSelected(i), []);

  const fam = BEVERAGE_FAMILIES[selected];

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-16"
      aria-label="Beverage taxonomy"
    >
      {/* ── header ── */}
      <header className="mb-10 text-center">
        <p className="label-mono text-gold-500 tracking-widest mb-3 text-xs">
          I — TAXONOMY
        </p>
        <h2 className="display text-3xl md:text-4xl text-cream-100 mb-3 leading-tight">
          <T v={{ en: "The Family Tree of Drinks", zh: "饮品的分类树" }} />
        </h2>
        <p className="text-cream-300 text-sm max-w-xl mx-auto leading-relaxed opacity-80">
          <T
            v={{
              en: "Almost everything we choose to drink is more than hydration — a beverage is water carrying a chosen chemistry and a chosen meaning.",
              zh: "几乎我们所选择去喝的一切，都不止补水——饮料是水，承载着被选择的化学，与被选择的意义。",
            }}
          />
        </p>
      </header>

      {/* ── tree + detail layout ── */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* ── SVG tree ── */}
        <div className="w-full lg:w-[56%] flex-shrink-0">
          <div
            className="glass rounded-2xl overflow-hidden"
            style={{ background: "rgba(10,7,5,0.72)", border: "1px solid rgba(200,168,74,0.12)" }}
          >
            {/* Inline keyframe for animated flow */}
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes flowDash {
                to { stroke-dashoffset: -24; }
              }
              @keyframes riseIn {
                from { opacity: 0; transform: translateY(8px); }
                to   { opacity: 1; transform: translateY(0); }
              }
              @keyframes pulse {
                0%, 100% { opacity: 0.55; }
                50%       { opacity: 1; }
              }
            `}} />

            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              aria-label="Beverage family tree diagram"
              style={{ display: "block" }}
            >
              {/* subtle grid */}
              <defs>
                <pattern id="bft-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M32,0 L0,0 0,32" fill="none" stroke="rgba(200,168,74,0.04)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="url(#bft-grid)" />

              {/* vertical rule on the right fan end */}
              <line
                x1={(FAN_X - 72).toFixed(2)}
                y1={FAN_TOP.toFixed(2)}
                x2={(FAN_X - 72).toFixed(2)}
                y2={FAN_BOT.toFixed(2)}
                stroke="rgba(200,168,74,0.08)"
                strokeWidth="0.5"
                strokeDasharray="4 8"
              />

              {/* caption: "water + decision = beverage" */}
              <text
                x={(ROOT_X + 14).toFixed(2)}
                y={(ROOT_Y + 55).toFixed(2)}
                textAnchor="middle"
                fontSize="7"
                fontFamily="'Space Grotesk', sans-serif"
                fill="rgba(200,168,74,0.4)"
                letterSpacing="0.08em"
              >
                WATER + DECISION
              </text>

              {/* branches (behind nodes) */}
              {BEVERAGE_FAMILIES.map((fam, i) => (
                <Branch
                  key={fam.key}
                  index={i}
                  accent={fam.accent}
                  active={i === selected}
                />
              ))}

              {/* root */}
              <RootNode />

              {/* family nodes */}
              {BEVERAGE_FAMILIES.map((_, i) => (
                <FamilyNodeSvg
                  key={BEVERAGE_FAMILIES[i].key}
                  index={i}
                  selected={i === selected}
                  onSelect={handleSelect}
                />
              ))}

              {/* pulse dot on selected branch endpoint */}
              <circle
                cx={NODE_POSITIONS[selected].x.toFixed(2)}
                cy={NODE_POSITIONS[selected].y.toFixed(2)}
                r="3"
                fill={fam.accent}
                opacity="0.9"
                style={{ animation: "pulse 1.6s ease-in-out infinite" }}
              />
            </svg>
          </div>

          {/* family selector chips (mobile-friendly fallback) */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center lg:hidden">
            {BEVERAGE_FAMILIES.map((f, i) => (
              <button
                key={f.key}
                onClick={() => handleSelect(i)}
                style={{
                  borderColor: hexA(f.accent, i === selected ? 0.9 : 0.35),
                  color: i === selected ? f.accent : hexA(f.accent, 0.65),
                  background: i === selected ? hexA(f.accent, 0.14) : "transparent",
                }}
                className="px-3 py-1 rounded-full text-xs border transition-all duration-300 label-mono"
              >
                {f.name[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* ── detail panel ── */}
        <div className="w-full lg:flex-1 min-w-0">
          <DetailPanel fam={fam} selected={selected} />
        </div>
      </div>

      {/* ── bottom caption ── */}
      <footer className="mt-12 text-center">
        <div
          className="rule-liquid mx-auto mb-6"
          style={{ width: "80px", height: "1px", background: "linear-gradient(to right, transparent, rgba(200,168,74,0.4), transparent)" }}
        />
        <p className="label-mono text-xs text-cream-500 opacity-50 tracking-widest">
          <T
            v={{
              en: "6 families · the entire kingdom of drinks",
              zh: "6 个家族 · 饮品王国的全貌",
            }}
          />
        </p>
      </footer>
    </section>
  );
}

/* ── detail panel ────────────────────────────────────────────────────── */
interface FamilyNode {
  key: string;
  name: { en: string; zh: string };
  gloss: { en: string; zh: string };
  members: { en: string; zh: string };
  accent: string;
}

const FAMILY_IDEA: Record<string, { en: string; zh: string }> = {
  water:       { en: "Water is the baseline. Every other drink is water that had something done to it.", zh: "水是基线。每一种其他饮品，都是被做了什么的水。" },
  infused:     { en: "Steep a plant in water, and the water becomes the plant's biography.", zh: "把一种植物浸入水中，水便成了那植物的传记。" },
  fermented:   { en: "Give sugar to microbes and wait — they return it as alcohol, acid and complexity.", zh: "把糖交给微生物，然后等待——它们以酒精、酸与复杂度归还。" },
  distilled:   { en: "Heat drives off the water, leaving the alcohol that yeast made — concentrated, potent, preserved.", zh: "热驱散水，留下酵母所造的酒精——被浓缩、被赋力、被保存。" },
  stimulant:   { en: "A molecule that fits the brain's fatigue receptor like a key in a lock — the drink as borrowed alertness.", zh: "一个恰好嵌入大脑疲劳受体的分子——饮品作为被借来的清醒。" },
  nutritional: { en: "Liquid as cargo: calories, protein, live cultures or electrolytes, delivered by the glass.", zh: "液体作为货物：热量、蛋白、活菌或电解质，一杯杯递送。" },
};

const FAMILY_ICON: Record<string, string> = {
  water:       "◉",
  infused:     "◈",
  fermented:   "⟁",
  distilled:   "△",
  stimulant:   "◬",
  nutritional: "◎",
};

function DetailPanel({ fam, selected }: { fam: FamilyNode; selected: number }) {
  const { lang } = useLang();
  const idea = FAMILY_IDEA[fam.key] ?? { en: "", zh: "" };
  const icon = FAMILY_ICON[fam.key] ?? "●";

  return (
    <div
      key={fam.key}
      className="vessel rounded-2xl overflow-hidden"
      style={{
        background: "rgba(10,7,5,0.76)",
        border: `1px solid ${hexA(fam.accent, 0.28)}`,
        boxShadow: `0 0 40px ${hexA(fam.accent, 0.06)}`,
        animation: "riseIn 0.38s ease both",
      }}
    >
      {/* accent bar */}
      <div
        style={{
          height: "3px",
          background: `linear-gradient(to right, ${fam.accent}, ${hexA(fam.accent, 0.2)})`,
        }}
      />

      <div className="p-6 md:p-8">
        {/* family number + icon */}
        <div className="flex items-center gap-3 mb-5">
          <span
            className="label-mono text-[0.65rem] tracking-widest opacity-45"
            style={{ color: fam.accent }}
          >
            0{selected + 1} / 06
          </span>
          <span style={{ color: fam.accent, fontSize: "1.1rem", opacity: 0.8 }}>{icon}</span>
          <div
            className="flex-1 h-px"
            style={{ background: `linear-gradient(to right, ${hexA(fam.accent, 0.35)}, transparent)` }}
          />
        </div>

        {/* family name */}
        <h3
          className="display text-2xl md:text-3xl mb-1 leading-tight"
          style={{ color: fam.accent }}
        >
          <T v={fam.name} />
        </h3>

        {/* gloss */}
        <p className="text-cream-200 text-sm md:text-base leading-relaxed mt-3 mb-5 opacity-85">
          <T v={fam.gloss} />
        </p>

        {/* core idea */}
        <div
          className="rounded-xl p-4 mb-5"
          style={{ background: hexA(fam.accent, 0.07), border: `1px solid ${hexA(fam.accent, 0.15)}` }}
        >
          <p className="label-mono text-[0.62rem] tracking-widest mb-2 opacity-55" style={{ color: fam.accent }}>
            {lang === "zh" ? "核心逻辑" : "CORE IDEA"}
          </p>
          <p
            className={`text-sm leading-relaxed ${lang === "zh" ? "zh" : ""}`}
            style={{ color: hexA(fam.accent, 0.9) }}
          >
            {idea[lang]}
          </p>
        </div>

        {/* members */}
        <div>
          <p className="label-mono text-[0.62rem] tracking-widest mb-2 opacity-45" style={{ color: fam.accent }}>
            {lang === "zh" ? "例子" : "EXAMPLES"}
          </p>
          <div className="flex flex-wrap gap-2">
            {fam.members[lang].split(lang === "zh" ? " · " : " · ").map((m, i) => (
              <span
                key={i}
                className="label-mono text-xs px-2 py-1 rounded-md"
                style={{
                  background: hexA(fam.accent, 0.1),
                  color: hexA(fam.accent, 0.82),
                  border: `1px solid ${hexA(fam.accent, 0.2)}`,
                }}
              >
                {m.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
