"use client";

import { useState, useMemo } from "react";
import { useLang, T } from "./lang";
import { BASIC_TASTES, FLAVOR_FAMILIES } from "./content";

/* ── helpers ─────────────────────────────────────────── */
function hexA(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,80,60,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

function toFixed2(n: number): string {
  return n.toFixed(2);
}

/* Polar → Cartesian, all coords rounded */
function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: parseFloat(toFixed2(cx + r * Math.cos(rad))),
    y: parseFloat(toFixed2(cy + r * Math.sin(rad))),
  };
}

/* Build an SVG arc path for a pie/annular segment */
function arcPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const s1 = polar(cx, cy, rOuter, startDeg);
  const e1 = polar(cx, cy, rOuter, endDeg);
  const s2 = polar(cx, cy, rInner, endDeg);
  const e2 = polar(cx, cy, rInner, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${s1.x} ${s1.y}`,
    `A ${toFixed2(rOuter)} ${toFixed2(rOuter)} 0 ${largeArc} 1 ${e1.x} ${e1.y}`,
    `L ${s2.x} ${s2.y}`,
    `A ${toFixed2(rInner)} ${toFixed2(rInner)} 0 ${largeArc} 0 ${e2.x} ${e2.y}`,
    "Z",
  ].join(" ");
}

/* ── types ───────────────────────────────────────────── */
type SelectionKind = "taste" | "flavor";
type Selection =
  | { kind: "taste"; key: string }
  | { kind: "flavor"; key: string }
  | null;

/* ── wheel geometry constants ────────────────────────── */
const CX = 150;
const CY = 150;
const R_INNER = 36;
const R_OUTER_NORMAL = 108;
const R_OUTER_ACTIVE = 118;
const SEGMENT_COUNT = 8;
const DEG_PER_SEG = 360 / SEGMENT_COUNT; // 45°

/* ── component ───────────────────────────────────────── */
export default function TasteBiology() {
  const { lang } = useLang();
  const [selection, setSelection] = useState<Selection>(null);
  const [hoveredFlavor, setHoveredFlavor] = useState<string | null>(null);

  /* Precompute wheel label positions */
  const wheelData = useMemo(() => {
    return FLAVOR_FAMILIES.map((fam, i) => {
      const startDeg = i * DEG_PER_SEG;
      const endDeg = startDeg + DEG_PER_SEG;
      const midDeg = startDeg + DEG_PER_SEG / 2;
      const isActive =
        selection?.kind === "flavor" && selection.key === fam.key;
      const rOuter = isActive ? R_OUTER_ACTIVE : R_OUTER_NORMAL;
      const path = arcPath(CX, CY, R_INNER + 2, rOuter, startDeg, endDeg);
      const labelR = (R_INNER + rOuter) / 2;
      const labelPos = polar(CX, CY, labelR, midDeg);
      return { fam, startDeg, endDeg, midDeg, isActive, path, labelPos, rOuter };
    });
  }, [selection]);

  function selectTaste(key: string) {
    setSelection((prev) =>
      prev?.kind === "taste" && prev.key === key ? null : { kind: "taste", key }
    );
  }

  function selectFlavor(key: string) {
    setSelection((prev) =>
      prev?.kind === "flavor" && prev.key === key
        ? null
        : { kind: "flavor", key }
    );
  }

  /* Resolve detail panel content */
  const detail = useMemo(() => {
    if (!selection) return null;
    if (selection.kind === "taste") {
      const t = BASIC_TASTES.find((t) => t.key === selection.key);
      if (!t) return null;
      return {
        accent: t.accent,
        heading: t.name,
        sub: t.signal,
        body: t.gloss,
      };
    } else {
      const f = FLAVOR_FAMILIES.find((f) => f.key === selection.key);
      if (!f) return null;
      return {
        accent: f.accent,
        heading: f.name,
        sub: { en: "Aroma family", zh: "香气家族" } as const,
        body: f.examples,
      };
    }
  }, [selection]);

  return (
    <section
      className="w-full max-w-6xl mx-auto px-4 py-16 grid-fine"
      style={{ fontFamily: "var(--font-space, 'Space Grotesk', sans-serif)" }}
    >
      {/* ── section header ── */}
      <div className="mb-10 text-center rise-in">
        <p className="label-mono text-xs tracking-widest mb-3" style={{ color: "#b23a5b" }}>
          <T v={{ en: "§ XIV · Biology", zh: "§ 十四 · 生物学" }} />
        </p>
        <h2 className="display text-4xl md:text-5xl font-light mb-3" style={{ color: "#f5e8d0" }}>
          <T v={{ en: "The Biology of Taste", zh: "味觉的生物学" }} />
        </h2>
        <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: "#d4b896", lineHeight: 1.75 }}>
          <T
            v={{
              en: "Taste is an ancient chemical alarm system. The tongue reads only five basic signals; everything else — the hundreds of aromas that make a drink — is read by the nose.",
              zh: "味觉是一套古老的化学警报系统。舌头只读取五种基本信号；其余一切——让饮品丰富的数百种香气——由鼻子读取。",
            }}
          />
        </p>
      </div>

      {/* ── key insight ── */}
      <div
        className="mb-10 rounded-xl px-6 py-5 text-center rise-in"
        style={{
          background: "linear-gradient(135deg, rgba(178,58,91,0.12) 0%, rgba(227,179,65,0.08) 100%)",
          border: "1px solid rgba(178,58,91,0.3)",
        }}
      >
        <p className="text-xs label-mono tracking-widest mb-2" style={{ color: "#b23a5b" }}>
          <T v={{ en: "KEY INSIGHT", zh: "核心洞见" }} />
        </p>
        <p className="text-base md:text-lg font-light" style={{ color: "#f5e8d0", lineHeight: 1.8 }}>
          <T
            v={{
              en: "The tongue detects only 5 basic tastes. Most of what we call \"flavor\" is actually smell — hundreds of volatile aroma molecules processed by olfactory receptors, not taste buds.",
              zh: "舌头只探测 5 种基本味道。我们所称「风味」的大部分，其实是嗅觉——数百种挥发性香气分子，由嗅觉受体而非味蕾处理。",
            }}
          />
        </p>
      </div>

      {/* ── two-panel grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ── LEFT: FIVE BASIC TASTES ── */}
        <div>
          <h3 className="label-mono text-xs tracking-widest mb-5" style={{ color: "#d4b896" }}>
            <T v={{ en: "Five Basic Tastes · Tongue Receptors", zh: "五种基本味道 · 舌头受体" }} />
          </h3>

          {/* Tongue diagram hint + taste cards */}
          <div className="space-y-3">
            {BASIC_TASTES.map((taste) => {
              const isActive =
                selection?.kind === "taste" && selection.key === taste.key;
              return (
                <button
                  key={taste.key}
                  onClick={() => selectTaste(taste.key)}
                  className="w-full text-left rounded-lg px-5 py-4 transition-all duration-200 vessel"
                  style={{
                    background: isActive
                      ? hexA(taste.accent, 0.18)
                      : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isActive ? hexA(taste.accent, 0.7) : "rgba(255,255,255,0.07)"}`,
                    boxShadow: isActive
                      ? `0 0 18px ${hexA(taste.accent, 0.2)}`
                      : "none",
                    transform: isActive ? "translateX(4px)" : "none",
                  }}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center justify-between gap-3">
                    {/* accent dot + name */}
                    <div className="flex items-center gap-3">
                      <span
                        className="flex-shrink-0 w-3 h-3 rounded-full pulse"
                        style={{
                          background: taste.accent,
                          boxShadow: isActive ? `0 0 8px ${hexA(taste.accent, 0.8)}` : "none",
                        }}
                      />
                      <span
                        className={`text-base font-medium ${lang === "zh" ? "zh" : ""}`}
                        style={{ color: isActive ? taste.accent : "#f5e8d0" }}
                      >
                        {taste.name[lang]}
                      </span>
                    </div>
                    {/* evolutionary signal */}
                    <span
                      className="text-xs label-mono shrink-0"
                      style={{ color: hexA(taste.accent, 0.9) }}
                    >
                      {taste.signal[lang]}
                    </span>
                  </div>

                  {/* expanded gloss */}
                  {isActive && (
                    <p
                      className={`mt-3 text-sm leading-relaxed ${lang === "zh" ? "zh" : ""}`}
                      style={{ color: "#d4b896" }}
                    >
                      {taste.gloss[lang]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Receptor concept note */}
          <div
            className="mt-5 px-4 py-3 rounded-lg text-xs leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              color: "#a08870",
            }}
          >
            <span className="label-mono" style={{ color: "#b23a5b" }}>
              <T v={{ en: "Receptor biology", zh: "受体生物学" }} />
            </span>{" "}
            <span className={lang === "zh" ? "zh" : ""}>
              <T
                v={{
                  en: "Each taste binds a specific G-protein coupled receptor on taste-bud cells. Sweet, bitter, and umami share the TAS1R / TAS2R families. Sour and salty use ion channels. A child has ~10,000 taste buds; adults lose many with age.",
                  zh: "每种味道与味蕾细胞上特定的 G 蛋白偶联受体结合。甜、苦、鲜共用 TAS1R / TAS2R 家族。酸与咸使用离子通道。儿童约有 10,000 个味蕾；成人随年龄减少。",
                }}
              />
            </span>
          </div>
        </div>

        {/* ── RIGHT: FLAVOR WHEEL ── */}
        <div>
          <h3 className="label-mono text-xs tracking-widest mb-5" style={{ color: "#d4b896" }}>
            <T v={{ en: "Aroma Wheel · Eight Flavor Families", zh: "香气轮 · 八大风味家族" }} />
          </h3>

          <div className="flex flex-col items-center gap-6">
            {/* SVG Wheel */}
            <svg
              viewBox="0 0 300 300"
              width="300"
              height="300"
              aria-label={lang === "zh" ? "香气轮" : "Aroma flavor wheel"}
              style={{ overflow: "visible" }}
            >
              {/* background ring */}
              <circle
                cx={CX}
                cy={CY}
                r={R_OUTER_NORMAL + 14}
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />

              {/* segments */}
              {wheelData.map(({ fam, isActive, path, labelPos, midDeg, startDeg, endDeg }) => {
                const isHovered = hoveredFlavor === fam.key;
                const highlight = isActive || isHovered;
                return (
                  <g key={fam.key}>
                    <path
                      d={path}
                      fill={hexA(fam.accent, highlight ? 0.7 : 0.35)}
                      stroke={highlight ? fam.accent : hexA(fam.accent, 0.4)}
                      strokeWidth={highlight ? "1.5" : "0.8"}
                      style={{
                        cursor: "pointer",
                        transition: "all 0.2s",
                        filter: highlight
                          ? `drop-shadow(0 0 6px ${hexA(fam.accent, 0.6)})`
                          : "none",
                      }}
                      onClick={() => selectFlavor(fam.key)}
                      onMouseEnter={() => setHoveredFlavor(fam.key)}
                      onMouseLeave={() => setHoveredFlavor(null)}
                    />
                    {/* segment label — rotated to midDeg */}
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9"
                      fontFamily="'Space Grotesk', sans-serif"
                      fontWeight={highlight ? "600" : "400"}
                      fill={highlight ? "#ffffff" : hexA(fam.accent, 0.9)}
                      transform={`rotate(${midDeg}, ${labelPos.x}, ${labelPos.y})`}
                      style={{ pointerEvents: "none", transition: "fill 0.2s", userSelect: "none" }}
                    >
                      {lang === "zh" ? fam.name.zh : fam.name.en}
                    </text>
                  </g>
                );
              })}

              {/* center hub */}
              <circle
                cx={CX}
                cy={CY}
                r={R_INNER}
                fill="rgba(10,7,5,0.85)"
                stroke="rgba(212,184,150,0.3)"
                strokeWidth="1"
              />
              <text
                x={CX}
                y={CY - 6}
                textAnchor="middle"
                fontSize="8"
                fill="#d4b896"
                fontFamily="'Space Grotesk', sans-serif"
                style={{ userSelect: "none" }}
              >
                Aroma
              </text>
              <text
                x={CX}
                y={CY + 7}
                textAnchor="middle"
                fontSize="8"
                fill="#d4b896"
                fontFamily="'Space Grotesk', sans-serif"
                className="zh"
                style={{ userSelect: "none" }}
              >
                香气
              </text>

              {/* tick marks at segment boundaries */}
              {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
                const deg = i * DEG_PER_SEG;
                const inner = polar(CX, CY, R_INNER + 2, deg);
                const outer = polar(CX, CY, R_OUTER_NORMAL + 2, deg);
                return (
                  <line
                    key={i}
                    x1={inner.x}
                    y1={inner.y}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="rgba(10,7,5,0.7)"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>

            {/* Flavor family click legend */}
            <div className="grid grid-cols-4 gap-2 w-full">
              {FLAVOR_FAMILIES.map((fam) => {
                const isActive =
                  selection?.kind === "flavor" && selection.key === fam.key;
                return (
                  <button
                    key={fam.key}
                    onClick={() => selectFlavor(fam.key)}
                    className="flex items-center gap-1.5 rounded px-2 py-1.5 transition-all text-left"
                    style={{
                      background: isActive
                        ? hexA(fam.accent, 0.2)
                        : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isActive ? hexA(fam.accent, 0.5) : "transparent"}`,
                    }}
                    aria-pressed={isActive}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: fam.accent }}
                    />
                    <span
                      className={`text-xs ${lang === "zh" ? "zh" : ""}`}
                      style={{ color: isActive ? fam.accent : "#a08870" }}
                    >
                      {fam.name[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Nose / olfaction note */}
            <div
              className="w-full px-4 py-3 rounded-lg text-xs leading-relaxed"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#a08870",
              }}
            >
              <span className="label-mono" style={{ color: "#e3b341" }}>
                <T v={{ en: "The nose rules", zh: "嗅觉主导" }} />
              </span>{" "}
              <span className={lang === "zh" ? "zh" : ""}>
                <T
                  v={{
                    en: "Volatile aroma compounds travel retronasally to ~400 olfactory receptor types — dwarfing the tongue's 5. This is why pinching your nose makes wine taste like grape juice, and why a cold flattens all flavor.",
                    zh: "挥发性香气化合物经鼻后通道抵达约 400 种嗅觉受体——远多于舌头的 5 种。这正是捏住鼻子会让葡萄酒变成葡萄汁、感冒会让一切失去风味的原因。",
                  }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── DETAIL PANEL ── */}
      <div
        className="mt-10 rounded-xl overflow-hidden transition-all duration-300"
        style={{
          minHeight: "8rem",
          background: detail
            ? `linear-gradient(135deg, ${hexA(detail.accent, 0.1)} 0%, rgba(10,7,5,0) 60%)`
            : "rgba(255,255,255,0.02)",
          border: detail
            ? `1px solid ${hexA(detail.accent, 0.35)}`
            : "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {detail ? (
          <div className="px-7 py-6 rise-in">
            <div className="flex items-center gap-4 mb-3 flex-wrap">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0 pulse"
                style={{
                  background: detail.accent,
                  boxShadow: `0 0 8px ${hexA(detail.accent, 0.7)}`,
                }}
              />
              <h4
                className={`text-2xl font-light ${lang === "zh" ? "zh" : ""}`}
                style={{ color: detail.accent }}
              >
                {detail.heading[lang]}
              </h4>
              <span className="label-mono text-xs" style={{ color: hexA(detail.accent, 0.7) }}>
                {detail.sub[lang]}
              </span>
              {selection?.kind === "taste" && (
                <span
                  className="label-mono text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: hexA(detail.accent, 0.15),
                    color: detail.accent,
                    border: `1px solid ${hexA(detail.accent, 0.3)}`,
                  }}
                >
                  <T v={{ en: "Taste receptor", zh: "味觉受体" }} />
                </span>
              )}
              {selection?.kind === "flavor" && (
                <span
                  className="label-mono text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: hexA(detail.accent, 0.15),
                    color: detail.accent,
                    border: `1px solid ${hexA(detail.accent, 0.3)}`,
                  }}
                >
                  <T v={{ en: "Olfactory family", zh: "嗅觉家族" }} />
                </span>
              )}
            </div>
            <p
              className={`text-sm leading-relaxed max-w-3xl ${lang === "zh" ? "zh" : ""}`}
              style={{ color: "#d4b896" }}
            >
              {detail.body[lang]}
            </p>

            {/* extra contextual line for tastes */}
            {selection?.kind === "taste" && (() => {
              const extraMap: Record<string, { en: string; zh: string }> = {
                sweet: {
                  en: "Evolutionary reason: ripe fruit and starchy foods — the safest, densest energy sources available. Sugar reward is so deep-wired that artificial sweeteners activate the same pathway without providing calories, creating a sensory disconnect.",
                  zh: "演化原因：成熟果实与淀粉类食物——最安全、最密集的可用能量来源。糖的奖赏回路如此根深蒂固，以至于人工甜味剂在不提供热量的情况下激活同一通路，造成感官的脱节。",
                },
                sour: {
                  en: "Evolutionary reason: high acidity flags unripe or fermenting food — but the same mechanism allows us to enjoy the tartness of citrus, vinegar and fermented drinks once we learn they are safe.",
                  zh: "演化原因：高酸度标记未熟或正在发酵的食物——但同一机制让我们在学会它们安全之后，能够享受柑橘、醋与发酵饮品的酸味。",
                },
                salty: {
                  en: "Evolutionary reason: sodium is essential for nerve conduction and fluid balance. Salt appetite is regulated hormonally (aldosterone) and can swing dramatically with dehydration or blood-pressure medication.",
                  zh: "演化原因：钠对神经传导与体液平衡至关重要。对盐的渴望受激素（醛固酮）调节，并会随脱水或降压药物而剧烈波动。",
                },
                bitter: {
                  en: "Evolutionary reason: the body inherited ~25 different bitter receptors — more than any other taste — because plant toxins are so chemically diverse. Paradoxically, moderate bitterness (coffee, tea, beer) becomes a cultural marker of adult sophistication.",
                  zh: "演化原因：身体继承了约 25 种不同的苦味受体——多于任何其他味道——因为植物毒素在化学上极为多样。矛盾的是，适度的苦（咖啡、茶、啤酒）成为成人品位的文化标志。",
                },
                umami: {
                  en: "Evolutionary reason: glutamate signals free amino acids, indicating protein. The taste was scientifically described only in 1908 (Kikunae Ikeda, Tokyo) and named umami — 「旨味」— from the Japanese for 「delicious taste」.",
                  zh: "演化原因：谷氨酸信号游离氨基酸，提示蛋白质。这种味道直到 1908 年才被科学描述（东京的池田菊苗），并被命名为「旨味」（umami）。",
                },
              };
              const key = selection.key as keyof typeof extraMap;
              const extra = extraMap[key];
              if (!extra) return null;
              return (
                <p
                  className={`mt-3 text-xs leading-relaxed max-w-3xl ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: "#a08870" }}
                >
                  {extra[lang]}
                </p>
              );
            })()}
          </div>
        ) : (
          <div className="px-7 py-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full" style={{ background: "#5a4030" }} />
            <p className="text-sm" style={{ color: "#6b4f38" }}>
              <T
                v={{
                  en: "Select a taste card or wheel segment to explore",
                  zh: "点击味道卡片或香气轮扇区以探索",
                }}
              />
            </p>
          </div>
        )}
      </div>

      {/* ── rule ── */}
      <div className="rule-liquid mt-14" />

      {/* ── bottom synthesis ── */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: { en: "Tongue", zh: "舌头" },
            val: { en: "5 basic tastes", zh: "5 种基本味道" },
            sub: { en: "Sweet · Sour · Salty · Bitter · Umami", zh: "甜 · 酸 ·咸 · 苦 · 鲜" },
            accent: "#b23a5b",
          },
          {
            label: { en: "Nose", zh: "鼻子" },
            val: { en: "~400 receptor types", zh: "约 400 种受体类型" },
            sub: { en: "Hundreds of volatile aroma families", zh: "数百种挥发性香气家族" },
            accent: "#e3b341",
          },
          {
            label: { en: "Brain", zh: "大脑" },
            val: { en: "1 unified flavor", zh: "1 种统一的风味" },
            sub: { en: "Taste + Smell + Texture + Memory", zh: "味觉 + 嗅觉 + 质感 + 记忆" },
            accent: "#9fe0e8" as string,
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-xl px-5 py-5 vessel"
            style={{
              background: hexA(item.accent, 0.07),
              border: `1px solid ${hexA(item.accent, 0.25)}`,
            }}
          >
            <p className="label-mono text-xs mb-2" style={{ color: item.accent }}>
              <T v={item.label} />
            </p>
            <p className="text-xl font-light mb-1" style={{ color: "#f5e8d0" }}>
              <T v={item.val} />
            </p>
            <p className={`text-xs ${lang === "zh" ? "zh" : ""}`} style={{ color: "#a08870" }}>
              {item.sub[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
