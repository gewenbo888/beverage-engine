"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useLang, T } from "./lang";
import { FERMENT_DRINKS } from "./content";

/* ─── helpers ─────────────────────────────────────────────── */

function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return `rgba(180,80,80,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(180,80,80,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

/** Logistic-style ABV curve that plateaus: asymptote at min(targetAbv, 15) */
function abvAtTime(t: number, targetAbv: number): number {
  const ceiling = Math.min(targetAbv, 15);
  // slow S-curve: rapid growth 0-70% of fermentation time, plateau after
  const k = 5.5;
  const mid = 0.45;
  const raw = ceiling / (1 + Math.exp(-k * (t - mid)));
  return Math.min(raw, ceiling);
}

/* ─── Bubble type ─────────────────────────────────────────── */
interface Bubble {
  x: number;   // 0..1 relative to vessel interior
  y: number;   // 0..1 (0=top, 1=bottom)
  r: number;
  speed: number;
  wobble: number;
  phase: number;
}

const BUBBLE_COUNT = 28;

function makeBubbles(accent: string, count: number): Bubble[] {
  // Deterministic from index — no Math.random
  return Array.from({ length: count }, (_, i) => {
    const fi = i + 1;
    const x = 0.08 + 0.84 * ((Math.sin(fi * 2.399963) * 0.5 + 0.5));
    const y = 0.1 + 0.9 * ((Math.cos(fi * 1.618034) * 0.5 + 0.5));
    const r = 2.5 + 4.5 * (Math.abs(Math.sin(fi * 0.9)) );
    const speed = 0.0008 + 0.0014 * Math.abs(Math.cos(fi * 1.3));
    const wobble = 0.6 + 0.8 * Math.abs(Math.sin(fi * 0.7));
    const phase = fi * 0.61803;
    return { x, y, r, speed, wobble, phase } as Bubble;
  });
}

function makeSugars(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const fi = i + 1;
    const x = 0.05 + 0.9 * Math.abs(Math.sin(fi * 1.2399));
    const y = 0.55 + 0.4 * Math.abs(Math.cos(fi * 0.9817));
    const r = 3 + 3 * Math.abs(Math.sin(fi * 1.7));
    return { x, y, r };
  });
}

function makeYeasts(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const fi = i + 1;
    const x = 0.1 + 0.8 * Math.abs(Math.sin(fi * 1.8001));
    const y = 0.3 + 0.6 * Math.abs(Math.cos(fi * 1.2345));
    const vx = (Math.sin(fi * 2.1) > 0 ? 1 : -1) * (0.0004 + 0.0004 * Math.abs(Math.cos(fi)));
    const vy = (Math.sin(fi * 1.7) > 0 ? 1 : -1) * (0.0003 + 0.0003 * Math.abs(Math.sin(fi)));
    return { x, y, vx, vy, phase: fi * 0.37 };
  });
}

/* ─── sim state that lives in a ref (not react state for perf) */
interface SimState {
  t: number;          // 0..1 normalised fermentation progress
  running: boolean;
  bubbles: ReturnType<typeof makeBubbles>;
  sugars: ReturnType<typeof makeSugars>;
  yeasts: ReturnType<typeof makeYeasts>;
  frame: number;
}

/* ─── component ───────────────────────────────────────────── */

export default function FermentationSim() {
  const { lang } = useLang();

  const [drinkKey, setDrinkKey] = useState<string>("beer");
  const [running, setRunning] = useState(true);
  const [displayAbv, setDisplayAbv] = useState(0);
  const [displayDays, setDisplayDays] = useState(0);

  const drink = FERMENT_DRINKS.find(d => d.key === drinkKey) ?? FERMENT_DRINKS[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<SimState | null>(null);
  const rafRef = useRef<number>(0);

  // initialise or reset sim state
  const resetSim = useCallback(() => {
    simRef.current = {
      t: 0,
      running: true,
      bubbles: makeBubbles(drink.accent, BUBBLE_COUNT),
      sugars: makeSugars(18),
      yeasts: makeYeasts(12),
      frame: 0,
    };
    setDisplayAbv(0);
    setDisplayDays(0);
    setRunning(true);
  }, [drink.accent]);

  // reset when drink changes
  useEffect(() => {
    resetSim();
  }, [drinkKey, resetSim]);

  // sync running flag into sim ref without resetting
  useEffect(() => {
    if (simRef.current) simRef.current.running = running;
  }, [running]);

  // main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function draw(ts: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const sim = simRef.current;
      if (!sim) return;

      const dpr = window.devicePixelRatio || 1;
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // advance sim
      if (sim.running && sim.t < 1) {
        sim.t = Math.min(1, sim.t + 0.0003);
        sim.frame++;
      }

      const currentAbv = abvAtTime(sim.t, drink.abv);
      const daysElapsed = Math.round(sim.t * (drink.key === "sake" ? 60 : drink.key === "wine" || drink.key === "mead" ? 28 : 14));

      // update react state every 6 frames
      if (sim.frame % 6 === 0) {
        setDisplayAbv(Math.round(currentAbv * 100) / 100);
        setDisplayDays(daysElapsed);
      }

      // ── vessel geometry ────────────────────────────────────
      const vx = W * 0.12;
      const vy = H * 0.06;
      const vw = W * 0.76;
      const vh = H * 0.76;
      const liquidFill = 0.82; // fraction of vessel filled with liquid
      const liquidTop = vy + vh * (1 - liquidFill);
      const liquidBot = vy + vh;

      // liquid color from accent
      const accent = drink.accent;

      // vessel glass body (dark outline)
      ctx.save();
      // carboy shape: slightly wider in middle
      ctx.beginPath();
      ctx.moveTo(vx + vw * 0.25, vy);            // neck left
      ctx.lineTo(vx + vw * 0.75, vy);            // neck right
      ctx.bezierCurveTo(                          // shoulder right
        vx + vw * 0.92, vy + vh * 0.12,
        vx + vw,        vy + vh * 0.35,
        vx + vw,        vy + vh * 0.6
      );
      ctx.bezierCurveTo(                          // belly to base right
        vx + vw,        vy + vh * 0.82,
        vx + vw * 0.9,  vy + vh,
        vx + vw * 0.5,  vy + vh
      );
      ctx.bezierCurveTo(                          // base to belly left
        vx + vw * 0.1,  vy + vh,
        vx,             vy + vh * 0.82,
        vx,             vy + vh * 0.6
      );
      ctx.bezierCurveTo(                          // shoulder left
        vx,             vy + vh * 0.35,
        vx + vw * 0.08, vy + vh * 0.12,
        vx + vw * 0.25, vy
      );
      ctx.closePath();
      ctx.clip();

      // fill bg (dark vessel interior)
      ctx.fillStyle = "#0c0908";
      ctx.fillRect(vx - 2, vy - 2, vw + 4, vh + 4);

      // liquid body
      const liqGrad = ctx.createLinearGradient(vx, liquidTop, vx, liquidBot);
      liqGrad.addColorStop(0, hexA(accent, 0.55));
      liqGrad.addColorStop(0.4, hexA(accent, 0.42));
      liqGrad.addColorStop(1, hexA(accent, 0.28));
      ctx.fillStyle = liqGrad;
      ctx.fillRect(vx, liquidTop, vw, liquidBot - liquidTop);

      // ── SUGAR particles (tiny squares, dissolve as t rises) ─
      const sugarAlpha = Math.max(0, 1 - sim.t * 2.5);
      if (sugarAlpha > 0.01) {
        ctx.fillStyle = `rgba(240,200,100,${sugarAlpha * 0.9})`;
        for (const s of sim.sugars) {
          const px = vx + s.x * vw;
          const py = liquidTop + s.y * (liquidBot - liquidTop);
          const half = s.r * 0.5;
          ctx.fillRect(
            parseFloat((px - half).toFixed(2)),
            parseFloat((py - half).toFixed(2)),
            s.r, s.r
          );
        }
      }

      // ── YEAST cells (drifting ovals) ──────────────────────
      const yeastAlpha = sim.t < 0.9 ? 0.7 : Math.max(0, (1 - sim.t) * 7);
      if (yeastAlpha > 0.02) {
        for (const y of sim.yeasts) {
          // drift with boundary wrap
          y.x += y.vx;
          y.y += y.vy;
          if (y.x < 0.05) y.vx = Math.abs(y.vx);
          if (y.x > 0.95) y.vx = -Math.abs(y.vx);
          if (y.y < 0.05) y.vy = Math.abs(y.vy);
          if (y.y > 0.95) y.vy = -Math.abs(y.vy);

          const px = parseFloat((vx + y.x * vw).toFixed(2));
          const py = parseFloat((liquidTop + y.y * (liquidBot - liquidTop)).toFixed(2));
          const rx = 5;
          const ry = 3.5;

          ctx.beginPath();
          ctx.ellipse(px, py, rx, ry, y.phase, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180,230,160,${yeastAlpha * 0.85})`;
          ctx.fill();
          // budding dot
          ctx.beginPath();
          ctx.arc(
            parseFloat((px + rx * 0.7).toFixed(2)),
            parseFloat((py - ry * 0.5).toFixed(2)),
            2, 0, Math.PI * 2
          );
          ctx.fillStyle = `rgba(200,255,180,${yeastAlpha * 0.6})`;
          ctx.fill();
        }
      }

      // ── CO2 BUBBLES ────────────────────────────────────────
      // bubble rate proportional to fermentation speed (peak around t=0.3)
      const bubbleActivity = sim.t < 0.05 ? 0 : Math.min(1, currentAbv / Math.min(drink.abv, 14)) *
        Math.max(0, 1 - (sim.t - 0.05) * 1.1);
      const frameF = sim.frame;

      for (let i = 0; i < sim.bubbles.length; i++) {
        const b = sim.bubbles[i];
        if (i / sim.bubbles.length > bubbleActivity * 0.9 + 0.1) continue;

        // rise: y decreases each frame, wrap back to bottom
        b.y -= b.speed;
        if (b.y < -0.05) {
          b.y = 0.95 + 0.05 * Math.abs(Math.sin(i * 1.3 + frameF * 0.001));
        }

        const wobX = Math.sin(frameF * 0.04 + b.phase) * b.wobble * 3;
        const px = parseFloat((vx + b.x * vw + wobX).toFixed(2));
        const py = parseFloat((liquidTop + b.y * (liquidBot - liquidTop)).toFixed(2));

        // fade as bubble nears surface
        const surfaceFade = Math.min(1, b.y * 8);
        const alpha = surfaceFade * 0.55 * bubbleActivity;

        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(220,235,255,${alpha * 0.9})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = `rgba(200,220,255,${alpha * 0.18})`;
        ctx.fill();

        // pop flash at surface
        if (b.y < 0.04) {
          ctx.beginPath();
          ctx.arc(px, parseFloat((liquidTop + 6).toFixed(2)), b.r * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,235,255,${(1 - b.y / 0.04) * 0.3})`;
          ctx.fill();
        }
      }

      // liquid surface shimmer
      const shimmerGrad = ctx.createLinearGradient(vx, liquidTop - 3, vx, liquidTop + 6);
      shimmerGrad.addColorStop(0, hexA(accent, 0.0));
      shimmerGrad.addColorStop(0.45, hexA(accent, 0.35));
      shimmerGrad.addColorStop(1, hexA(accent, 0.0));
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(vx, liquidTop - 3, vw, 9);

      ctx.restore();

      // ── vessel glass outline ───────────────────────────────
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(vx + vw * 0.25, vy);
      ctx.lineTo(vx + vw * 0.75, vy);
      ctx.bezierCurveTo(vx + vw * 0.92, vy + vh * 0.12, vx + vw, vy + vh * 0.35, vx + vw, vy + vh * 0.6);
      ctx.bezierCurveTo(vx + vw, vy + vh * 0.82, vx + vw * 0.9, vy + vh, vx + vw * 0.5, vy + vh);
      ctx.bezierCurveTo(vx + vw * 0.1, vy + vh, vx, vy + vh * 0.82, vx, vy + vh * 0.6);
      ctx.bezierCurveTo(vx, vy + vh * 0.35, vx + vw * 0.08, vy + vh * 0.12, vx + vw * 0.25, vy);
      ctx.closePath();
      ctx.strokeStyle = "rgba(200,180,140,0.18)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // glass sheen (left edge)
      const sheenGrad = ctx.createLinearGradient(vx, vy, vx + vw * 0.2, vy);
      sheenGrad.addColorStop(0, "rgba(255,245,220,0.10)");
      sheenGrad.addColorStop(1, "rgba(255,245,220,0)");
      ctx.strokeStyle = sheenGrad;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(vx + vw * 0.07, vy + vh * 0.18);
      ctx.bezierCurveTo(vx + vw * 0.03, vy + vh * 0.35, vx + vw * 0.03, vy + vh * 0.55, vx + vw * 0.06, vy + vh * 0.72);
      ctx.stroke();

      // neck / stopper
      ctx.fillStyle = "rgba(60,48,36,0.9)";
      ctx.fillRect(vx + vw * 0.3, vy - 18, vw * 0.4, 20);
      ctx.strokeStyle = "rgba(180,160,110,0.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(vx + vw * 0.3, vy - 18, vw * 0.4, 20);

      // airlock dot on stopper
      ctx.beginPath();
      ctx.arc(
        parseFloat((vx + vw * 0.5).toFixed(2)),
        parseFloat((vy - 8).toFixed(2)),
        3.5, 0, Math.PI * 2
      );
      ctx.fillStyle = hexA(accent, 0.7);
      ctx.fill();

      ctx.restore();

      // ── ABV meter (right side) ─────────────────────────────
      const meterX = vx + vw + 20;
      const meterW = 16;
      const meterH = vh * 0.82;
      const meterY = liquidTop;

      // track
      ctx.fillStyle = "rgba(40,30,20,0.7)";
      const mR = 6;
      const mX = parseFloat(meterX.toFixed(2));
      const mY = parseFloat(meterY.toFixed(2));
      ctx.beginPath();
      ctx.roundRect(mX, mY, meterW, meterH, mR);
      ctx.fill();

      // fill — fraction of 15% ceiling (hard ceiling visual)
      const abvFrac = Math.min(currentAbv / 15, 1);
      const fillH = meterH * abvFrac;
      const fillY = meterY + meterH - fillH;
      if (fillH > 1) {
        const fillGrad = ctx.createLinearGradient(mX, fillY, mX, mY + meterH);
        fillGrad.addColorStop(0, hexA(accent, 0.9));
        fillGrad.addColorStop(1, hexA(accent, 0.4));
        ctx.fillStyle = fillGrad;
        ctx.beginPath();
        ctx.roundRect(
          parseFloat(mX.toFixed(2)),
          parseFloat(fillY.toFixed(2)),
          meterW,
          parseFloat(fillH.toFixed(2)),
          mR
        );
        ctx.fill();
      }

      // 15% ceiling marker
      const ceilY = parseFloat((meterY + meterH * (1 - 15 / 15)).toFixed(2));
      ctx.strokeStyle = "rgba(255,120,120,0.55)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(mX - 4, ceilY);
      ctx.lineTo(mX + meterW + 4, ceilY);
      ctx.stroke();
      ctx.setLineDash([]);

      // label 15%
      ctx.fillStyle = "rgba(255,140,140,0.7)";
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText("15%", mX + meterW + 5, parseFloat((ceilY + 3).toFixed(2)));

      // ABV value label
      ctx.fillStyle = hexA(accent, 0.95);
      ctx.font = "bold 11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        currentAbv.toFixed(1) + "%",
        parseFloat((mX + meterW / 2).toFixed(2)),
        parseFloat((meterY - 8).toFixed(2))
      );

      // meter caption
      ctx.fillStyle = "rgba(200,180,140,0.5)";
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText("ABV", parseFloat((mX + meterW / 2).toFixed(2)), parseFloat((meterY + meterH + 14).toFixed(2)));

      rafRef.current = requestAnimationFrame(draw);
    }

    // ensure canvas DPR sizing
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };
    resize();

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [drinkKey, drink]);

  const handleSelect = (key: string) => {
    cancelAnimationFrame(rafRef.current);
    setDrinkKey(key);
  };

  const handlePlayPause = () => {
    setRunning(r => !r);
  };

  const handleRestart = () => {
    resetSim();
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16">

      {/* section header */}
      <div className="mb-10">
        <p className="label-mono text-wine-400 mb-2">§ 07</p>
        <h2 className="display text-cream-50 text-3xl md:text-4xl mb-3">
          <T v={{ en: "Fermentation", zh: "发酵" }} />
        </h2>
        <p className="text-cream-300/70 text-sm leading-relaxed max-w-2xl">
          <T v={{
            en: "Humanity's first biotechnology — handing a liquid to invisible microbes and trusting them to return it transformed.",
            zh: "人类的第一项生物技术——把一份液体交给看不见的微生物，并信任它们将它转化后归还。",
          }} />
        </p>
        <div className="rule-liquid mt-5" />
      </div>

      {/* drink selector */}
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Select drink">
        {FERMENT_DRINKS.map(d => {
          const active = d.key === drinkKey;
          return (
            <button
              key={d.key}
              onClick={() => handleSelect(d.key)}
              className={[
                "vessel px-4 py-1.5 text-sm font-mono tracking-wide transition-all duration-200",
                active ? "opacity-100 scale-105" : "opacity-50 hover:opacity-80",
              ].join(" ")}
              style={{
                borderColor: active ? d.accent : "rgba(200,180,140,0.15)",
                color: active ? d.accent : "rgb(var(--cream-300))",
                boxShadow: active ? `0 0 14px ${d.accent}40` : "none",
              }}
            >
              <span className={lang === "zh" ? "zh" : ""}>{d.name[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">

        {/* left: canvas */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-full" style={{ paddingBottom: "72%" }}>
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full rounded-xl"
              style={{ background: "#0c0805" }}
              aria-label="Fermentation vessel simulation"
            />
          </div>

          {/* controls */}
          <div className="flex gap-3 items-center">
            <button
              onClick={handlePlayPause}
              className="vessel px-5 py-2 text-xs font-mono tracking-widest text-cream-300 hover:text-cream-50 transition"
              style={{ borderColor: "rgba(200,180,140,0.2)" }}
            >
              {running ? (
                <T v={{ en: "PAUSE", zh: "暂停" }} />
              ) : (
                <T v={{ en: "PLAY", zh: "继续" }} />
              )}
            </button>
            <button
              onClick={handleRestart}
              className="vessel px-5 py-2 text-xs font-mono tracking-widest text-cream-300 hover:text-cream-50 transition"
              style={{ borderColor: "rgba(200,180,140,0.2)" }}
            >
              <T v={{ en: "RESTART", zh: "重置" }} />
            </button>
          </div>

          {/* caption */}
          <p className="text-center text-cream-500/50 text-xs italic max-w-sm leading-relaxed">
            <T v={{
              en: "Fermentation is humanity's first biotechnology — alive, a little magical.",
              zh: "发酵是人类第一项生物技术——活的，带一点神奇。",
            }} />
          </p>
        </div>

        {/* right: readouts */}
        <div className="flex flex-col gap-5">

          {/* live metrics */}
          <div className="glass p-5 rounded-xl grid grid-cols-2 gap-4">
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Live ABV", zh: "实时酒精度" }} />
              </p>
              <p className="tnum text-cream-50 text-3xl font-bold" style={{ color: drink.accent }}>
                {displayAbv.toFixed(1)}
                <span className="text-base font-normal text-cream-400/60 ml-1">%</span>
              </p>
            </div>
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Days elapsed", zh: "已过天数" }} />
              </p>
              <p className="tnum text-cream-50 text-3xl font-bold">
                {displayDays}
                <span className="text-base font-normal text-cream-400/60 ml-1">
                  <T v={{ en: "d", zh: "天" }} />
                </span>
              </p>
            </div>
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Target ABV", zh: "目标酒精度" }} />
              </p>
              <p className="tnum text-cream-200 text-lg font-semibold">
                {drink.abv}
                <span className="text-sm font-normal text-cream-400/50 ml-1">%</span>
              </p>
            </div>
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Ceiling", zh: "上限" }} />
              </p>
              <p className="tnum text-red-400/80 text-lg font-semibold">
                ~15<span className="text-sm font-normal ml-1">%</span>
              </p>
            </div>
          </div>

          {/* drink info */}
          <div className="glass p-5 rounded-xl space-y-4">
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Source sugar", zh: "糖的来源" }} />
              </p>
              <p className="text-cream-200 text-sm leading-snug">
                <T v={drink.source} />
              </p>
            </div>
            <div className="rule-liquid" />
            <div>
              <p className="label-mono text-cream-500/50 text-[10px] mb-1">
                <T v={{ en: "Microbe", zh: "微生物" }} />
              </p>
              <p className="text-cream-200 text-sm leading-snug">
                <T v={drink.microbe} />
              </p>
            </div>
          </div>

          {/* legend */}
          <div className="glass p-4 rounded-xl">
            <p className="label-mono text-cream-500/50 text-[10px] mb-3">
              <T v={{ en: "Legend", zh: "图例" }} />
            </p>
            <div className="space-y-2 text-xs text-cream-300/70">
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-sm" style={{ background: "rgba(240,200,100,0.8)" }} />
                <T v={{ en: "Sugar (consumed over time)", zh: "糖（随时间被消耗）" }} />
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full border border-green-400/60" style={{ background: "rgba(180,230,160,0.5)" }} />
                <T v={{ en: "Yeast cells (drifting, budding)", zh: "酵母细胞（漂浮、出芽）" }} />
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full border border-blue-200/50" style={{ background: "rgba(200,220,255,0.15)" }} />
                <T v={{ en: "CO₂ bubbles (rising, popping)", zh: "二氧化碳气泡（上升、破裂）" }} />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="inline-block w-4 h-px" style={{ background: "rgba(255,120,120,0.55)", borderTop: "1px dashed rgba(255,120,120,0.55)" }} />
                <T v={{ en: "15% ABV ceiling (yeast die)", zh: "15% 酒精度上限（酵母死亡）" }} />
              </div>
            </div>
          </div>

          {/* honest note */}
          <div
            className="grid-fine p-4 rounded-xl border"
            style={{ borderColor: "rgba(178,58,91,0.25)", background: "rgba(178,58,91,0.07)" }}
          >
            <p className="label-mono text-wine-400 text-[10px] mb-2">
              <T v={{ en: "Note on the ceiling", zh: "关于上限的说明" }} />
            </p>
            <p className="text-cream-300/75 text-xs leading-relaxed">
              <T v={{
                en: "Fermentation hits a hard ceiling around 15% ABV — the yeast poison themselves on their own alcohol. To go higher, you need distillation: boiling the ferment so alcohol rises as vapor and is captured at a far greater concentration. That is the next chapter.",
                zh: "发酵会在约 15% 酒精度碰到一道硬上限——酵母在自己产生的酒精中毒死自己。要超越这道关，你需要蒸馏：将发酵液加热，使酒精化作蒸气升起，以高得多的浓度被捕获。那是下一章。",
              }} />
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
