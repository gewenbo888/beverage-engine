"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { ATLAS_NODES } from "./content";

// ── Continent silhouette paths (equirectangular, normalised 0..1 x/y)
// Evocative shapes — antique-atlas aesthetic, not precise cartography.
const CONTINENTS = [
  // North America
  "M 0.095,0.13 C 0.10,0.10 0.18,0.08 0.24,0.10 L 0.26,0.16 C 0.28,0.21 0.26,0.28 0.22,0.34 L 0.19,0.42 C 0.17,0.46 0.13,0.47 0.11,0.44 L 0.09,0.38 C 0.07,0.30 0.08,0.19 0.095,0.13 Z",
  // South America
  "M 0.20,0.50 C 0.22,0.48 0.27,0.49 0.29,0.53 L 0.30,0.60 C 0.31,0.67 0.29,0.74 0.25,0.79 L 0.23,0.83 C 0.21,0.86 0.19,0.84 0.18,0.80 L 0.17,0.72 C 0.16,0.64 0.17,0.55 0.20,0.50 Z",
  // Europe
  "M 0.44,0.11 C 0.46,0.09 0.52,0.09 0.55,0.12 L 0.56,0.18 C 0.57,0.22 0.54,0.25 0.51,0.26 L 0.47,0.27 C 0.44,0.26 0.43,0.22 0.43,0.18 Z",
  // Africa
  "M 0.46,0.30 C 0.48,0.27 0.55,0.27 0.57,0.30 L 0.58,0.38 C 0.60,0.48 0.59,0.58 0.56,0.65 L 0.53,0.72 C 0.51,0.75 0.49,0.74 0.48,0.71 L 0.45,0.63 C 0.43,0.54 0.43,0.42 0.46,0.30 Z",
  // Asia
  "M 0.54,0.09 C 0.58,0.06 0.70,0.07 0.78,0.12 L 0.82,0.18 C 0.86,0.24 0.85,0.33 0.80,0.38 L 0.72,0.42 C 0.64,0.45 0.56,0.42 0.52,0.37 L 0.50,0.29 C 0.49,0.22 0.51,0.13 0.54,0.09 Z",
  // Australia
  "M 0.73,0.55 C 0.76,0.52 0.84,0.52 0.87,0.56 L 0.88,0.63 C 0.88,0.69 0.84,0.72 0.79,0.72 L 0.74,0.71 C 0.70,0.69 0.70,0.63 0.71,0.58 Z",
  // Greenland (small blob, top-left)
  "M 0.21,0.04 C 0.23,0.02 0.27,0.02 0.28,0.05 L 0.28,0.09 C 0.27,0.11 0.24,0.12 0.22,0.10 Z",
];

const W = 960;
const H = 500;

// Graticule grid: every 30° lat and lon
function buildGraticule() {
  const lines: string[] = [];
  // Longitude lines (vertical)
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = ((lon + 180) / 360) * W;
    lines.push(`M ${x.toFixed(2)},0 L ${x.toFixed(2)},${H}`);
  }
  // Latitude lines (horizontal)
  for (let lat = -90; lat <= 90; lat += 30) {
    const y = ((90 - lat) / 180) * H;
    lines.push(`M 0,${y.toFixed(2)} L ${W},${y.toFixed(2)}`);
  }
  return lines;
}

const GRATICULE_LINES = buildGraticule();

const FAMILY_COLORS: Record<string, string> = {
  tea:    "#4fa86b",
  coffee: "#c9863f",
  wine:   "#b23a5b",
  gold:   "#e3b341",
  water:  "#3aa8b8",
  cocoa:  "#8a5a3c",
};

const FAMILY_LABELS: Record<string, { en: string; zh: string }> = {
  tea:    { en: "Tea",        zh: "茶" },
  coffee: { en: "Coffee",     zh: "咖啡" },
  wine:   { en: "Wine",       zh: "葡萄酒" },
  gold:   { en: "Grain",      zh: "谷物" },
  water:  { en: "Water",      zh: "水" },
  cocoa:  { en: "Cocoa",      zh: "可可" },
};

// Safe hex-with-alpha: guards against NaN
function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(120,100,80,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,100,80,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

export default function BeverageAtlas() {
  const { lang } = useLang();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [activeFamily, setActiveFamily] = useState<string | null>(null);

  const families = Array.from(new Set(ATLAS_NODES.map((n) => n.family)));

  const selected = ATLAS_NODES.find((n) => n.key === selectedKey) ?? null;
  const hovered  = ATLAS_NODES.find((n) => n.key === hoveredKey) ?? null;
  const display  = hovered ?? selected;

  function isDimmed(key: string, family: string): boolean {
    if (!activeFamily) return false;
    return family !== activeFamily;
  }

  return (
    <section
      id="beverage-atlas"
      className="relative w-full max-w-6xl mx-auto px-4 py-16"
      aria-label="Beverage Atlas"
    >
      {/* ── Section header ── */}
      <div className="mb-10 text-center">
        <p className="label-mono text-gold-400 tracking-widest mb-3 uppercase text-xs">
          <T v={{ en: "World Atlas", zh: "世界地图" }} />
        </p>
        <h2 className="display text-3xl md:text-4xl text-cream-50 mb-4 leading-tight">
          <T v={{ en: "Drinks Are Geography You Can Taste", zh: "饮品是你可以品尝的地理" }} />
        </h2>
        <p className="text-cream-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed" style={{ opacity: 0.72 }}>
          <T v={{
            en: "The map of what the world drinks is a map of soil, trade and empire. Every cup holds a homeland.",
            zh: "世界饮什么的地图，是一张土壤、贸易与帝国的地图。每一杯都藏着一片故土。",
          }} />
        </p>
      </div>

      {/* ── Family filter chips ── */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        <button
          onClick={() => setActiveFamily(null)}
          className={`label-mono px-4 py-1.5 rounded-full text-xs border transition-all duration-200 ${
            activeFamily === null
              ? "border-gold-400 text-gold-300 bg-gold-500/10"
              : "border-cream-500/20 text-cream-300 hover:border-gold-500/40"
          }`}
        >
          <T v={{ en: "All", zh: "全部" }} />
        </button>
        {families.map((fam) => (
          <button
            key={fam}
            onClick={() => setActiveFamily(activeFamily === fam ? null : fam)}
            className="label-mono px-4 py-1.5 rounded-full text-xs border transition-all duration-200"
            style={{
              borderColor: activeFamily === fam ? FAMILY_COLORS[fam] : hexA(FAMILY_COLORS[fam] ?? "#888", 0.35),
              color: activeFamily === fam ? FAMILY_COLORS[fam] : "#c8b89a",
              background: activeFamily === fam ? hexA(FAMILY_COLORS[fam] ?? "#888", 0.15) : "transparent",
            }}
          >
            {FAMILY_LABELS[fam]?.[lang] ?? fam}
          </button>
        ))}
      </div>

      {/* ── World Map SVG ── */}
      <div
        className="glass rounded-2xl overflow-hidden relative"
        style={{ background: "rgba(10,7,5,0.92)", border: "1px solid rgba(227,179,65,0.10)" }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full block"
          role="img"
          aria-label="World map of beverage homelands"
          style={{ minHeight: 220 }}
        >
          {/* Ocean background */}
          <rect x="0" y="0" width={W} height={H} fill="#0a0705" />
          <rect
            x="0" y="0" width={W} height={H}
            fill="none"
            stroke="rgba(227,179,65,0.04)"
            strokeWidth="0"
          />

          {/* Subtle radial ocean gradient */}
          <defs>
            <radialGradient id="ocean-glow" cx="50%" cy="50%" r="60%">
              <stop offset="0%"   stopColor="#1a1008" stopOpacity="1" />
              <stop offset="100%" stopColor="#0a0705" stopOpacity="1" />
            </radialGradient>
            {/* Per-node glow filters */}
            <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="node-glow-lg" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="continent-blur">
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
          </defs>

          <rect x="0" y="0" width={W} height={H} fill="url(#ocean-glow)" />

          {/* Graticule grid — faint cartographic lines */}
          <g className="grid-map" opacity="0.18">
            {GRATICULE_LINES.map((d, i) => (
              <path
                key={i}
                d={d}
                stroke="#b89a60"
                strokeWidth="0.5"
                fill="none"
                strokeDasharray={i < 7 ? "3 6" : "2 5"}
              />
            ))}
          </g>

          {/* Continent silhouettes — soft warm blobs */}
          <g opacity="1">
            {CONTINENTS.map((d, i) => {
              // Scale normalised path to SVG space
              // The paths are already written in normalised coords; transform via scale
              return (
                <path
                  key={i}
                  d={d}
                  transform={`scale(${W},${H})`}
                  fill="#2a1f12"
                  stroke="#b89a60"
                  strokeWidth={0.5 / Math.min(W, H)}
                  strokeOpacity="0.30"
                  opacity="0.55"
                  filter="url(#continent-blur)"
                />
              );
            })}
          </g>

          {/* Equator line — more visible rule */}
          <line
            x1="0" y1={(H / 2).toFixed(2)}
            x2={W} y2={(H / 2).toFixed(2)}
            stroke="#b89a60"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            strokeDasharray="5 8"
          />

          {/* Tropic of Cancer / Capricorn */}
          {[23.5, -23.5].map((lat) => {
            const y = ((90 - lat) / 180) * H;
            return (
              <line
                key={lat}
                x1="0" y1={y.toFixed(2)}
                x2={W} y2={y.toFixed(2)}
                stroke="#b89a60"
                strokeWidth="0.5"
                strokeOpacity="0.13"
                strokeDasharray="3 9"
              />
            );
          })}

          {/* ── Atlas Nodes ── */}
          {ATLAS_NODES.map((node) => {
            const cx = +(node.x * W).toFixed(2);
            const cy = +(node.y * H).toFixed(2);
            const isSelected = selectedKey === node.key;
            const isHovered  = hoveredKey  === node.key;
            const dimmed = isDimmed(node.key, node.family);
            const prominent = isSelected || isHovered;
            const r = prominent ? 10 : 6.5;
            const glowR = prominent ? 20 : 13;
            const accent = node.accent;

            return (
              <g
                key={node.key}
                style={{ cursor: "pointer", opacity: dimmed ? 0.20 : 1, transition: "opacity 0.35s" }}
                onClick={() => setSelectedKey(isSelected ? null : node.key)}
                onMouseEnter={() => setHoveredKey(node.key)}
                onMouseLeave={() => setHoveredKey(null)}
                aria-label={node.drink[lang]}
                role="button"
              >
                {/* Outer glow halo */}
                <circle
                  cx={cx} cy={cy}
                  r={glowR.toFixed(2)}
                  fill={hexA(accent, prominent ? 0.18 : 0.08)}
                  className={prominent ? "" : "pulse"}
                />
                {/* Selection ring */}
                {isSelected && (
                  <circle
                    cx={cx} cy={cy}
                    r={(r + 6).toFixed(2)}
                    fill="none"
                    stroke={accent}
                    strokeWidth="1.5"
                    strokeOpacity="0.70"
                    strokeDasharray="4 3"
                  />
                )}
                {/* Core droplet */}
                <circle
                  cx={cx} cy={cy}
                  r={r.toFixed(2)}
                  fill={hexA(accent, prominent ? 0.90 : 0.70)}
                  stroke={accent}
                  strokeWidth={prominent ? "1.5" : "1"}
                  filter={prominent ? "url(#node-glow-lg)" : "url(#node-glow)"}
                />
                {/* Inner highlight */}
                <circle
                  cx={(cx - r * 0.25).toFixed(2)}
                  cy={(cy - r * 0.25).toFixed(2)}
                  r={(r * 0.32).toFixed(2)}
                  fill="rgba(255,245,220,0.55)"
                />
                {/* Label: show on hover/select or when family filtered in */}
                {(prominent || (activeFamily && node.family === activeFamily)) && (
                  <text
                    x={cx}
                    y={(cy - r - 5).toFixed(2)}
                    textAnchor="middle"
                    fontSize="9"
                    fill={accent}
                    fontFamily="'Space Grotesk', sans-serif"
                    fontWeight="600"
                    letterSpacing="0.04em"
                    style={{ pointerEvents: "none", userSelect: "none" }}
                  >
                    {node.drink[lang]}
                  </text>
                )}
              </g>
            );
          })}

          {/* Map border frame */}
          <rect
            x="1" y="1"
            width={W - 2} height={H - 2}
            fill="none"
            stroke="rgba(184,154,96,0.18)"
            strokeWidth="1"
          />
        </svg>

        {/* Legend overlay – bottom-left */}
        <div
          className="absolute bottom-3 left-4 flex flex-col gap-1"
          style={{ pointerEvents: "none" }}
        >
          {families.map((fam) => (
            <div key={fam} className="flex items-center gap-1.5">
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ background: FAMILY_COLORS[fam] ?? "#888" }}
              />
              <span
                className="label-mono text-cream-300"
                style={{ fontSize: "0.6rem", opacity: 0.65 }}
              >
                {FAMILY_LABELS[fam]?.[lang] ?? fam}
              </span>
            </div>
          ))}
        </div>

        {/* Compass rose – bottom-right */}
        <svg
          viewBox="0 0 36 36"
          className="absolute bottom-3 right-4 w-8 h-8 opacity-30"
          style={{ pointerEvents: "none" }}
        >
          <circle cx="18" cy="18" r="16" fill="none" stroke="#b89a60" strokeWidth="0.8" />
          <path d="M18,4 L20,16 L18,18 L16,16 Z" fill="#e3c880" />
          <path d="M18,32 L20,20 L18,18 L16,20 Z" fill="#7a6a50" />
          <path d="M4,18 L16,16 L18,18 L16,20 Z" fill="#7a6a50" />
          <path d="M32,18 L20,16 L18,18 L20,20 Z" fill="#7a6a50" />
          <text x="18" y="8" textAnchor="middle" fontSize="4.5" fill="#e3c880" fontFamily="sans-serif" fontWeight="700">N</text>
        </svg>
      </div>

      {/* ── Detail panel ── */}
      <div
        className="mt-6 vessel rounded-xl overflow-hidden transition-all duration-400 rise-in"
        style={{
          minHeight: 160,
          borderTop: display ? `3px solid ${display.accent}` : "3px solid rgba(184,154,96,0.15)",
          background: "rgba(15,10,6,0.94)",
          border: `1px solid rgba(184,154,96,0.12)`,
          borderTopColor: display ? display.accent : "rgba(184,154,96,0.15)",
          borderTopWidth: 3,
        }}
      >
        {display ? (
          <div className="p-6 md:p-8 grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start">
            {/* Left column: drink identity */}
            <div className="flex flex-col items-start gap-3 min-w-[180px]">
              {/* Accent swatch + family chip */}
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-3 h-3 rounded-full ring-2 ring-offset-1 ring-offset-transparent"
                  style={{ background: display.accent, boxShadow: `0 0 8px ${hexA(display.accent, 0.6)}` }}
                />
                <span
                  className="label-mono text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: hexA(display.accent, 0.12),
                    color: display.accent,
                    border: `1px solid ${hexA(display.accent, 0.30)}`,
                    fontSize: "0.6rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.10em",
                  }}
                >
                  {FAMILY_LABELS[display.family]?.[lang] ?? display.family}
                </span>
              </div>

              {/* Drink name – large */}
              <h3 className="display text-2xl md:text-3xl leading-tight" style={{ color: display.accent }}>
                <T v={display.drink} />
              </h3>

              {/* Place */}
              <div className="flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <circle cx="6" cy="5" r="2.5" stroke={display.accent} strokeWidth="1.2" fill="none" />
                  <path d="M6 7.5 C4 9 3 10 6 11.5 C9 10 8 9 6 7.5Z" fill={display.accent} opacity="0.7" />
                </svg>
                <span className="label-mono text-xs" style={{ color: "rgba(200,184,154,0.75)" }}>
                  <T v={display.place} />
                </span>
              </div>

              {/* Coordinates readout */}
              <div className="mono text-xs" style={{ color: "rgba(184,154,96,0.45)", fontSize: "0.6rem" }}>
                {(display.x * 360 - 180).toFixed(1)}°&thinsp;
                {display.x > 0.5 ? "E" : "W"}&ensp;
                {(90 - display.y * 180).toFixed(1)}°&thinsp;
                {display.y < 0.5 ? "N" : "S"}
              </div>
            </div>

            {/* Divider */}
            <div className="rule-liquid hidden md:block" style={{ width: 1, alignSelf: "stretch", background: `linear-gradient(to bottom, transparent, ${hexA(display.accent, 0.25)}, transparent)` }} />

            {/* Right column: note */}
            <div className="flex flex-col gap-2">
              <p className="label-mono text-xs uppercase tracking-widest mb-2" style={{ color: "rgba(184,154,96,0.5)", fontSize: "0.58rem" }}>
                <T v={{ en: "Museum Note", zh: "博物馆笺注" }} />
              </p>
              <p className="text-cream-200 text-sm leading-relaxed md:text-base" style={{ opacity: 0.80 }}>
                <T v={display.note} />
              </p>
            </div>
          </div>
        ) : (
          <div className="p-8 flex flex-col items-center justify-center gap-3 text-center" style={{ minHeight: 140 }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
              <circle cx="14" cy="14" r="12" stroke="rgba(184,154,96,0.25)" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="4" fill="rgba(184,154,96,0.18)" />
              <line x1="14" y1="2" x2="14" y2="8"  stroke="rgba(184,154,96,0.30)" strokeWidth="1" />
              <line x1="14" y1="20" x2="14" y2="26" stroke="rgba(184,154,96,0.30)" strokeWidth="1" />
              <line x1="2"  y1="14" x2="8"  y2="14" stroke="rgba(184,154,96,0.30)" strokeWidth="1" />
              <line x1="20" y1="14" x2="26" y2="14" stroke="rgba(184,154,96,0.30)" strokeWidth="1" />
            </svg>
            <p className="label-mono text-xs" style={{ color: "rgba(184,154,96,0.45)", letterSpacing: "0.08em" }}>
              <T v={{ en: "Select a node on the map to open its museum placard.", zh: "点击地图上的节点，打开其博物馆笺注。" }} />
            </p>
          </div>
        )}
      </div>

      {/* ── Atlas caption ── */}
      <div className="mt-8 flex items-start gap-4 px-1">
        <div className="rule-liquid shrink-0 mt-1" style={{ width: 32, height: 1, background: "linear-gradient(to right, rgba(184,154,96,0.6), transparent)" }} />
        <p
          className="text-cream-300 italic leading-relaxed"
          style={{ fontSize: "0.78rem", opacity: 0.60 }}
        >
          <T v={{
            en: "Drinks are geography you can taste. The map of what the world drinks is a map of soil, trade and empire — every cup a small geography lesson, every sip a journey across ten thousand years of human wanting.",
            zh: "饮品是你可以品尝的地理。世界饮什么的地图，是一张土壤、贸易与帝国的地图——每一杯都是一堂微小的地理课，每一口都是一段穿越一万年人类欲望的旅程。",
          }} />
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50%        { opacity: 0.90; transform: scale(1.12); }
        }
        .pulse {
          animation: pulse-ring 3.2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        @keyframes rise-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .rise-in {
          animation: rise-in 0.45s ease-out forwards;
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-3px); }
        }
        .drift {
          animation: drift 6s ease-in-out infinite;
        }
        .glass {
          backdrop-filter: blur(8px);
        }
        .vessel {
          box-shadow: 0 4px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(184,154,96,0.06);
        }
        .label-mono {
          font-family: 'Space Grotesk', 'JetBrains Mono', monospace;
        }
        .display {
          font-family: 'Fraunces', 'Cormorant Garamond', serif;
          font-weight: 600;
        }
        .mono {
          font-family: 'JetBrains Mono', 'Courier New', monospace;
        }
        .zh {
          font-family: 'Noto Serif SC', 'Source Han Serif CN', serif;
        }
        .rule-liquid {
          display: block;
        }
        .grid-map {}
        .lang-fade {
          animation: fadein 0.22s ease forwards;
        }
        @keyframes fadein {
          from { opacity: 0.3; } to { opacity: 1; }
        }
      `}} />
    </section>
  );
}
