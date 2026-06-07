"use client";

import { useState, useMemo } from "react";
import { useLang, T } from "./lang";
import { TRADE_ROUTES } from "./content";

/* ── helpers ────────────────────────────────────────────────── */
function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(128,128,128,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(128,128,128,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

function round(n: number, d = 2): string {
  return n.toFixed(d);
}

/* ── map dimensions ─────────────────────────────────────────── */
const W = 960;
const H = 480;

function mapX(nx: number) { return nx * W; }
function mapY(ny: number) { return ny * H; }

/* ── graticule grid lines ───────────────────────────────────── */
function Graticule() {
  const lines: string[] = [];
  // longitude lines every 30°
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = round(mapX((lon + 180) / 360));
    lines.push(`M ${x},0 L ${x},${H}`);
  }
  // latitude lines every 30°
  for (let lat = -90; lat <= 90; lat += 30) {
    const y = round(mapY((90 - lat) / 180));
    lines.push(`M 0,${y} L ${W},${y}`);
  }
  return (
    <path
      d={lines.join(" ")}
      stroke="#c8a96e"
      strokeOpacity="0.08"
      strokeWidth="0.5"
      fill="none"
    />
  );
}

/* ── suggestive continent silhouettes ──────────────────────── */
function Continents() {
  // Evocative blobs — not geographic accuracy, just atmosphere
  const continents = [
    // North America
    "M 90,60 C 110,40 190,50 220,90 C 240,120 230,160 210,190 C 190,210 160,220 140,200 C 110,175 80,140 70,110 C 60,85 70,75 90,60 Z",
    // South America
    "M 155,220 C 175,210 210,220 225,250 C 240,285 238,330 220,360 C 205,385 180,395 165,375 C 145,350 135,310 138,275 C 140,250 140,230 155,220 Z",
    // Europe
    "M 445,55 C 470,45 510,50 520,75 C 530,95 515,115 495,125 C 470,138 440,130 430,110 C 420,90 425,65 445,55 Z",
    // Africa
    "M 450,130 C 475,115 510,120 525,150 C 545,190 545,250 535,300 C 520,350 500,375 480,370 C 455,365 435,340 425,300 C 410,255 410,200 420,165 C 430,145 435,140 450,130 Z",
    // Asia (large blob)
    "M 520,40 C 560,25 650,30 720,55 C 780,75 820,100 830,140 C 840,175 820,210 790,225 C 750,240 700,235 660,220 C 610,200 565,175 540,150 C 515,125 505,70 520,40 Z",
    // South/Southeast Asia peninsula
    "M 640,200 C 665,185 690,195 700,220 C 710,250 700,285 680,300 C 660,310 640,300 630,275 C 618,248 622,215 640,200 Z",
    // Japan archipelago hint
    "M 770,90 C 780,80 795,85 798,100 C 800,115 790,125 778,120 C 766,115 762,100 770,90 Z",
    // Australia
    "M 700,310 C 730,295 790,300 820,330 C 845,355 845,395 825,415 C 800,435 760,438 730,425 C 700,412 682,385 682,355 C 682,330 678,320 700,310 Z",
    // British Isles hint
    "M 430,68 C 440,62 452,66 453,76 C 454,86 444,92 436,88 C 428,84 422,74 430,68 Z",
  ];

  return (
    <>
      {continents.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#8b6b3d"
          fillOpacity="0.12"
          stroke="#c8a96e"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
      ))}
    </>
  );
}

/* ── smooth curved path through waypoints ──────────────────── */
function buildCurvedPath(
  pts: { x: number; y: number }[]
): string {
  if (pts.length < 2) return "";

  // Build a cubic bezier chain with control points offset to suggest sea-arc curves
  let d = `M ${round(pts[0].x)},${round(pts[0].y)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const midX = (p0.x + p1.x) / 2;
    const midY = (p0.y + p1.y) / 2;

    // Perpendicular offset to lift curves off straight line — creates sea-arc feel
    // Alternate above/below for visual variety
    const perpX = -dy * 0.22;
    const perpY = dx * 0.22;
    const sign = i % 2 === 0 ? 1 : -1;

    const cp1x = p0.x + dx * 0.25 + sign * perpX;
    const cp1y = p0.y + dy * 0.25 + sign * perpY;
    const cp2x = midX + sign * perpX * 0.7;
    const cp2y = midY + sign * perpY * 0.7;

    d += ` C ${round(cp1x)},${round(cp1y)} ${round(cp2x)},${round(cp2y)} ${round(p1.x)},${round(p1.y)}`;
  }

  return d;
}

/* ── animated dashes overlay (same path, dashed) ───────────── */
function buildAnimatedDash(key: string, pathD: string, accent: string, active: boolean) {
  const opacity = active ? 1 : 0.18;
  return (
    <g key={`flow-${key}`} style={{ opacity, transition: "opacity 0.5s" }}>
      <path
        d={pathD}
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeOpacity="0.22"
        strokeLinecap="round"
      />
      <path
        d={pathD}
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeOpacity="0.85"
        strokeLinecap="round"
        strokeDasharray="10 18"
        style={{
          animation: `flow-dash 2.8s linear infinite`,
        }}
      />
    </g>
  );
}

/* ── waypoint node ─────────────────────────────────────────── */
function WaypointNode({
  x,
  y,
  label,
  accent,
  active,
  lang,
}: {
  x: number;
  y: number;
  label: { en: string; zh: string };
  accent: string;
  active: boolean;
  lang: "en" | "zh";
}) {
  const op = active ? 1 : 0.22;
  const lx = round(x + 8);
  const ly = round(y - 6);
  return (
    <g style={{ opacity: op, transition: "opacity 0.5s" }}>
      <circle
        cx={round(x)}
        cy={round(y)}
        r="4"
        fill={accent}
        fillOpacity="0.85"
        stroke="#0a0705"
        strokeWidth="1.5"
      />
      <circle
        cx={round(x)}
        cy={round(y)}
        r="7"
        fill="none"
        stroke={accent}
        strokeOpacity="0.35"
        strokeWidth="1"
        style={{ animation: "pulse-ring 2s ease-in-out infinite" }}
      />
      <text
        x={lx}
        y={ly}
        fontSize="8"
        fill={accent}
        fillOpacity="0.9"
        fontFamily="'JetBrains Mono', 'Courier New', monospace"
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        {label[lang]}
      </text>
    </g>
  );
}

/* ── main component ─────────────────────────────────────────── */
type RouteKey = "tea" | "coffee" | "cocoa" | "sugar" | "all";

export default function TradeRoutes() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<RouteKey>("all");

  const chips: { key: RouteKey; label: { en: string; zh: string } }[] = [
    { key: "all",   label: { en: "All Routes",   zh: "全部航路" } },
    { key: "tea",   label: { en: "Tea",           zh: "茶" } },
    { key: "coffee",label: { en: "Coffee",        zh: "咖啡" } },
    { key: "cocoa", label: { en: "Cocoa",         zh: "可可" } },
    { key: "sugar", label: { en: "Sugar",         zh: "糖" } },
  ];

  const selectedRoute = useMemo(() => {
    if (selected === "all") return null;
    return TRADE_ROUTES.find((r) => r.key === selected) ?? null;
  }, [selected]);

  const mappedRoutes = useMemo(() => {
    return TRADE_ROUTES.map((route) => {
      const pts = route.path.map((wp) => ({
        nx: wp.x,
        ny: wp.y,
        px: mapX(wp.x),
        py: mapY(wp.y),
        name: wp.name,
      }));
      const pathD = buildCurvedPath(pts.map((p) => ({ x: p.px, y: p.py })));
      return { ...route, pts, pathD };
    });
  }, []);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16">
      {/* ── section header ── */}
      <div className="mb-10 rise-in">
        <p className="label-mono text-gold-500 mb-2">
          <T v={{ en: "VII · TRADE ROUTES", zh: "第七章 · 贸易航路" }} />
        </p>
        <h2 className="display text-4xl md:text-5xl text-cream-50 mb-4 leading-tight">
          <T v={{ en: "Vessels of Empire", zh: "帝国的容器" }} />
        </h2>
        <div
          className="rule-liquid mb-6"
          style={{ background: "linear-gradient(90deg, #c8a96e 0%, transparent 100%)" }}
        />
        <p className={`text-cream-300 text-base md:text-lg max-w-3xl leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
          <T v={{
            en: "To follow a bean from mountainside to mug is to trace the wiring of globalization. Sugar, tea, coffee and cocoa were never just refreshment — they were the engines and the cargo of the colonial economy, and their trade routes carved the modern world.",
            zh: "跟随一粒豆子从山坡到杯盏，是在追溯全球化的布线。糖、茶、咖啡与可可，从未只是消遣——它们是殖民经济的引擎与货物，而它们的贸易航路，凿刻出了现代世界。",
          }} />
        </p>
      </div>

      {/* ── commodity selector chips ── */}
      <div className="flex flex-wrap gap-2 mb-6">
        {chips.map((chip) => {
          const route = TRADE_ROUTES.find((r) => r.key === chip.key);
          const accent = route?.accent ?? "#c8a96e";
          const isActive = selected === chip.key;
          return (
            <button
              key={chip.key}
              onClick={() => setSelected(chip.key)}
              className={`vessel px-4 py-2 text-xs label-mono transition-all duration-300 rounded-sm border ${
                isActive ? "border-opacity-80" : "border-opacity-20 hover:border-opacity-40"
              }`}
              style={{
                borderColor: isActive ? accent : hexA(accent, 0.3),
                color: isActive ? accent : hexA(accent, 0.6),
                background: isActive ? hexA(accent, 0.1) : "transparent",
                boxShadow: isActive ? `0 0 12px ${hexA(accent, 0.18)}` : "none",
              }}
            >
              <T v={chip.label} />
            </button>
          );
        })}
      </div>

      {/* ── world map SVG ── */}
      <div
        className="w-full overflow-hidden rounded-sm mb-6"
        style={{
          background: "#0a0705",
          border: "1px solid rgba(200,169,110,0.12)",
          boxShadow: "0 4px 40px rgba(0,0,0,0.6)",
        }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          aria-label={lang === "zh" ? "全球贸易航路地图" : "Global beverage trade routes map"}
          style={{ display: "block" }}
        >
          {/* vignette */}
          <defs>
            <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="100%" stopColor="#0a0705" stopOpacity="0.65" />
            </radialGradient>
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes flow-dash {
                from { stroke-dashoffset: 0; }
                to   { stroke-dashoffset: -56; }
              }
              @keyframes pulse-ring {
                0%, 100% { r: 7; opacity: 0.35; }
                50%       { r: 11; opacity: 0.12; }
              }
            `}} />
          </defs>

          {/* graticule */}
          <Graticule />

          {/* continent silhouettes */}
          <Continents />

          {/* routes — base strokes (dim layer) */}
          {mappedRoutes.map((route) => {
            const isActive = selected === "all" || selected === route.key;
            return (
              <path
                key={`base-${route.key}`}
                d={route.pathD}
                fill="none"
                stroke={route.accent}
                strokeWidth="1.2"
                strokeOpacity={isActive ? 0.35 : 0.06}
                strokeLinecap="round"
                style={{ transition: "stroke-opacity 0.5s" }}
              />
            );
          })}

          {/* routes — animated dash overlay */}
          {mappedRoutes.map((route) => {
            const isActive = selected === "all" || selected === route.key;
            return buildAnimatedDash(route.key, route.pathD, route.accent, isActive);
          })}

          {/* waypoint nodes */}
          {mappedRoutes.map((route) => {
            const isActive = selected === "all" || selected === route.key;
            return route.pts.map((pt, i) => (
              <WaypointNode
                key={`node-${route.key}-${i}`}
                x={pt.px}
                y={pt.py}
                label={pt.name}
                accent={route.accent}
                active={isActive}
                lang={lang}
              />
            ));
          })}

          {/* vignette overlay */}
          <rect x="0" y="0" width={W} height={H} fill="url(#vignette)" />

          {/* map caption */}
          <text
            x="12"
            y={H - 10}
            fontSize="7"
            fill="#c8a96e"
            fillOpacity="0.35"
            fontFamily="'JetBrains Mono', monospace"
          >
            {lang === "zh" ? "赤道投影 · 示意性大陆轮廓" : "EQUIRECTANGULAR PROJECTION · EVOCATIVE SILHOUETTES"}
          </text>
        </svg>
      </div>

      {/* ── detail panel ── */}
      {selected !== "all" && selectedRoute ? (
        <div
          className="vessel rounded-sm p-6 mb-8 rise-in"
          style={{
            borderLeft: `3px solid ${selectedRoute.accent}`,
            background: hexA(selectedRoute.accent, 0.04),
            border: `1px solid ${hexA(selectedRoute.accent, 0.18)}`,
            borderLeftWidth: "3px",
            borderLeftColor: selectedRoute.accent,
          }}
        >
          <div className="flex flex-col md:flex-row md:items-start gap-4">
            {/* accent bar */}
            <div
              className="hidden md:block w-1 self-stretch rounded-full flex-shrink-0"
              style={{ background: selectedRoute.accent, opacity: 0.7 }}
            />
            <div className="flex-1">
              {/* commodity name */}
              <h3 className="display text-2xl md:text-3xl mb-1" style={{ color: selectedRoute.accent }}>
                <T v={selectedRoute.commodity} />
              </h3>
              {/* era */}
              <p className="label-mono text-xs mb-4" style={{ color: hexA(selectedRoute.accent, 0.65) }}>
                <T v={{ en: "ERA: ", zh: "时代：" }} />
                <T v={selectedRoute.era} />
              </p>
              {/* waypoint list */}
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedRoute.path.map((wp, i) => (
                  <span
                    key={i}
                    className="label-mono text-xs px-2 py-1 rounded-sm"
                    style={{
                      background: hexA(selectedRoute.accent, 0.1),
                      border: `1px solid ${hexA(selectedRoute.accent, 0.25)}`,
                      color: hexA(selectedRoute.accent, 0.8),
                    }}
                  >
                    {i > 0 && (
                      <span style={{ color: hexA(selectedRoute.accent, 0.4), marginRight: 4 }}>→</span>
                    )}
                    <T v={wp.name} />
                  </span>
                ))}
              </div>
              {/* note */}
              <p className={`text-cream-200 text-sm leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
                <T v={selectedRoute.note} />
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* all-routes overview */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {TRADE_ROUTES.map((route) => (
            <button
              key={route.key}
              onClick={() => setSelected(route.key as RouteKey)}
              className="vessel text-left p-4 rounded-sm transition-all duration-300 hover:scale-[1.02]"
              style={{
                borderLeft: `2px solid ${route.accent}`,
                background: hexA(route.accent, 0.04),
                border: `1px solid ${hexA(route.accent, 0.15)}`,
                borderLeftWidth: "2px",
                borderLeftColor: route.accent,
              }}
            >
              <p className="display text-base mb-1" style={{ color: route.accent }}>
                <T v={route.commodity} />
              </p>
              <p className="label-mono text-xs mb-2" style={{ color: hexA(route.accent, 0.55) }}>
                <T v={route.era} />
              </p>
              <p className={`text-cream-300 text-xs leading-relaxed line-clamp-3 ${lang === "zh" ? "zh" : ""}`}>
                <T v={route.note} />
              </p>
            </button>
          ))}
        </div>
      )}

      {/* ── closing caption ── */}
      <div
        className="vessel rounded-sm p-5"
        style={{ borderTop: "1px solid rgba(200,169,110,0.12)", background: "rgba(200,169,110,0.03)" }}
      >
        <p className={`text-cream-300 text-sm leading-relaxed italic ${lang === "zh" ? "zh" : ""}`}>
          <T v={{
            en: "Drinks were never just refreshment. Sugar, tea, coffee and cocoa were the engines and the cargo of the colonial economy; to follow a bean from mountainside to mug is to trace the wiring of globalization. The sugar route, in particular, encodes something that must be named: it was inseparable from the triangular slave trade, the forced displacement of millions of Africans who produced the sweetness that Europe consumed. The pleasure in the cup had a price that was not paid by those who drank it.",
            zh: "饮品从来不只是消遣。糖、茶、咖啡与可可，是殖民经济的引擎与货物；跟随一粒豆子从山坡到杯盏，是在追溯全球化的布线。糖的航路尤其必须被直言：它与三角奴隶贸易不可分割——数百万被强迫迁离的非洲人，生产出了欧洲所消费的甜蜜。杯中的愉悦，有其代价，而那代价，并非由饮者来偿付。",
          }} />
        </p>
      </div>
    </section>
  );
}
