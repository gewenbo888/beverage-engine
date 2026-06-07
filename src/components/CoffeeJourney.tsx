"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { COFFEE_ORIGINS, ROAST_LEVELS, BREW_METHODS } from "./content";

// ── helpers ────────────────────────────────────────────────────────────────

function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(120,80,40,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,80,40,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

function lerpHex(a: string, b: string, t: number): string {
  const parse = (h: string) => {
    const c = h.replace("#", "");
    return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
  };
  const [ar, ag, ab] = parse(a);
  const [br, bg, bb] = parse(b);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bv = Math.round(ab + (bb - ab) * t);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bv.toString(16).padStart(2, "0")}`;
}

// ── CoffeeBean SVG ─────────────────────────────────────────────────────────

function CoffeeBean({ color, size = 72 }: { color: string; size?: number }) {
  const w = size;
  const h = size * 1.4;
  const cx = (w / 2).toFixed(2);
  const cy = (h / 2).toFixed(2);
  const rx = (w * 0.42).toFixed(2);
  const ry = (h * 0.46).toFixed(2);
  // center crease: a curved path down the middle
  const crease = `M ${cx} ${(h * 0.14).toFixed(2)} C ${(w * 0.35).toFixed(2)} ${(h * 0.35).toFixed(2)} ${(w * 0.65).toFixed(2)} ${(h * 0.65).toFixed(2)} ${cx} ${(h * 0.86).toFixed(2)}`;
  const shadow = hexA(color, 0.35);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <defs>
        <radialGradient id="bean-shine" cx="38%" cy="30%" r="62%">
          <stop offset="0%" stopColor={hexA("#ffffff", 0.18)} />
          <stop offset="100%" stopColor={hexA("#000000", 0.22)} />
        </radialGradient>
        <filter id="bean-shadow">
          <feDropShadow dx="1" dy="2" stdDeviation="3" floodColor={shadow} />
        </filter>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} filter="url(#bean-shadow)" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#bean-shine)" />
      <path d={crease} fill="none" stroke={hexA("#000000", 0.28)} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// ── Cup SVG ────────────────────────────────────────────────────────────────

type BrewKey = "espresso" | "pour-over" | "french-press" | "cold-brew";

function CupVessel({ brewKey, roastColor }: { brewKey: BrewKey; roastColor: string }) {
  const fill = roastColor;
  const fillLight = lerpHex(roastColor, "#f5e4c8", 0.32);
  const crema = lerpHex(roastColor, "#e8c06a", 0.55);

  if (brewKey === "espresso") {
    // small demitasse
    return (
      <svg width="72" height="80" viewBox="0 0 72 80" aria-hidden>
        <defs>
          <linearGradient id="cup-esp" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={hexA("#ffffff", 0.12)} />
            <stop offset="100%" stopColor={hexA("#000000", 0.08)} />
          </linearGradient>
        </defs>
        {/* saucer */}
        <ellipse cx="36" cy="74" rx="30" ry="5" fill={hexA("#8a6640", 0.35)} />
        {/* cup body */}
        <path d="M 14 40 L 18 68 Q 36 72 54 68 L 58 40 Z" fill={fill} />
        <path d="M 14 40 L 18 68 Q 36 72 54 68 L 58 40 Z" fill="url(#cup-esp)" />
        {/* crema top */}
        <ellipse cx="36" cy="40" rx="22" ry="5" fill={crema} />
        {/* cup rim */}
        <ellipse cx="36" cy="40" rx="22" ry="5" fill="none" stroke={hexA("#ffffff", 0.15)} strokeWidth="1.5" />
        {/* handle */}
        <path d="M 56 48 Q 68 48 68 56 Q 68 64 56 64" fill="none" stroke={hexA("#8a6640", 0.7)} strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (brewKey === "pour-over") {
    // tall clear dripper cone + mug
    return (
      <svg width="72" height="96" viewBox="0 0 72 96" aria-hidden>
        {/* cone dripper */}
        <path d="M 16 8 L 26 40 L 46 40 L 56 8 Z" fill={hexA("#c9a97a", 0.18)} stroke={hexA("#c9a97a", 0.45)} strokeWidth="1.5" />
        <path d="M 26 38 L 34 52 L 38 52 L 46 38 Z" fill={fillLight} />
        {/* mug */}
        <path d="M 18 52 L 20 84 Q 36 88 52 84 L 54 52 Z" fill={fill} />
        <path d="M 18 52 L 54 52" stroke={hexA("#ffffff", 0.12)} strokeWidth="1.5" />
        {/* liquid surface */}
        <ellipse cx="36" cy="52" rx="18" ry="4" fill={fillLight} />
        {/* handle */}
        <path d="M 52 60 Q 64 60 64 70 Q 64 80 52 80" fill="none" stroke={hexA("#8a6640", 0.65)} strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (brewKey === "french-press") {
    // cylindrical press
    return (
      <svg width="72" height="96" viewBox="0 0 72 96" aria-hidden>
        {/* glass cylinder */}
        <rect x="18" y="16" width="36" height="68" rx="4" fill={hexA("#c9a97a", 0.12)} stroke={hexA("#c9a97a", 0.4)} strokeWidth="1.5" />
        {/* coffee fill */}
        <rect x="19.5" y="44" width="33" height="39" rx="2" fill={fill} />
        {/* plunger rod */}
        <rect x="34" y="6" width="4" height="38" rx="2" fill={hexA("#8a6640", 0.8)} />
        {/* plunger disc */}
        <rect x="20" y="42" width="32" height="5" rx="2.5" fill={hexA("#6a4e2a", 0.9)} />
        {/* liquid surface sheen */}
        <ellipse cx="36" cy="44" rx="16.5" ry="3" fill={fillLight} />
        {/* top knob */}
        <rect x="32" y="3" width="8" height="6" rx="3" fill={hexA("#8a6640", 0.9)} />
        {/* base */}
        <rect x="14" y="82" width="44" height="6" rx="3" fill={hexA("#8a6640", 0.5)} />
      </svg>
    );
  }

  // cold-brew: tall mason-jar style
  return (
    <svg width="72" height="96" viewBox="0 0 72 96" aria-hidden>
      {/* jar */}
      <path d="M 20 20 L 16 80 Q 36 88 56 80 L 52 20 Z" fill={hexA("#c9a97a", 0.10)} stroke={hexA("#c9a97a", 0.38)} strokeWidth="1.5" />
      {/* cold brew fill (lighter, iced) */}
      <path d="M 20 42 L 17 80 Q 36 87 55 80 L 52 42 Z" fill={lerpHex(fill, "#3a2510", 0.18)} />
      {/* ice cubes */}
      {[
        { x: 24, y: 50 }, { x: 38, y: 46 }, { x: 30, y: 60 }, { x: 44, y: 58 },
      ].map((ic, i) => (
        <rect key={i} x={ic.x} y={ic.y} width="10" height="10" rx="2"
          fill={hexA("#cce8f0", 0.55)} stroke={hexA("#ffffff", 0.3)} strokeWidth="1" />
      ))}
      {/* lid rim */}
      <rect x="18" y="16" width="36" height="7" rx="3" fill={hexA("#8a6640", 0.6)} />
      {/* surface */}
      <ellipse cx="36" cy="43" rx="16" ry="3.5" fill={lerpHex(fill, "#a8d8ea", 0.3)} />
    </svg>
  );
}

// ── Flow Arrow ─────────────────────────────────────────────────────────────

function FlowArrow({ accent }: { accent: string }) {
  return (
    <div className="hidden md:flex items-center justify-center w-10 shrink-0">
      <svg width="36" height="24" viewBox="0 0 36 24" aria-hidden>
        <line x1="2" y1="12" x2="26" y2="12" stroke={hexA(accent, 0.55)} strokeWidth="2" strokeDasharray="4 3" />
        <polyline points="22,6 30,12 22,18" fill="none" stroke={hexA(accent, 0.75)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="4" cy="12" r="3" fill={hexA(accent, 0.45)} />
      </svg>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────

export default function CoffeeJourney() {
  const { lang } = useLang();

  const [originKey, setOriginKey] = useState<string>("ethiopia");
  const [roastKey, setRoastKey] = useState<string>("medium");
  const [brewKey, setBrewKey] = useState<BrewKey>("espresso");

  const origin = COFFEE_ORIGINS.find((o) => o.key === originKey) ?? COFFEE_ORIGINS[0];
  const roast = ROAST_LEVELS.find((r) => r.key === roastKey) ?? ROAST_LEVELS[1];
  const brew = BREW_METHODS.find((b) => b.key === brewKey) ?? BREW_METHODS[0];

  const roastColor = roast.color;

  const resultLabel = lang === "zh"
    ? `${origin.name.zh}・${roast.name.zh}烘焙・${brew.name.zh}`
    : `${origin.name.en} · ${roast.name.en} Roast · ${brew.name.en}`;

  const resultGloss = lang === "zh"
    ? `${origin.profile.zh}，经${roast.name.zh}烘焙后豆芯呈${roast.gloss.zh}，以${brew.name.zh}萃取——${brew.gloss.zh}`
    : `${origin.profile.en}. After ${roast.name.en.toLowerCase()} roasting the bean reads ${roast.gloss.en}, brewed ${brew.name.en.toLowerCase()} — ${brew.gloss.en}`;

  return (
    <section className="coffee-journey" style={{ background: "#0a0705", minHeight: "100vh", padding: "0 1rem 4rem" }}>

      {/* ── Header ── */}
      <div style={{ maxWidth: "72rem", margin: "0 auto", paddingTop: "3.5rem", paddingBottom: "2rem", textAlign: "center" }}>
        <p className="label-mono" style={{ color: "#c9863f", letterSpacing: "0.18em", marginBottom: "0.75rem", fontSize: "0.72rem" }}>
          <T v={{ en: "ORIGIN · ROAST · BREW", zh: "产地 · 烘焙 · 冲煮" }} />
        </p>
        <h2 className="display" style={{ color: "#f5e4c8", fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "1rem" }}>
          <T v={{ en: "The Coffee Journey", zh: "咖啡之旅" }} />
        </h2>
        <p style={{ color: "#9a8070", maxWidth: "44rem", margin: "0 auto", lineHeight: 1.7, fontSize: "0.95rem" }} className={lang === "zh" ? "zh" : ""}>
          <T v={{
            en: "From cherry to cup, coffee is agriculture, chemistry and culture compressed into the most ritualized stimulant on Earth.",
            zh: "从果实到杯中，咖啡是农业、化学与文化的凝缩——地球上仪式感最强的兴奋剂。"
          }} />
        </p>
        <div className="rule-liquid" style={{ margin: "1.75rem auto 0", width: "4rem", height: "2px", background: `linear-gradient(90deg, transparent, #c9863f, transparent)` }} />
      </div>

      {/* ── Pipeline ── */}
      <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
        <div style={{
          display: "flex",
          flexDirection: "row" as const,
          gap: "0.5rem",
          alignItems: "stretch",
          flexWrap: "wrap" as const,
        }}>

          {/* STAGE 1 — ORIGIN */}
          <div className="glass" style={stageStyle(origin.accent)}>
            <p className="label-mono" style={{ color: origin.accent, fontSize: "0.68rem", letterSpacing: "0.15em", marginBottom: "0.9rem" }}>
              01 / <T v={{ en: "ORIGIN", zh: "产地" }} />
            </p>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem", marginBottom: "1.1rem" }}>
              {COFFEE_ORIGINS.map((o) => (
                <button key={o.key}
                  onClick={() => setOriginKey(o.key)}
                  className={lang === "zh" ? "zh" : ""}
                  style={chipStyle(originKey === o.key, o.accent)}>
                  <T v={o.name} />
                </button>
              ))}
            </div>
            <div style={{ borderTop: `1px solid ${hexA(origin.accent, 0.18)}`, paddingTop: "0.85rem" }}>
              <p className="label-mono" style={{ color: hexA(origin.accent, 0.55), fontSize: "0.65rem", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
                <T v={{ en: "FLAVOR PROFILE", zh: "风味轮廓" }} />
              </p>
              <p style={{ color: "#e8d8c0", fontSize: "0.88rem", lineHeight: 1.65 }} className={lang === "zh" ? "zh" : ""}>
                <T v={origin.profile} />
              </p>
            </div>
          </div>

          <FlowArrow accent="#c9863f" />

          {/* STAGE 2 — ROAST */}
          <div className="glass" style={stageStyle(roastColor)}>
            <p className="label-mono" style={{ color: roastColor, fontSize: "0.68rem", letterSpacing: "0.15em", marginBottom: "0.9rem" }}>
              02 / <T v={{ en: "ROAST", zh: "烘焙" }} />
            </p>

            {/* bean visual */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }} className="rise-in">
              <CoffeeBean color={roastColor} size={60} />
            </div>

            {/* roast level buttons */}
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.1rem" }}>
              {ROAST_LEVELS.map((r) => (
                <button key={r.key}
                  onClick={() => setRoastKey(r.key)}
                  className={lang === "zh" ? "zh" : ""}
                  style={chipStyle(roastKey === r.key, r.color)}>
                  <T v={r.name} />
                </button>
              ))}
            </div>

            {/* roast level bar */}
            <div style={{ position: "relative" as const, height: "6px", borderRadius: "3px", background: hexA("#8a6640", 0.25), marginBottom: "1rem" }}>
              <div style={{
                position: "absolute" as const, left: 0, top: 0, height: "100%",
                width: `${roast.level * 100}%`,
                borderRadius: "3px",
                background: `linear-gradient(90deg, #c9863f44, ${roastColor})`,
                transition: "width 0.5s ease",
              }} />
            </div>

            <div style={{ borderTop: `1px solid ${hexA(roastColor, 0.18)}`, paddingTop: "0.85rem" }}>
              <p className="label-mono" style={{ color: hexA(roastColor, 0.55), fontSize: "0.65rem", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
                <T v={{ en: "ROAST CHARACTER", zh: "烘焙风格" }} />
              </p>
              <p style={{ color: "#e8d8c0", fontSize: "0.88rem", lineHeight: 1.65 }} className={lang === "zh" ? "zh" : ""}>
                <T v={roast.gloss} />
              </p>
            </div>
          </div>

          <FlowArrow accent="#c9863f" />

          {/* STAGE 3 — BREW */}
          <div className="glass" style={stageStyle(brew.accent)}>
            <p className="label-mono" style={{ color: brew.accent, fontSize: "0.68rem", letterSpacing: "0.15em", marginBottom: "0.9rem" }}>
              03 / <T v={{ en: "BREW", zh: "冲煮" }} />
            </p>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem", marginBottom: "1.1rem" }}>
              {BREW_METHODS.map((b) => (
                <button key={b.key}
                  onClick={() => setBrewKey(b.key as BrewKey)}
                  className={lang === "zh" ? "zh" : ""}
                  style={chipStyle(brewKey === b.key, b.accent)}>
                  <T v={b.name} />
                </button>
              ))}
            </div>

            {/* cup visual */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }} className="rise-in">
              <CupVessel brewKey={brewKey} roastColor={roastColor} />
            </div>

            <div style={{ borderTop: `1px solid ${hexA(brew.accent, 0.18)}`, paddingTop: "0.85rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.35rem", flexWrap: "wrap" as const, gap: "0.25rem" }}>
                <p className="label-mono" style={{ color: hexA(brew.accent, 0.55), fontSize: "0.65rem", letterSpacing: "0.12em" }}>
                  <T v={{ en: "RATIO", zh: "比例" }} />
                </p>
                <p className="mono tnum" style={{ color: brew.accent, fontSize: "0.78rem" }}>
                  <T v={brew.ratio} />
                </p>
              </div>
              <p style={{ color: "#e8d8c0", fontSize: "0.88rem", lineHeight: 1.65 }} className={lang === "zh" ? "zh" : ""}>
                <T v={brew.gloss} />
              </p>
            </div>
          </div>
        </div>

        {/* ── RESULT CARD ── */}
        <div style={{
          marginTop: "2rem",
          background: `linear-gradient(135deg, ${hexA("#1e1208", 0.92)}, ${hexA("#2a1a0a", 0.96)})`,
          border: `1px solid ${hexA(roastColor, 0.28)}`,
          borderRadius: "1rem",
          padding: "1.75rem 2rem",
          backdropFilter: "blur(8px)",
          boxShadow: `0 0 40px ${hexA(roastColor, 0.08)}`,
        }}>
          <p className="label-mono" style={{ color: hexA("#c9863f", 0.55), fontSize: "0.67rem", letterSpacing: "0.18em", marginBottom: "0.6rem" }}>
            <T v={{ en: "YOUR CUP", zh: "你的这杯" }} />
          </p>

          <div style={{ display: "flex", flexWrap: "wrap" as const, alignItems: "center", gap: "1.5rem" }}>
            {/* visuals */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}>
              <div className="pulse">
                <CoffeeBean color={roastColor} size={48} />
              </div>
              <div style={{ color: hexA("#c9863f", 0.5), fontSize: "1rem" }}>→</div>
              <CupVessel brewKey={brewKey} roastColor={roastColor} />
            </div>

            {/* text */}
            <div style={{ flex: 1, minWidth: "200px" }}>
              <h3 className={`display ${lang === "zh" ? "zh" : ""}`}
                style={{ color: "#f5e4c8", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.55rem", lineHeight: 1.3 }}>
                {resultLabel}
              </h3>
              <p className={lang === "zh" ? "zh" : ""}
                style={{ color: "#9a8070", fontSize: "0.875rem", lineHeight: 1.7 }}>
                {resultGloss}
              </p>

              {/* attribute pills */}
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem", marginTop: "0.9rem" }}>
                {[
                  { label: origin.name, accent: origin.accent },
                  { label: roast.name, accent: roastColor },
                  { label: brew.name, accent: brew.accent },
                ].map((pill, i) => (
                  <span key={i} className={lang === "zh" ? "zh" : ""}
                    style={{
                      display: "inline-block",
                      padding: "0.2rem 0.65rem",
                      borderRadius: "999px",
                      background: hexA(pill.accent, 0.12),
                      border: `1px solid ${hexA(pill.accent, 0.3)}`,
                      color: pill.accent,
                      fontSize: "0.72rem",
                      letterSpacing: "0.04em",
                    }}>
                    <T v={pill.label} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer caption ── */}
        <p style={{ textAlign: "center", color: hexA("#9a8070", 0.5), fontSize: "0.75rem", marginTop: "2.5rem", letterSpacing: "0.06em", lineHeight: 1.8 }}
          className={lang === "zh" ? "zh" : ""}>
          <T v={{
            en: "coffee is agriculture · chemistry · culture",
            zh: "咖啡是农业 · 化学 · 文化的三重奏"
          }} />
        </p>
      </div>

      {/* ── Scoped CSS ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        .coffee-journey {
          font-family: 'Space Grotesk', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .coffee-journey .zh {
          font-family: 'Noto Serif SC', 'Noto Sans SC', serif;
        }
        .coffee-journey .display {
          font-family: 'Fraunces', Georgia, serif;
        }
        .coffee-journey .label-mono {
          font-family: 'JetBrains Mono', 'Fira Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .coffee-journey .mono {
          font-family: 'JetBrains Mono', 'Fira Mono', monospace;
        }
        .coffee-journey .tnum {
          font-variant-numeric: tabular-nums;
        }
        .coffee-journey .glass {
          background: linear-gradient(135deg, rgba(28,16,6,0.82), rgba(20,10,4,0.9));
          border-radius: 0.9rem;
          border: 1px solid rgba(201,134,63,0.14);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .coffee-journey .rule-liquid {
          border-radius: 2px;
        }
        .coffee-journey .grid-fine {
          background-image: linear-gradient(rgba(201,134,63,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,134,63,0.04) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        @keyframes cj-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.04); opacity: 0.88; }
        }
        @keyframes cj-drift {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes cj-rise-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cj-swirl {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .coffee-journey .pulse { animation: cj-pulse 3s ease-in-out infinite; }
        .coffee-journey .drift { animation: cj-drift 4s ease-in-out infinite; }
        .coffee-journey .rise-in { animation: cj-rise-in 0.4s ease both; }
        .coffee-journey .swirl { animation: cj-swirl 6s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .coffee-journey .pulse,
          .coffee-journey .drift,
          .coffee-journey .rise-in,
          .coffee-journey .swirl { animation: none !important; }
        }
      `}} />
    </section>
  );
}

// ── style helpers ──────────────────────────────────────────────────────────

function stageStyle(accent: string): React.CSSProperties {
  return {
    flex: "1 1 220px",
    minWidth: "200px",
    padding: "1.25rem 1.25rem 1.4rem",
    boxShadow: `0 2px 24px ${hexA(accent, 0.06)}`,
    transition: "box-shadow 0.3s",
  };
}

function chipStyle(active: boolean, accent: string): React.CSSProperties {
  return {
    padding: "0.3rem 0.75rem",
    borderRadius: "999px",
    border: `1px solid ${active ? hexA(accent, 0.7) : hexA(accent, 0.2)}`,
    background: active ? hexA(accent, 0.18) : "transparent",
    color: active ? accent : hexA(accent, 0.55),
    fontSize: "0.8rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "inherit",
    letterSpacing: "0.02em",
  };
}
