"use client";

import { useState, useCallback } from "react";
import { useLang, T } from "./lang";
import { TEA_TYPES } from "./content";

// ── helpers ──────────────────────────────────────────────────────────────────

function hexA(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(80,60,40,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

function lerpHex(h1: string, h2: string, t: number): string {
  const r1 = parseInt(h1.slice(1, 3), 16);
  const g1 = parseInt(h1.slice(3, 5), 16);
  const b1 = parseInt(h1.slice(5, 7), 16);
  const r2 = parseInt(h2.slice(1, 3), 16);
  const g2 = parseInt(h2.slice(3, 5), 16);
  const b2 = parseInt(h2.slice(5, 7), 16);
  if ([r1, g1, b1, r2, g2, b2].some(isNaN)) return h1;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(r1 + (r2 - r1) * t);
  const g = clamp(g1 + (g2 - g1) * t);
  const b = clamp(b1 + (b2 - b1) * t);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function lerpColor(pct: number): { leaf: string; liquor: string } {
  if (TEA_TYPES.length === 0) return { leaf: "#4fa86b", liquor: "#c8e6a0" };
  const sorted = [...TEA_TYPES].sort((a, b) => a.oxidation - b.oxidation);
  if (pct <= sorted[0].oxidation) return { leaf: sorted[0].leaf, liquor: sorted[0].liquor };
  if (pct >= sorted[sorted.length - 1].oxidation) {
    const last = sorted[sorted.length - 1];
    return { leaf: last.leaf, liquor: last.liquor };
  }
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (pct >= a.oxidation && pct <= b.oxidation) {
      const span = b.oxidation - a.oxidation;
      const t = span === 0 ? 0 : (pct - a.oxidation) / span;
      return {
        leaf: lerpHex(a.leaf, b.leaf, t),
        liquor: lerpHex(a.liquor, b.liquor, t),
      };
    }
  }
  return { leaf: "#4fa86b", liquor: "#c8e6a0" };
}

function nearestType(pct: number): (typeof TEA_TYPES)[number] {
  let best = TEA_TYPES[0];
  let bestDist = Infinity;
  for (const t of TEA_TYPES) {
    const d = Math.abs(t.oxidation - pct);
    if (d < bestDist) { bestDist = d; best = t; }
  }
  return best;
}

// ── SVG components ────────────────────────────────────────────────────────────

function LeafSvg({ leafColor, liquorColor }: { leafColor: string; liquorColor: string }) {
  // Elegant tea leaf silhouette + teacup, all SVG, recoloring live
  const liqGlow = hexA(liquorColor, 0.35);
  const leafGlow = hexA(leafColor, 0.28);
  const leafDark = lerpHex(leafColor, "#1a0e08", 0.45);

  return (
    <svg
      viewBox="0 0 320 280"
      width="320"
      height="280"
      aria-hidden="true"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      <defs>
        <radialGradient id="toa-leaf-grad" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor={leafColor} stopOpacity="0.95" />
          <stop offset="60%" stopColor={lerpHex(leafColor, "#1a1008", 0.3)} stopOpacity="0.9" />
          <stop offset="100%" stopColor={leafDark} stopOpacity="0.85" />
        </radialGradient>
        <radialGradient id="toa-liquor-grad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={lerpHex(liquorColor, "#ffffff", 0.25)} stopOpacity="0.9" />
          <stop offset="55%" stopColor={liquorColor} stopOpacity="0.88" />
          <stop offset="100%" stopColor={lerpHex(liquorColor, "#1a0e08", 0.35)} stopOpacity="0.92" />
        </radialGradient>
        <filter id="toa-glow-leaf">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="toa-glow-cup">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="toa-cup-clip">
          <path d="M168,148 L179,228 Q196,242 224,242 Q252,242 269,228 L280,148 Z" />
        </clipPath>
      </defs>

      {/* ── ambient glow ── */}
      <ellipse cx="90.00" cy="110.00" rx="64.00" ry="52.00" fill={leafGlow} style={{ filter: "blur(22px)" }} />
      <ellipse cx="224.00" cy="200.00" rx="56.00" ry="40.00" fill={liqGlow} style={{ filter: "blur(20px)" }} />

      {/* ── TEA LEAF (left) ── */}
      {/* Main leaf body — organic ovoid path */}
      <path
        d="M90,44 C128,30 160,50 162,86 C164,118 138,148 108,158 C78,168 44,150 38,122 C28,86 52,58 90,44 Z"
        fill="url(#toa-leaf-grad)"
        stroke={hexA(leafDark, 0.6)}
        strokeWidth="1.20"
        filter="url(#toa-glow-leaf)"
      />
      {/* Leaf tip curl */}
      <path
        d="M162,86 C166,70 158,54 148,48"
        fill="none"
        stroke={hexA(leafColor, 0.5)}
        strokeWidth="1.00"
        strokeLinecap="round"
      />
      {/* Central vein */}
      <path
        d="M90,44 C94,80 98,118 108,158"
        fill="none"
        stroke={hexA(leafDark, 0.55)}
        strokeWidth="1.40"
        strokeLinecap="round"
      />
      {/* Side veins */}
      {[
        ["M100,72 C118,68 134,66 150,68", ""],
        ["M102,90 C120,88 138,90 154,96", ""],
        ["M104,108 C120,108 136,112 148,120", ""],
        ["M106,126 C120,128 132,132 140,140", ""],
        ["M80,80 C66,76 56,72 48,70", ""],
        ["M82,96 C68,96 56,96 46,94", ""],
        ["M84,112 C70,114 60,116 52,114", ""],
        ["M86,128 C74,132 64,136 58,136", ""],
      ].map(([d], i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={hexA(leafDark, 0.32)}
          strokeWidth="0.80"
          strokeLinecap="round"
        />
      ))}

      {/* ── TEACUP (right) ── */}
      {/* Cup body outline */}
      <path
        d="M168,148 L179,228 Q196,242 224,242 Q252,242 269,228 L280,148 Z"
        fill={hexA("#1a0e08", 0.72)}
        stroke={hexA(liquorColor, 0.38)}
        strokeWidth="1.50"
      />
      {/* Liquor fill */}
      <path
        d="M168,148 L179,228 Q196,242 224,242 Q252,242 269,228 L280,148 Z"
        fill="url(#toa-liquor-grad)"
        opacity="0.92"
        clipPath="url(#toa-cup-clip)"
      />
      {/* Liquor surface sheen */}
      <ellipse cx="224.00" cy="148.00" rx="56.00" ry="8.00" fill={lerpHex(liquorColor, "#ffffff", 0.3)} opacity="0.55" />
      {/* Cup rim */}
      <path
        d="M168,148 Q196,140 224,140 Q252,140 280,148"
        fill="none"
        stroke={hexA(liquorColor, 0.65)}
        strokeWidth="1.80"
        strokeLinecap="round"
      />
      {/* Handle */}
      <path
        d="M280,166 C304,166 308,192 304,204 C300,216 286,218 280,210"
        fill="none"
        stroke={hexA("#c8a87a", 0.6)}
        strokeWidth="2.20"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <ellipse cx="224.00" cy="244.00" rx="68.00" ry="10.00" fill={hexA("#c8a87a", 0.18)} stroke={hexA("#c8a87a", 0.28)} strokeWidth="1.00" />
      {/* Steam wisps */}
      <path d="M206,138 C208,128 204,120 207,110" fill="none" stroke={hexA(liquorColor, 0.3)} strokeWidth="1.20" strokeLinecap="round" />
      <path d="M224,136 C227,124 223,116 226,104" fill="none" stroke={hexA(liquorColor, 0.22)} strokeWidth="1.00" strokeLinecap="round" />
      <path d="M242,138 C245,128 241,120 244,110" fill="none" stroke={hexA(liquorColor, 0.3)} strokeWidth="1.20" strokeLinecap="round" />
    </svg>
  );
}

// ── main component ────────────────────────────────────────────────────────────

export default function TeaOxidation() {
  const { lang } = useLang();
  const sorted = [...TEA_TYPES].sort((a, b) => a.oxidation - b.oxidation);

  const [sliderPct, setSliderPct] = useState<number>(sorted[0]?.oxidation ?? 0);

  const active = nearestType(sliderPct);
  const { leaf: liveLeaf, liquor: liveLiquor } = lerpColor(sliderPct);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPct(parseFloat(e.target.value));
  }, []);

  const handleChip = useCallback((ox: number) => {
    setSliderPct(ox);
  }, []);

  const pctDisplay = Math.round(sliderPct * 100);

  // gradient stops for the slider track (green → amber → brown)
  const trackGradient =
    "linear-gradient(to right, #4fa86b 0%, #8fba5a 15%, #c8b450 35%, #c88a30 55%, #a05020 75%, #5c2010 90%, #2a0e08 100%)";

  return (
    <section
      style={{
        background: "#0a0705",
        color: "#e8dcc8",
        minHeight: "100vh",
        padding: "4rem 1.5rem 6rem",
        fontFamily: "var(--font-display, Georgia, serif)",
      }}
    >
      <div style={{ maxWidth: "72rem", margin: "0 auto" }}>

        {/* ── header ── */}
        <header style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            className="label-mono"
            style={{
              color: "#8a7a5a",
              letterSpacing: "0.18em",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            <T v={{ en: "Oxidation Spectrum", zh: "氧化光谱" }} />
          </p>
          <h2
            className="display"
            style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "1rem" }}
          >
            <T v={{ en: "The Spectrum of Tea", zh: "茶的氧化世界" }} />
          </h2>
          <p
            style={{
              maxWidth: "44rem",
              margin: "0 auto",
              color: "#a09070",
              fontSize: "0.95rem",
              lineHeight: 1.7,
            }}
          >
            {lang === "zh" ? (
              <span className="zh">
                绿茶、白茶、黄茶、乌龙、红茶、普洱——皆出自同一植物：山茶（<em>Camellia sinensis</em>）。
                差异不在叶片本身，而在采摘之后氧化的程度。
              </span>
            ) : (
              <>
                Green, white, yellow, oolong, black, pu-erh — all from one plant,{" "}
                <em>Camellia sinensis</em>. The difference is not the leaf, but how much
                it oxidizes after picking.
              </>
            )}
          </p>
        </header>

        {/* ── slider + visual row ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
            alignItems: "start",
            marginBottom: "3rem",
          }}
        >

          {/* SLIDER */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.6rem",
              }}
            >
              <span style={{ color: "#4fa86b", fontSize: "0.78rem", letterSpacing: "0.06em" }}>
                <T v={{ en: "0% — Heat-fixed (green)", zh: "0% — 杀青（绿）" }} />
              </span>
              <span
                className="tnum mono"
                style={{
                  fontSize: "1.1rem",
                  color: liveLeaf,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  transition: "color 0.25s ease",
                }}
              >
                {pctDisplay}%
              </span>
              <span style={{ color: "#5c2010", fontSize: "0.78rem", letterSpacing: "0.06em", textAlign: "right" }}>
                <T v={{ en: "100% — Fermented (pu-erh)", zh: "100% — 发酵（普洱）" }} />
              </span>
            </div>

            {/* custom-styled range input */}
            <div style={{ position: "relative", height: "2.5rem", display: "flex", alignItems: "center" }}>
              {/* gradient track backing */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: "6px",
                  borderRadius: "3px",
                  background: trackGradient,
                  pointerEvents: "none",
                  opacity: 0.85,
                }}
              />
              <input
                type="range"
                min={0}
                max={1}
                step={0.001}
                value={sliderPct}
                onChange={handleSlider}
                aria-label={lang === "zh" ? "氧化程度" : "Oxidation level"}
                style={{
                  width: "100%",
                  appearance: "none",
                  WebkitAppearance: "none",
                  background: "transparent",
                  cursor: "pointer",
                  outline: "none",
                  position: "relative",
                  zIndex: 1,
                  height: "2.5rem",
                }}
              />
            </div>

            {/* tick marks */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "0.25rem",
                paddingLeft: "1px",
                paddingRight: "1px",
              }}
            >
              {sorted.map((t) => (
                <div
                  key={t.key}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "3px",
                    cursor: "pointer",
                    opacity: active.key === t.key ? 1 : 0.45,
                    transition: "opacity 0.2s ease",
                  }}
                  onClick={() => handleChip(t.oxidation)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && handleChip(t.oxidation)}
                  aria-label={lang === "zh" ? t.name.zh : t.name.en}
                >
                  <div
                    style={{
                      width: "2px",
                      height: "8px",
                      background: t.leaf,
                      borderRadius: "1px",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.62rem",
                      color: t.leaf,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {Math.round(t.oxidation * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* VISUAL centerpiece */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <div
              className="glass"
              style={{
                borderRadius: "1.5rem",
                padding: "2rem 1.5rem 1.5rem",
                background: hexA("#1a1008", 0.6),
                border: `1px solid ${hexA(liveLeaf, 0.22)}`,
                transition: "border-color 0.4s ease",
                width: "100%",
                maxWidth: "380px",
              }}
            >
              <LeafSvg leafColor={liveLeaf} liquorColor={liveLiquor} />
              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.7rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: hexA(liveLeaf, 0.7),
                    borderBottom: `1px solid ${hexA(liveLeaf, 0.25)}`,
                    paddingBottom: "2px",
                    transition: "color 0.3s ease",
                  }}
                >
                  <T v={{ en: active.name.en, zh: active.name.zh }} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── TYPE CHIPS ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "0.75rem",
            marginBottom: "3rem",
          }}
        >
          {sorted.map((t) => {
            const isActive = active.key === t.key;
            return (
              <button
                key={t.key}
                onClick={() => handleChip(t.oxidation)}
                aria-pressed={isActive}
                style={{
                  background: isActive ? hexA(t.leaf, 0.18) : hexA("#1a1008", 0.5),
                  border: `1px solid ${isActive ? hexA(t.leaf, 0.55) : hexA("#c8a87a", 0.15)}`,
                  borderRadius: "0.75rem",
                  padding: "0.75rem 1rem",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.22s ease",
                  outline: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.35rem",
                }}
              >
                {/* swatch + name row */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: t.leaf,
                      flexShrink: 0,
                      boxShadow: isActive ? `0 0 6px ${hexA(t.leaf, 0.6)}` : "none",
                      transition: "box-shadow 0.22s ease",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? t.leaf : "#c8b898",
                      letterSpacing: "0.04em",
                      transition: "color 0.22s ease",
                    }}
                  >
                    {lang === "zh" ? (
                      t.name.zh
                    ) : (
                      t.name.en
                    )}
                  </span>
                </div>
                {/* oxidation bar */}
                <div
                  style={{
                    height: "3px",
                    borderRadius: "2px",
                    background: hexA("#1a0e08", 0.6),
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${Math.round(t.oxidation * 100)}%`,
                      background: t.leaf,
                      borderRadius: "2px",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
                <span
                  className="tnum mono"
                  style={{
                    fontSize: "0.68rem",
                    color: hexA(t.leaf, 0.65),
                    letterSpacing: "0.06em",
                  }}
                >
                  {Math.round(t.oxidation * 100)}%
                </span>
              </button>
            );
          })}
        </div>

        {/* ── DETAIL PANEL ── */}
        <div
          className="vessel"
          style={{
            background: hexA("#1a1008", 0.65),
            border: `1px solid ${hexA(active.leaf, 0.2)}`,
            borderRadius: "1.25rem",
            padding: "2rem 2.5rem",
            transition: "border-color 0.4s ease",
            marginBottom: "3rem",
          }}
        >
          {/* header row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "1rem 2rem",
              marginBottom: "1.5rem",
              borderBottom: `1px solid ${hexA(active.leaf, 0.14)}`,
              paddingBottom: "1.25rem",
            }}
          >
            <h3
              className="display"
              style={{ fontSize: "1.5rem", fontWeight: 700, color: active.leaf, margin: 0, transition: "color 0.3s ease" }}
            >
              {lang === "zh" ? (
                active.name.zh
              ) : (
                active.name.en
              )}
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              {/* leaf swatch */}
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: active.leaf,
                  boxShadow: `0 0 8px ${hexA(active.leaf, 0.5)}`,
                }}
              />
              <span style={{ color: "#8a7a5a", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                <T v={{ en: "Leaf", zh: "叶色" }} />
              </span>
              {/* liquor swatch */}
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: active.liquor,
                  boxShadow: `0 0 8px ${hexA(active.liquor, 0.45)}`,
                  marginLeft: "0.5rem",
                }}
              />
              <span style={{ color: "#8a7a5a", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                <T v={{ en: "Liquor", zh: "汤色" }} />
              </span>
              <span
                className="tnum mono"
                style={{ marginLeft: "1rem", fontSize: "1rem", color: hexA(active.leaf, 0.85), fontWeight: 600 }}
              >
                {Math.round(active.oxidation * 100)}%{" "}
                <T v={{ en: "oxidized", zh: "氧化" }} />
              </span>
            </div>
          </div>

          {/* two columns: notes + chem */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem 2.5rem",
            }}
          >
            <div>
              <p
                className="label-mono"
                style={{
                  color: "#8a7a5a",
                  fontSize: "0.65rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: "0.6rem",
                }}
              >
                <T v={{ en: "Tasting Notes", zh: "风味特征" }} />
              </p>
              <p style={{ color: "#d4c4a4", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
                <T v={{ en: active.notes.en, zh: active.notes.zh }} />
              </p>
            </div>
            <div>
              <p
                className="label-mono"
                style={{
                  color: "#8a7a5a",
                  fontSize: "0.65rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: "0.6rem",
                }}
              >
                <T v={{ en: "Chemistry", zh: "化学变化" }} />
              </p>
              <p style={{ color: "#d4c4a4", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
                <T v={{ en: active.chem.en, zh: active.chem.zh }} />
              </p>
            </div>
          </div>
        </div>

        {/* ── bilingual caption / rule ── */}
        <div
          style={{
            textAlign: "center",
            borderTop: `1px solid ${hexA("#c8a87a", 0.12)}`,
            paddingTop: "2rem",
          }}
        >
          <p
            style={{
              maxWidth: "38rem",
              margin: "0 auto",
              color: "#6a5a3a",
              fontSize: "0.82rem",
              lineHeight: 1.8,
              fontStyle: "italic",
            }}
          >
            {lang === "zh" ? (
              <span className="zh">
                六大茶类，同一根源。山茶的叶片离开枝头后，细胞中的多酚氧化酶遇氧活化，
                催化儿茶素氧化聚合，由翠绿渐转橙红，再至深褐。
                杀青以高温终止此过程，留住绿；任其自然则走向红与黑；普洱更经微生物后发酵，另辟幽深。
              </span>
            ) : (
              <>
                Six teas, one origin. When the leaf of <em>Camellia sinensis</em> is
                severed from the plant, its polyphenol oxidases activate on contact with
                oxygen, catalyzing the polymerization of catechins — turning the leaf from
                vivid green through amber to deep brown. Heat (kill-green) arrests the
                process; time and air complete it; microbes give pu-erh its singular depth.
              </>
            )}
          </p>
          <p
            className="mono"
            style={{
              marginTop: "1.25rem",
              color: "#4a3a28",
              fontSize: "0.68rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Camellia sinensis · <T v={{ en: "one leaf", zh: "同叶" }} /> ·{" "}
            <T v={{ en: "infinite expressions", zh: "万千化境" }} />
          </p>
        </div>

      </div>

      {/* ── scoped styles (range thumb + pulse anim) ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: ${liveLeaf};
          border: 3px solid #0a0705;
          box-shadow: 0 0 0 2px ${hexA(liveLeaf, 0.45)}, 0 0 12px ${hexA(liveLeaf, 0.35)};
          cursor: pointer;
          transition: background 0.25s ease, box-shadow 0.25s ease;
        }
        input[type=range]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: ${liveLeaf};
          border: 3px solid #0a0705;
          box-shadow: 0 0 0 2px ${hexA(liveLeaf, 0.45)};
          cursor: pointer;
          transition: background 0.25s ease;
        }
        input[type=range]::-webkit-slider-runnable-track {
          height: 6px;
          background: transparent;
        }
        input[type=range]::-moz-range-track {
          height: 6px;
          background: transparent;
          border-radius: 3px;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        @keyframes drift {
          0% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
          100% { transform: translateY(0); }
        }
        @keyframes rise-in {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pulse { animation: pulse 3s ease-in-out infinite; }
        .drift { animation: drift 5s ease-in-out infinite; }
        .rise-in { animation: rise-in 0.5s ease both; }
      `}} />
    </section>
  );
}
