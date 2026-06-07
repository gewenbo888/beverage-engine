"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { GUIDE_LENSES, GUIDE_TOPICS } from "./content";

// ── helpers ──────────────────────────────────────────────────────────────────

function hexA(hex: string, a: number): string {
  const clean = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(120,100,80,${a})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,100,80,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

// ── component ─────────────────────────────────────────────────────────────────

export default function BeverageGuide() {
  const { lang } = useLang();
  const [activeTopic, setActiveTopic] = useState<string>(GUIDE_TOPICS[0].key);
  const [activeLens, setActiveLens] = useState<string | null>(null);

  const topic = GUIDE_TOPICS.find((t) => t.key === activeTopic) ?? GUIDE_TOPICS[0];

  // Build a lookup map from lens key → lens definition
  const lensMap = Object.fromEntries(GUIDE_LENSES.map((l) => [l.key, l]));

  // The views to render for the selected topic
  const views = topic.views
    .map((v) => ({ ...v, lens: lensMap[v.lens] }))
    .filter((v) => !!v.lens);

  // Active filter: which views are visible vs dimmed
  const visibleKeys = activeLens ? [activeLens] : views.map((v) => v.lens.key);

  return (
    <section
      id="guide"
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-20"
      style={{ "--guide-bg": "#0a0705" } as React.CSSProperties}
    >
      {/* ── SECTION HEADER ── */}
      <div className="mb-12 space-y-3">
        <p className="label-mono text-gold-400/60 tracking-widest text-xs uppercase">
          <T v={{ en: "The Beverage Engine ·", zh: "饮品引擎 ·" }} />{" "}
          <T v={{ en: "Multi-Lens Guide", zh: "多视角指南" }} />
        </p>
        <h2 className="display text-3xl sm:text-4xl text-cream-100 leading-tight">
          <T v={{ en: "Ask the Engine", zh: "询问引擎" }} />
        </h2>
        <p className="text-cream-300/60 text-sm max-w-xl leading-relaxed">
          <T
            v={{
              en: "Four expert lenses examine the same question. Where they agree — settled knowledge. Where they diverge — that is where a drink is most interesting.",
              zh: "四位专家视角审视同一个问题。他们一致之处——是已确立的知识。他们分歧之处——那才是一杯饮品最耐人寻味之所在。",
            }}
          />
        </p>
      </div>

      {/* ── TERMINAL PROMPT LINE ── */}
      <div
        className="flex items-center gap-2 mb-10 px-4 py-2.5 rounded-md border"
        style={{
          background: hexA("#1a1310", 0.6),
          borderColor: hexA("#a07838", 0.2),
        }}
      >
        <span className="text-gold-500/70 text-xs mono select-none">▸</span>
        <span className="mono text-gold-400/50 text-xs tracking-widest">
          <T v={{ en: "ask the beverage engine", zh: "询问饮品引擎" }} />
        </span>
        <span className="caret text-gold-400/60 text-xs ml-0.5">█</span>
        <span className="flex-1" />
        {/* Decorative disabled input */}
        <span
          className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded border text-xs mono text-cream-500/25 cursor-not-allowed select-none"
          style={{ borderColor: hexA("#a07838", 0.12), background: hexA("#0a0705", 0.5) }}
          aria-hidden="true"
        >
          <T v={{ en: "ask anything about beverages…", zh: "询问任何关于饮品的问题……" }} />
        </span>
      </div>

      {/* ── LENS LEGEND + FILTER ── */}
      <div className="mb-8">
        <p className="label-mono text-cream-500/40 text-[0.65rem] tracking-widest uppercase mb-3">
          <T v={{ en: "Perspectives — click to focus", zh: "视角——点击以聚焦" }} />
        </p>
        <div className="flex flex-wrap gap-2">
          {/* "All" chip */}
          <button
            onClick={() => setActiveLens(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs mono transition-all"
            style={{
              borderColor: activeLens === null ? hexA("#e3b341", 0.6) : hexA("#e3b341", 0.15),
              background:
                activeLens === null ? hexA("#e3b341", 0.1) : "transparent",
              color: activeLens === null ? "#e3b341" : "rgba(210,190,160,0.45)",
            }}
          >
            <span className="opacity-70">◈</span>
            <T v={{ en: "all four", zh: "全部视角" }} />
          </button>

          {GUIDE_LENSES.map((lens) => {
            const active = activeLens === lens.key;
            return (
              <button
                key={lens.key}
                onClick={() => setActiveLens(active ? null : lens.key)}
                className="group flex flex-col items-start px-3 py-2 rounded-lg border text-left transition-all"
                style={{
                  borderColor: active ? hexA(lens.accent, 0.7) : hexA(lens.accent, 0.2),
                  background: active ? hexA(lens.accent, 0.1) : hexA(lens.accent, 0.03),
                }}
              >
                <span
                  className="label-mono text-[0.6rem] tracking-widest uppercase mb-0.5 transition-colors"
                  style={{ color: active ? lens.accent : hexA(lens.accent, 0.5) }}
                >
                  <T v={lens.role} />
                </span>
                <span
                  className={`text-[0.7rem] leading-snug max-w-[14rem] transition-colors ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: active ? hexA(lens.accent, 0.85) : "rgba(200,185,160,0.35)" }}
                >
                  <T v={lens.blurb} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SEPARATOR ── */}
      <div className="rule-liquid mb-8" />

      {/* ── TOPIC SELECTOR ── */}
      <div className="mb-10">
        <p className="label-mono text-cream-500/40 text-[0.65rem] tracking-widest uppercase mb-3">
          <T v={{ en: "Select a question", zh: "选择问题" }} />
        </p>
        <div className="flex flex-wrap gap-2">
          {GUIDE_TOPICS.map((t) => {
            const selected = t.key === activeTopic;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTopic(t.key)}
                className="px-4 py-2.5 rounded-lg border text-sm transition-all text-left"
                style={{
                  borderColor: selected ? hexA("#c9863f", 0.65) : hexA("#c9863f", 0.18),
                  background: selected ? hexA("#c9863f", 0.1) : hexA("#0a0705", 0.4),
                  color: selected ? "#e0a85f" : "rgba(200,185,160,0.5)",
                  boxShadow: selected ? `0 0 0 1px ${hexA("#c9863f", 0.25)}` : "none",
                }}
              >
                <span className={lang === "zh" ? "zh" : ""}>
                  <T v={t.q} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ANSWER AREA ── */}
      <div className="relative">
        {/* Oracle label */}
        <div className="flex items-center gap-3 mb-6">
          <span
            className="label-mono text-[0.6rem] tracking-widest uppercase"
            style={{ color: hexA("#e3b341", 0.4) }}
          >
            <T v={{ en: "Engine response", zh: "引擎回应" }} />
          </span>
          <div
            className="h-px flex-1"
            style={{ background: hexA("#c9863f", 0.12) }}
          />
          <span
            className="label-mono text-[0.6rem] tracking-widest"
            style={{ color: hexA("#e3b341", 0.2) }}
          >
            {views.length} <T v={{ en: "voices", zh: "声音" }} />
          </span>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {views.map((v, i) => {
            const lens = v.lens;
            const isVisible = visibleKeys.includes(lens.key);
            const dimmed = !isVisible;

            return (
              <div
                key={`${activeTopic}-${lens.key}`}
                className="rise-in vessel rounded-xl border p-5 flex flex-col gap-3 transition-all"
                style={{
                  animationDelay: `${i * 80}ms`,
                  borderColor: dimmed ? hexA(lens.accent, 0.06) : hexA(lens.accent, 0.35),
                  background: dimmed
                    ? hexA("#0d0b09", 0.5)
                    : `linear-gradient(135deg, ${hexA(lens.accent, 0.06)} 0%, ${hexA("#0d0b09", 0.9)} 100%)`,
                  opacity: dimmed ? 0.28 : 1,
                  filter: dimmed ? "grayscale(0.6)" : "none",
                  pointerEvents: dimmed ? "none" : "auto",
                }}
              >
                {/* Card header — museum placard style */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span
                      className="label-mono text-[0.6rem] tracking-widest uppercase"
                      style={{ color: hexA(lens.accent, 0.55) }}
                    >
                      <T v={lens.role} />
                    </span>
                    {/* accent rule */}
                    <div
                      className="h-0.5 w-8 rounded-full"
                      style={{ background: hexA(lens.accent, 0.4) }}
                    />
                  </div>
                  {/* Lens accent dot */}
                  <span
                    className="mt-0.5 w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: hexA(lens.accent, 0.6) }}
                  />
                </div>

                {/* Body text */}
                <p
                  className={`text-sm leading-relaxed ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: dimmed ? "rgba(150,130,110,0.4)" : "rgba(220,205,185,0.82)" }}
                >
                  <T v={v.text} />
                </p>

                {/* Bottom accent line */}
                <div
                  className="mt-auto pt-3 border-t flex items-center justify-between"
                  style={{ borderColor: hexA(lens.accent, 0.12) }}
                >
                  <span
                    className="label-mono text-[0.58rem] tracking-widest uppercase"
                    style={{ color: hexA(lens.accent, 0.35) }}
                  >
                    <T v={lens.blurb} />
                  </span>
                  {!dimmed && (
                    <span
                      className="w-1.5 h-1.5 rounded-full pulse"
                      style={{ background: hexA(lens.accent, 0.5) }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Convergence / divergence note */}
        <div
          className="mt-6 px-4 py-3 rounded-lg border flex items-start gap-3"
          style={{
            borderColor: hexA("#e3b341", 0.1),
            background: hexA("#e3b341", 0.03),
          }}
        >
          <span className="text-gold-500/40 text-sm mt-0.5 flex-shrink-0">◐</span>
          <p className="text-xs text-cream-500/40 leading-relaxed">
            <T
              v={{
                en: "Where all four lenses agree, you are on firm ground. Where they diverge — that tension is the truest thing about the drink.",
                zh: "四种视角一致之处，你踩在实地。分歧之处——那种张力，才是饮品最真实之处。",
              }}
            />
          </p>
        </div>
      </div>

      {/* ── GRID FINE DECORATION ── */}
      <div
        className="grid-fine pointer-events-none absolute inset-0 rounded-2xl opacity-[0.015]"
        aria-hidden="true"
      />

      {/* ── COMPONENT STYLES ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* caret blink */
        .caret {
          animation: caretBlink 1.1s steps(1) infinite;
        }
        @keyframes caretBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }

        /* pulse dot */
        .pulse {
          animation: dotPulse 2.4s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.35); }
        }

        /* rise-in stagger */
        .rise-in {
          animation: riseIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* rule-liquid */
        .rule-liquid {
          height: 1px;
          background: linear-gradient(
            to right,
            transparent 0%,
            rgba(160, 120, 56, 0.3) 20%,
            rgba(200, 150, 63, 0.5) 50%,
            rgba(160, 120, 56, 0.3) 80%,
            transparent 100%
          );
        }

        /* glass card surface */
        .vessel {
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        /* grid-fine background */
        .grid-fine {
          background-image:
            linear-gradient(rgba(200,160,80,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,160,80,1) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        /* label-mono */
        .label-mono {
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
          letter-spacing: 0.1em;
        }

        /* mono */
        .mono {
          font-family: var(--font-mono, 'JetBrains Mono', monospace);
        }

        /* display */
        .display {
          font-family: var(--font-display, 'Sora', 'Space Grotesk', sans-serif);
        }

        /* zh typography */
        .zh {
          font-family: 'Noto Serif SC', 'Noto Sans SC', serif;
          letter-spacing: 0.04em;
        }

        /* lang-fade */
        .lang-fade {
          animation: langFade 0.25s ease both;
        }
        @keyframes langFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .rise-in, .pulse, .caret, .lang-fade {
            animation: none;
          }
          .caret { opacity: 1; }
        }
      `}} />
    </section>
  );
}
