"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLang, T } from "./lang";
import { TIMELINE_ERAS } from "./content";

/* ── helpers ──────────────────────────────────────────────── */
function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(160,126,52,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(160,126,52,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

/* ── constants ────────────────────────────────────────────── */
const N = TIMELINE_ERAS.length;
const SPINE_H = 180;
const NODE_R = 18;
const ACTIVE_R = 26;
const LABEL_GAP = 44;

/* ── SVG Horizontal Spine ─────────────────────────────────── */
function HorizontalSpine({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  const { lang } = useLang();
  const svgW = 1100;
  const svgH = SPINE_H;
  const paddingX = 64;
  const spineY = svgH / 2;

  const xs = TIMELINE_ERAS.map(
    (_, i) => paddingX + (i / (N - 1)) * (svgW - 2 * paddingX)
  );

  // Build river path — a gentle sine-wave drift
  const pts: string[] = [];
  const steps = 80;
  for (let s = 0; s <= steps; s++) {
    const x = (s / steps) * svgW;
    const wave = Math.sin((s / steps) * Math.PI * 3) * 5;
    const y = (spineY + wave).toFixed(2);
    pts.push(`${x.toFixed(2)},${y}`);
  }
  const riverPath = `M ${pts.join(" L ")}`;

  // Active progress: fraction of spine up to active node
  const progressFrac = xs[active] / svgW;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width="100%"
      height={svgH}
      aria-label="Beverage timeline spine"
      style={{ display: "block", overflow: "visible" }}
    >
      {/* Ambient glow behind spine */}
      <defs>
        <linearGradient id="spineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3d2b1a" stopOpacity="0.5" />
          <stop offset={`${(progressFrac * 100).toFixed(2)}%`} stopColor="#c8962a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1e1410" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* River base — thick, muted */}
      <path d={riverPath} stroke="#2a1a0e" strokeWidth="8" fill="none" strokeLinecap="round" />

      {/* River body color */}
      <path d={riverPath} stroke="url(#spineGrad)" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.85" />

      {/* Flowing dashes animation */}
      <path
        d={riverPath}
        stroke="#d4a84b"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="14 28"
        opacity="0.55"
        className="flow"
      />

      {/* Era nodes */}
      {TIMELINE_ERAS.map((era, i) => {
        const x = xs[i];
        const isAbove = i % 2 === 0;
        const labelY = isAbove
          ? spineY - LABEL_GAP - 4
          : spineY + LABEL_GAP + 22;
        const isActive = i === active;
        const isPast = i < active;
        const r = isActive ? ACTIVE_R : NODE_R;
        const accent = era.accent;

        // connector line from node to spine
        const connY1 = isAbove ? spineY - NODE_R - 2 : spineY + NODE_R + 2;
        const connY2 = isAbove ? labelY + 20 : labelY - 4;

        return (
          <g key={era.key} style={{ cursor: "pointer" }} onClick={() => onSelect(i)}>
            {/* connector */}
            <line
              x1={x.toFixed(2)} y1={connY1.toFixed(2)}
              x2={x.toFixed(2)} y2={connY2.toFixed(2)}
              stroke={isPast || isActive ? hexA(accent, 0.55) : "#3a2510"}
              strokeWidth={isActive ? "1.5" : "1"}
              strokeDasharray={isActive ? "none" : "3 4"}
            />

            {/* glow ring on active */}
            {isActive && (
              <circle
                cx={x.toFixed(2)} cy={spineY.toFixed(2)}
                r={(ACTIVE_R + 10).toFixed(2)}
                fill="none"
                stroke={accent}
                strokeWidth="1.5"
                opacity="0.45"
                filter="url(#nodeGlow)"
                className="pulse"
              />
            )}

            {/* droplet node circle */}
            <circle
              cx={x.toFixed(2)} cy={spineY.toFixed(2)}
              r={r.toFixed(2)}
              fill={isPast || isActive ? hexA(accent, isActive ? 0.92 : 0.5) : "#1c1108"}
              stroke={isActive ? accent : isPast ? hexA(accent, 0.7) : "#4a3020"}
              strokeWidth={isActive ? "2" : "1"}
              filter={isActive ? "url(#glow)" : undefined}
              style={{ transition: "r 0.25s ease, fill 0.25s ease" }}
            />

            {/* inner dot */}
            <circle
              cx={x.toFixed(2)} cy={spineY.toFixed(2)}
              r={(isActive ? 5 : 3).toFixed(2)}
              fill={isActive ? "#fff8ee" : hexA(accent, 0.7)}
              style={{ transition: "r 0.25s ease" }}
            />

            {/* year label */}
            <text
              x={x.toFixed(2)}
              y={isAbove ? (spineY - LABEL_GAP + 4).toFixed(2) : (spineY + LABEL_GAP + 2).toFixed(2)}
              textAnchor="middle"
              fontSize="9"
              fontFamily="'JetBrains Mono', 'Courier New', monospace"
              fill={isActive ? "#e8c980" : "#8a6a42"}
              letterSpacing="0.04em"
              style={{ transition: "fill 0.25s ease" }}
            >
              {lang === "zh" ? era.year.zh : era.year.en}
            </text>

            {/* era name */}
            <text
              x={x.toFixed(2)}
              y={(isAbove ? spineY - LABEL_GAP + 18 : spineY + LABEL_GAP + 18).toFixed(2)}
              textAnchor="middle"
              fontSize={isActive ? "11.5" : "10"}
              fontFamily="'Cormorant Garamond', 'Georgia', serif"
              fill={isActive ? "#fff4e0" : isPast ? "#c8a870" : "#7a5a38"}
              fontWeight={isActive ? "600" : "400"}
              style={{ transition: "fill 0.25s ease, font-size 0.2s ease" }}
            >
              {lang === "zh" ? era.name.zh : era.name.en}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Vertical Spine (mobile) ──────────────────────────────── */
function VerticalSpine({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  const { lang } = useLang();
  const NODE_X = 36;
  const rowH = 68;
  const svgH = N * rowH + 40;

  const ys = TIMELINE_ERAS.map((_, i) => 24 + i * rowH);

  // Vertical river path
  const pts: string[] = [];
  const steps = 60;
  for (let s = 0; s <= steps; s++) {
    const y = (s / steps) * svgH;
    const wave = Math.sin((s / steps) * Math.PI * 4) * 3;
    pts.push(`${(NODE_X + wave).toFixed(2)},${y.toFixed(2)}`);
  }
  const riverPath = `M ${pts.join(" L ")}`;

  return (
    <svg
      viewBox={`0 0 320 ${svgH}`}
      width="100%"
      height={svgH}
      aria-label="Beverage timeline vertical"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="spineGradV" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3d2b1a" stopOpacity="0.5" />
          <stop offset={`${((active / (N - 1)) * 100).toFixed(2)}%`} stopColor="#c8962a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1e1410" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glowV" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <path d={riverPath} stroke="#2a1a0e" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={riverPath} stroke="url(#spineGradV)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d={riverPath} stroke="#d4a84b" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeDasharray="10 22" opacity="0.5" className="flow-v" />

      {TIMELINE_ERAS.map((era, i) => {
        const y = ys[i];
        const isActive = i === active;
        const isPast = i < active;
        const accent = era.accent;
        const r = isActive ? 16 : 12;

        return (
          <g key={era.key} style={{ cursor: "pointer" }} onClick={() => onSelect(i)}>
            {isActive && (
              <circle cx={NODE_X.toFixed(2)} cy={y.toFixed(2)} r="26.00" fill="none"
                stroke={accent} strokeWidth="1.2" opacity="0.4" className="pulse"
                filter="url(#glowV)"
              />
            )}
            <circle
              cx={NODE_X.toFixed(2)} cy={y.toFixed(2)} r={r.toFixed(2)}
              fill={isPast || isActive ? hexA(accent, isActive ? 0.9 : 0.45) : "#1c1108"}
              stroke={isActive ? accent : isPast ? hexA(accent, 0.6) : "#4a3020"}
              strokeWidth={isActive ? "2" : "1"}
              filter={isActive ? "url(#glowV)" : undefined}
            />
            <circle cx={NODE_X.toFixed(2)} cy={y.toFixed(2)} r={isActive ? "4.50" : "2.50"}
              fill={isActive ? "#fff8ee" : hexA(accent, 0.7)}
            />
            {/* year */}
            <text x="64" y={(y - 8).toFixed(2)} fontSize="9" fontFamily="'JetBrains Mono','Courier New',monospace"
              fill={isActive ? "#e8c980" : "#7a5a38"} letterSpacing="0.04em">
              {lang === "zh" ? era.year.zh : era.year.en}
            </text>
            {/* name */}
            <text x="64" y={(y + 9).toFixed(2)} fontSize={isActive ? "13" : "11"}
              fontFamily="'Cormorant Garamond','Georgia',serif"
              fill={isActive ? "#fff4e0" : isPast ? "#c8a870" : "#7a5a38"}
              fontWeight={isActive ? "600" : "400"}>
              {lang === "zh" ? era.name.zh : era.name.en}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Detail Panel ─────────────────────────────────────────── */
function DetailPanel({ idx }: { idx: number }) {
  const era = TIMELINE_ERAS[idx];
  const { lang } = useLang();
  const accent = era.accent;

  return (
    <div
      className="vessel rise-in"
      key={era.key}
      style={{
        border: `1px solid ${hexA(accent, 0.3)}`,
        borderRadius: "3px",
        background: `linear-gradient(145deg, ${hexA(accent, 0.06)} 0%, #0f0b07 100%)`,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* accent top-bar */}
      <div
        style={{
          height: "3px",
          background: `linear-gradient(90deg, ${accent} 0%, ${hexA(accent, 0.2)} 100%)`,
          width: "100%",
        }}
      />

      <div style={{ padding: "1.75rem 2rem 2rem" }}>
        {/* era index chip */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.1rem" }}>
          <span
            className="label-mono"
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              color: accent,
              border: `1px solid ${hexA(accent, 0.4)}`,
              borderRadius: "2px",
              padding: "2px 8px",
              background: hexA(accent, 0.08),
            }}
          >
            {String(idx + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <span
            className="mono"
            style={{ fontSize: "0.7rem", color: "#8a6a42", letterSpacing: "0.08em" }}
          >
            {lang === "zh" ? era.year.zh : era.year.en}
          </span>
        </div>

        {/* era name */}
        <h2
          className="display"
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 500,
            color: "#fff4e0",
            lineHeight: 1.15,
            marginBottom: "0.3rem",
            fontFamily: "'Cormorant Garamond', 'Georgia', serif",
          }}
        >
          <T v={era.name} />
        </h2>

        {/* rule */}
        <div
          className="rule-liquid"
          style={{
            height: "1px",
            margin: "1rem 0 1.1rem",
            background: `linear-gradient(90deg, ${accent} 0%, ${hexA(accent, 0.0)} 100%)`,
            width: "100%",
            opacity: 0.5,
          }}
        />

        {/* gloss */}
        <p
          style={{
            fontSize: "clamp(0.9rem, 2vw, 1.05rem)",
            lineHeight: 1.8,
            color: "#c8a87a",
            fontFamily: lang === "zh"
              ? "'Noto Serif SC', 'Songti SC', serif"
              : "'Newsreader', 'Georgia', serif",
            letterSpacing: lang === "zh" ? "0.04em" : "0.01em",
          }}
        >
          <T v={era.gloss} />
        </p>

        {/* accent dot row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "1.5rem",
            opacity: 0.4,
          }}
        >
          {[0.9, 0.6, 0.35].map((a, k) => (
            <div
              key={k}
              style={{
                width: k === 0 ? "24px" : k === 1 ? "16px" : "8px",
                height: "2px",
                borderRadius: "1px",
                background: hexA(accent, a),
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Nav Controls ─────────────────────────────────────────── */
function NavControls({
  active,
  onPrev,
  onNext,
}: {
  active: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const era = TIMELINE_ERAS[active];
  const accent = era.accent;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
        padding: "0.5rem 0",
      }}
    >
      <button
        onClick={onPrev}
        disabled={active === 0}
        aria-label="Previous era"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "transparent",
          border: `1px solid ${hexA(accent, active === 0 ? 0.12 : 0.35)}`,
          borderRadius: "2px",
          padding: "6px 14px",
          color: active === 0 ? "#4a3a28" : "#c8a870",
          cursor: active === 0 ? "not-allowed" : "pointer",
          fontSize: "0.72rem",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.08em",
          transition: "all 0.2s ease",
        }}
      >
        ← PREV
      </button>

      {/* scrub dots */}
      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
        {TIMELINE_ERAS.map((e, i) => (
          <button
            key={e.key}
            onClick={() => {
              // handled by parent via index
              if (i < active) onPrev();
              else if (i > active) onNext();
              // exact seek: parent manages
            }}
            aria-label={`Go to era ${i + 1}`}
            style={{
              width: i === active ? "20px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background: i === active
                ? accent
                : i < active
                ? hexA(accent, 0.45)
                : "#3a2510",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.25s ease",
            }}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={active === N - 1}
        aria-label="Next era"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "transparent",
          border: `1px solid ${hexA(accent, active === N - 1 ? 0.12 : 0.35)}`,
          borderRadius: "2px",
          padding: "6px 14px",
          color: active === N - 1 ? "#4a3a28" : "#c8a870",
          cursor: active === N - 1 ? "not-allowed" : "pointer",
          fontSize: "0.72rem",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.08em",
          transition: "all 0.2s ease",
        }}
      >
        NEXT →
      </button>
    </div>
  );
}

/* ── Bilingual caption ────────────────────────────────────── */
const CAPTION = {
  en: "Each age added a layer rather than replacing the last. The timeline of drinks is the timeline of civilization's appetites — safety, pleasure, stimulation, optimization.",
  zh: "每一个时代都是叠加一层，而非取代上一层。饮品的时间线，是文明胃口的时间线——先求安全，再求愉悦，再求刺激，再求优化。",
};

/* ── Main Component ───────────────────────────────────────── */
export default function BeverageTimeline() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { lang } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function checkMobile() {
      setIsMobile(window.innerWidth < 768);
    }
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePrev = useCallback(() => {
    setActive((a) => Math.max(0, a - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActive((a) => Math.min(N - 1, a + 1));
  }, []);

  // Exact seek from scrub dots (rebuild NavControls to take onSeek)
  const handleSeek = useCallback((i: number) => {
    setActive(i);
  }, []);

  // Keyboard nav
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") handlePrev();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") handleNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handlePrev, handleNext]);

  const accentNow = TIMELINE_ERAS[active].accent;

  return (
    <section
      ref={containerRef}
      style={{
        width: "100%",
        maxWidth: "72rem",
        margin: "0 auto",
        padding: isMobile ? "2rem 1rem 3rem" : "3rem 2rem 4rem",
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "2.5rem" }}>
        <p
          className="label-mono"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.16em",
            color: "#8a6a42",
            marginBottom: "0.6rem",
            fontFamily: "'JetBrains Mono', monospace",
            textTransform: "uppercase",
          }}
        >
          <T v={{ en: "Ten Thousand Years · Timeline", zh: "一万年 · 时间线" }} />
        </p>
        <h2
          className="display"
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
            fontWeight: 500,
            color: "#fff4e0",
            fontFamily: "'Cormorant Garamond', 'Georgia', serif",
            lineHeight: 1.15,
            marginBottom: "0.5rem",
          }}
        >
          <T v={{ en: "The River of Drink", zh: "饮品之河" }} />
        </h2>
        <p
          style={{
            fontSize: "0.85rem",
            color: "#7a5a38",
            fontFamily: "'Newsreader', 'Georgia', serif",
            maxWidth: "52ch",
            lineHeight: 1.7,
          }}
          className={lang === "zh" ? "zh" : ""}
        >
          {lang === "zh" ? CAPTION.zh : CAPTION.en}
        </p>
      </div>

      {/* Timeline spine + nodes */}
      <div
        className="glass"
        style={{
          borderRadius: "4px",
          border: `1px solid ${hexA(accentNow, 0.14)}`,
          background: "linear-gradient(160deg, #100c07 0%, #0a0705 100%)",
          padding: isMobile ? "1.25rem 0.25rem" : "1.5rem 0.5rem",
          marginBottom: "1.5rem",
          overflow: "hidden",
          position: "relative",
          transition: "border-color 0.4s ease",
        }}
      >
        {/* Fine grid overlay */}
        <div
          className="grid-fine"
          style={{
            position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
            backgroundImage: `linear-gradient(${hexA(accentNow, 0.03)} 1px, transparent 1px),
                              linear-gradient(90deg, ${hexA(accentNow, 0.03)} 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          {isMobile ? (
            <VerticalSpine active={active} onSelect={setActive} />
          ) : (
            <HorizontalSpine active={active} onSelect={setActive} />
          )}
        </div>
      </div>

      {/* Nav controls */}
      <NavControlsSeekable active={active} onPrev={handlePrev} onNext={handleNext} onSeek={handleSeek} />

      {/* Detail panel */}
      <div style={{ marginTop: "1.5rem" }}>
        <DetailPanel idx={active} />
      </div>

      {/* Embedded CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flow {
          from { stroke-dashoffset: 0; }
          to   { stroke-dashoffset: -84; }
        }
        @keyframes flowV {
          from { stroke-dashoffset: 0; }
          to   { stroke-dashoffset: -84; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50%       { opacity: 0.7; transform: scale(1.08); }
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-3px); }
        }
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .flow      { animation: flow  3.2s linear infinite; }
        .flow-v    { animation: flowV 3.2s linear infinite; }
        .pulse     { animation: pulse 2.4s ease-in-out infinite; }
        .drift     { animation: drift 4s   ease-in-out infinite; }
        .rise-in   { animation: riseIn 0.38s ease both; }
        .lang-fade { animation: riseIn 0.22s ease both; }
        .glass     { backdrop-filter: blur(8px); }
        .zh        { font-family: 'Noto Serif SC', 'Songti SC', serif; letter-spacing: 0.04em; }
        .mono      { font-family: 'JetBrains Mono', 'Courier New', monospace; }
        .label-mono{ font-family: 'JetBrains Mono', 'Courier New', monospace; }
        .display   { font-family: 'Cormorant Garamond', 'Georgia', serif; }
        .vessel    { position: relative; }
        .rule-liquid { display: block; }
        .grid-fine { pointer-events: none; }
        @media (prefers-reduced-motion: reduce) {
          .flow, .flow-v, .pulse, .drift, .rise-in, .lang-fade { animation: none; }
        }
      `}} />
    </section>
  );
}

/* ── Extended NavControls with exact seek ─────────────────── */
function NavControlsSeekable({
  active,
  onPrev,
  onNext,
  onSeek,
}: {
  active: number;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (i: number) => void;
}) {
  const era = TIMELINE_ERAS[active];
  const accent = era.accent;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.75rem",
        padding: "0.4rem 0",
      }}
    >
      <button
        onClick={onPrev}
        disabled={active === 0}
        aria-label="Previous era"
        style={{
          background: "transparent",
          border: `1px solid ${hexA(accent, active === 0 ? 0.1 : 0.32)}`,
          borderRadius: "2px",
          padding: "5px 12px",
          color: active === 0 ? "#3a2a1a" : "#c8a870",
          cursor: active === 0 ? "not-allowed" : "pointer",
          fontSize: "0.68rem",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.1em",
          transition: "all 0.2s ease",
          flexShrink: 0,
        }}
      >
        ← PREV
      </button>

      {/* scrub dots — exact seek */}
      <div style={{ display: "flex", gap: "5px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        {TIMELINE_ERAS.map((e, i) => (
          <button
            key={e.key}
            onClick={() => onSeek(i)}
            aria-label={`Era ${i + 1}`}
            title={e.name.en}
            style={{
              width: i === active ? "18px" : "5px",
              height: "5px",
              borderRadius: "3px",
              background: i === active
                ? accent
                : i < active
                ? hexA(accent, 0.4)
                : "#2e1e0e",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.25s ease",
            }}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={active === N - 1}
        aria-label="Next era"
        style={{
          background: "transparent",
          border: `1px solid ${hexA(accent, active === N - 1 ? 0.1 : 0.32)}`,
          borderRadius: "2px",
          padding: "5px 12px",
          color: active === N - 1 ? "#3a2a1a" : "#c8a870",
          cursor: active === N - 1 ? "not-allowed" : "pointer",
          fontSize: "0.68rem",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.1em",
          transition: "all 0.2s ease",
          flexShrink: 0,
        }}
      >
        NEXT →
      </button>
    </div>
  );
}
