"use client";

import { useEffect, useRef, useState } from "react";
import { useLang, T } from "./lang";
import { SPIRITS } from "./content";

/* ── hex → rgba, NaN-guarded ─────────────────────────────────────────── */
function hexA(hex: string, a: number): string {
  const c = hex.replace("#", "");
  if (c.length !== 6) return `rgba(180,140,60,${a})`;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(180,140,60,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

/* ── lerp ────────────────────────────────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/* ── SVG path helpers ────────────────────────────────────────────────── */
function fx(n: number) { return n.toFixed(2); }

/* ── Copper pot still: key geometry constants ──────────────────────────
   Coordinate space: 320 × 460 viewBox
   Boiler (pot): ellipse + fat body, bottom center
   Swan neck: curves up from top of pot
   Lyne arm: goes right from neck top
   Condenser coil: right side, serpentine
   Spirit safe: small vessel bottom-right
──────────────────────────────────────────────────────────────────────── */

const VW = 320;
const VH = 460;

/* Boiler body */
const POT_CX = 110;
const POT_TOP_Y = 220;
const POT_BOT_Y = 360;
const POT_TOP_RX = 52;
const POT_BOT_RX = 68;

/* Flame base */
const FLAME_Y = 378;
const FLAME_CX = 110;

/* Neck: rises from pot top to lyne arm junction */
const NECK_BASE_X = 110;
const NECK_BASE_Y = 218;
const NECK_TIP_X = 132;
const NECK_TIP_Y = 118;

/* Lyne arm: gentle downward slope to condenser */
const LYNE_START_X = 132;
const LYNE_START_Y = 118;
const LYNE_END_X = 218;
const LYNE_END_Y = 140;

/* Condenser coil column: x=220-300, y=140-380 */
const COIL_X = 258;
const COIL_TOP_Y = 148;
const COIL_BOT_Y = 360;

/* Spirit safe: bottom right */
const SAFE_X = 238;
const SAFE_TOP_Y = 360;
const SAFE_BOT_Y = 420;
const SAFE_W = 42;

/* ── Component ────────────────────────────────────────────────────────── */
export default function DistillationStill() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<string>("whisky");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const tickRef = useRef<number>(0);

  const spirit = SPIRITS.find((s) => s.key === activeKey) ?? SPIRITS[0];
  const accent = spirit.accent;

  /* ── Animation via rAF after mount ─────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* vapor particles rising up the swan neck path */
    type Particle = { t: number; lane: number; alpha: number; size: number };
    const particles: Particle[] = [];
    for (let i = 0; i < 18; i++) {
      particles.push({
        t: i / 18,
        lane: (i % 3) - 1,
        alpha: 0.3 + (i % 4) * 0.1,
        size: 1.8 + (i % 3) * 0.9,
      });
    }

    /* droplet drips into safe */
    type Drip = { y: number; alpha: number; active: boolean };
    const drips: Drip[] = [
      { y: COIL_BOT_Y + 2, alpha: 0, active: false },
      { y: COIL_BOT_Y + 2, alpha: 0, active: false },
    ];
    let dripTimer = 0;

    function draw(tick: number) {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* ── Flame flicker ──────────────────────────────────────────── */
      const flicker = 0.85 + 0.15 * Math.sin(tick * 0.07);
      const flicker2 = 0.8 + 0.2 * Math.sin(tick * 0.11 + 1.4);

      // Outer flame
      const flameGrad = ctx.createRadialGradient(
        FLAME_CX, FLAME_Y - 18 * flicker, 2,
        FLAME_CX, FLAME_Y, 26
      );
      flameGrad.addColorStop(0, "rgba(255,240,160,0.95)");
      flameGrad.addColorStop(0.3, "rgba(255,160,40,0.85)");
      flameGrad.addColorStop(0.7, "rgba(220,60,10,0.5)");
      flameGrad.addColorStop(1, "rgba(180,30,0,0)");
      ctx.beginPath();
      ctx.ellipse(
        FLAME_CX, FLAME_Y - 8 * flicker,
        18 * flicker2, 28 * flicker,
        0, 0, Math.PI * 2
      );
      ctx.fillStyle = flameGrad;
      ctx.fill();

      // Inner core
      const innerGrad = ctx.createRadialGradient(
        FLAME_CX, FLAME_Y - 12 * flicker, 1,
        FLAME_CX, FLAME_Y - 4, 10
      );
      innerGrad.addColorStop(0, "rgba(255,255,220,1)");
      innerGrad.addColorStop(1, "rgba(255,200,60,0)");
      ctx.beginPath();
      ctx.ellipse(
        FLAME_CX, FLAME_Y - 10 * flicker,
        7 * flicker2, 14 * flicker,
        0, 0, Math.PI * 2
      );
      ctx.fillStyle = innerGrad;
      ctx.fill();

      /* ── Vapor particles rising through neck ───────────────────── */
      for (const p of particles) {
        p.t = (p.t + 0.004) % 1;
        // Path: from pot top, curve up swan neck, along lyne arm
        const t = p.t;
        let px: number, py: number;
        if (t < 0.55) {
          // neck portion: bezier from (110,215) to (132,118)
          const nt = t / 0.55;
          const cp1x = 108, cp1y = 165;
          const cp2x = 118, cp2y = 125;
          const bmt = nt;
          px = Math.pow(1 - bmt, 3) * NECK_BASE_X + 3 * Math.pow(1 - bmt, 2) * bmt * cp1x + 3 * (1 - bmt) * bmt * bmt * cp2x + bmt * bmt * bmt * NECK_TIP_X;
          py = Math.pow(1 - bmt, 3) * NECK_BASE_Y + 3 * Math.pow(1 - bmt, 2) * bmt * cp1y + 3 * (1 - bmt) * bmt * bmt * cp2y + bmt * bmt * bmt * NECK_TIP_Y;
        } else {
          // lyne arm: straight-ish from tip to condenser
          const lt = (t - 0.55) / 0.45;
          px = lerp(LYNE_START_X, LYNE_END_X, lt);
          py = lerp(LYNE_START_Y, LYNE_END_Y, lt);
        }
        px += p.lane * 3;

        const fade = p.t < 0.08 ? p.t / 0.08 : (p.t > 0.88 ? (1 - p.t) / 0.12 : 1);
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,210,255,${p.alpha * fade * 0.7})`;
        ctx.fill();
      }

      /* ── Drip animation ─────────────────────────────────────────── */
      dripTimer++;
      if (dripTimer > 48) {
        dripTimer = 0;
        const slot = drips.findIndex((d) => !d.active);
        if (slot >= 0) {
          drips[slot] = { y: COIL_BOT_Y + 4, alpha: 0.9, active: true };
        }
      }
      for (const drip of drips) {
        if (!drip.active) continue;
        drip.y += 1.6;
        drip.alpha -= 0.02;
        if (drip.y > SAFE_TOP_Y + 8 || drip.alpha <= 0) {
          drip.active = false;
          continue;
        }
        // teardrop shape
        ctx.beginPath();
        ctx.arc(COIL_X, drip.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = hexA(accent, drip.alpha);
        ctx.fill();
      }

      /* ── Spirit level in safe vessel ───────────────────────────── */
      const safeH = SAFE_BOT_Y - SAFE_TOP_Y;
      const fillLevel = 0.35 + 0.12 * Math.sin(tick * 0.03);
      const fillY = SAFE_TOP_Y + safeH * (1 - fillLevel);
      const safeFillGrad = ctx.createLinearGradient(SAFE_X, fillY, SAFE_X, SAFE_BOT_Y);
      safeFillGrad.addColorStop(0, hexA(accent, 0.4));
      safeFillGrad.addColorStop(1, hexA(accent, 0.75));
      ctx.beginPath();
      ctx.rect(SAFE_X - SAFE_W / 2, fillY, SAFE_W, SAFE_BOT_Y - fillY);
      ctx.fillStyle = safeFillGrad;
      ctx.fill();

      // gentle shimmer on liquid surface
      const shimX = (SAFE_X - SAFE_W / 2) + 4 + 8 * Math.sin(tick * 0.05);
      ctx.beginPath();
      ctx.moveTo(shimX, fillY + 1);
      ctx.lineTo(shimX + 12, fillY + 1);
      ctx.strokeStyle = hexA(accent, 0.9);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function loop() {
      tickRef.current += 1;
      draw(tickRef.current);
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [accent]);

  /* ── ABV gauge: fraction of 0–60% scale ────────────────────────────── */
  const SCALE_MAX = 60;
  const FERMENT_CEIL = 15;
  const fermentPct = (FERMENT_CEIL / SCALE_MAX) * 100;
  const spiritPct = (spirit.abv / SCALE_MAX) * 100;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-12">
      {/* Section header */}
      <div className="mb-8">
        <div className="label-mono text-gold-400 mb-2 rise-in">
          <T v={{ en: "08 · Distilled Spirits", zh: "08 · 蒸馏烈酒" }} />
        </div>
        <h2 className="display text-3xl md:text-4xl text-cream-50 mb-3 rise-in">
          <T v={{ en: "The Copper Still", zh: "铜制蒸馏器" }} />
        </h2>
        <p className="text-cream-300 text-base md:text-lg max-w-2xl rise-in" style={{ lineHeight: 1.7 }}>
          <T v={{
            en: "Alcohol boils at 78°C, below water's 100°C. Heat a fermented wash and alcohol rises first — a vapor captured, cooled, and collected far stronger than before. This is how chemistry broke the 15% ceiling.",
            zh: "酒精的沸点是 78°C，低于水的 100°C。加热发酵液，酒精率先升腾——蒸气被捕获、冷却、收集，远比起初浓烈。这就是化学突破 15% 上限的方式。",
          }} />
        </p>
      </div>

      {/* Main grid: still + controls */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">

        {/* ── LEFT: SVG still diagram + canvas overlay ──────────────────── */}
        <div className="relative flex flex-col items-center">
          <div className="relative w-full max-w-[340px] mx-auto" style={{ aspectRatio: "320/460" }}>

            {/* Canvas for animated flame, vapor, drips */}
            <canvas
              ref={canvasRef}
              width={VW}
              height={VH}
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ zIndex: 2 }}
            />

            {/* SVG: static structure */}
            <svg
              viewBox={`0 0 ${VW} ${VH}`}
              className="absolute inset-0 w-full h-full"
              style={{ zIndex: 1 }}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Copper gradient for still body */}
                <linearGradient id="copper-body" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7a4a1a" />
                  <stop offset="30%" stopColor="#c08030" />
                  <stop offset="55%" stopColor="#e8a845" />
                  <stop offset="80%" stopColor="#b06828" />
                  <stop offset="100%" stopColor="#6a3a10" />
                </linearGradient>
                <linearGradient id="copper-neck" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6a3a10" />
                  <stop offset="40%" stopColor="#c08030" />
                  <stop offset="70%" stopColor="#e8a845" />
                  <stop offset="100%" stopColor="#8a5020" />
                </linearGradient>
                <linearGradient id="copper-arm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9a6020" />
                  <stop offset="50%" stopColor="#d09040" />
                  <stop offset="100%" stopColor="#7a4a18" />
                </linearGradient>
                <linearGradient id="safe-glass" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(180,160,120,0.18)" />
                  <stop offset="40%" stopColor="rgba(220,200,160,0.28)" />
                  <stop offset="100%" stopColor="rgba(120,100,70,0.15)" />
                </linearGradient>
                <linearGradient id="pot-sheen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(240,200,120,0.18)" />
                  <stop offset="100%" stopColor="rgba(60,30,10,0.22)" />
                </linearGradient>
                <filter id="glow-gold">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>

                {/* Coil clip */}
                <clipPath id="coil-clip">
                  <rect x="215" y="130" width="100" height="260" />
                </clipPath>
              </defs>

              {/* ── Base / heat plate ───────────────────────────────── */}
              <rect
                x={fx(POT_CX - POT_BOT_RX - 6)} y={fx(FLAME_Y - 2)}
                width={fx((POT_BOT_RX + 6) * 2)} height="12"
                rx="4" ry="4"
                fill="url(#copper-body)" opacity="0.7"
              />

              {/* ── Pot boiler body (trapezoid-like) ───────────────── */}
              <path
                d={`M ${fx(POT_CX - POT_TOP_RX)} ${fx(POT_TOP_Y)}
                    Q ${fx(POT_CX - POT_TOP_RX - 8)} ${fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.5))}
                      ${fx(POT_CX - POT_BOT_RX)} ${fx(POT_BOT_Y)}
                    L ${fx(POT_CX + POT_BOT_RX)} ${fx(POT_BOT_Y)}
                    Q ${fx(POT_CX + POT_TOP_RX + 8)} ${fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.5))}
                      ${fx(POT_CX + POT_TOP_RX)} ${fx(POT_TOP_Y)} Z`}
                fill="url(#copper-body)"
                stroke="#8a5020"
                strokeWidth="1.5"
              />
              {/* sheen overlay */}
              <path
                d={`M ${fx(POT_CX - POT_TOP_RX)} ${fx(POT_TOP_Y)}
                    Q ${fx(POT_CX - POT_TOP_RX - 8)} ${fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.5))}
                      ${fx(POT_CX - POT_BOT_RX)} ${fx(POT_BOT_Y)}
                    L ${fx(POT_CX + POT_BOT_RX)} ${fx(POT_BOT_Y)}
                    Q ${fx(POT_CX + POT_TOP_RX + 8)} ${fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.5))}
                      ${fx(POT_CX + POT_TOP_RX)} ${fx(POT_TOP_Y)} Z`}
                fill="url(#pot-sheen)"
              />

              {/* Pot top ellipse cap */}
              <ellipse
                cx={fx(POT_CX)} cy={fx(POT_TOP_Y)}
                rx={fx(POT_TOP_RX)} ry="9"
                fill="url(#copper-neck)"
                stroke="#7a4810"
                strokeWidth="1.2"
              />
              {/* Pot bottom ellipse */}
              <ellipse
                cx={fx(POT_CX)} cy={fx(POT_BOT_Y)}
                rx={fx(POT_BOT_RX)} ry="7"
                fill="#6a3a10"
                stroke="#4a2808"
                strokeWidth="1"
              />

              {/* Wash fill visible through "window" */}
              <ellipse
                cx={fx(POT_CX)} cy={fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.62))}
                rx={fx(lerp(POT_TOP_RX, POT_BOT_RX, 0.5) - 8)} ry="22"
                fill="rgba(80,60,20,0.38)"
              />

              {/* Rivets */}
              {([0.25, 0.5, 0.75] as number[]).map((f, i) => (
                <circle
                  key={i}
                  cx={fx(POT_CX - POT_BOT_RX + 10)}
                  cy={fx(lerp(POT_TOP_Y + 20, POT_BOT_Y - 20, f))}
                  r="3"
                  fill="#e8b060"
                  stroke="#7a4810"
                  strokeWidth="0.8"
                />
              ))}
              {([0.3, 0.6] as number[]).map((f, i) => (
                <circle
                  key={i + 10}
                  cx={fx(POT_CX + POT_BOT_RX - 12)}
                  cy={fx(lerp(POT_TOP_Y + 20, POT_BOT_Y - 20, f))}
                  r="3"
                  fill="#e8b060"
                  stroke="#7a4810"
                  strokeWidth="0.8"
                />
              ))}

              {/* ── Swan neck ────────────────────────────────────────── */}
              {/* Outer wall left */}
              <path
                d={`M ${fx(NECK_BASE_X - 18)} ${fx(NECK_BASE_Y)}
                    C ${fx(NECK_BASE_X - 16)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.38))}
                      ${fx(NECK_TIP_X - 14)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.65))}
                      ${fx(NECK_TIP_X - 8)} ${fx(NECK_TIP_Y + 4)}`}
                fill="none"
                stroke="url(#copper-neck)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Outer wall right */}
              <path
                d={`M ${fx(NECK_BASE_X + 18)} ${fx(NECK_BASE_Y)}
                    C ${fx(NECK_BASE_X + 16)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.38))}
                      ${fx(NECK_TIP_X + 14)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.65))}
                      ${fx(NECK_TIP_X + 8)} ${fx(NECK_TIP_Y + 4)}`}
                fill="none"
                stroke="#7a4810"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Center channel (interior) */}
              <path
                d={`M ${fx(NECK_BASE_X)} ${fx(NECK_BASE_Y)}
                    C ${fx(NECK_BASE_X - 2)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.38))}
                      ${fx(NECK_TIP_X)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.65))}
                      ${fx(NECK_TIP_X)} ${fx(NECK_TIP_Y + 4)}`}
                fill="none"
                stroke="rgba(200,240,255,0.10)"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Vapor flow dashed path (CSS animated) */}
              <path
                className="flow"
                d={`M ${fx(NECK_BASE_X)} ${fx(NECK_BASE_Y - 6)}
                    C ${fx(NECK_BASE_X - 2)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.4))}
                      ${fx(NECK_TIP_X)} ${fx(lerp(NECK_BASE_Y, NECK_TIP_Y, 0.66))}
                      ${fx(NECK_TIP_X)} ${fx(NECK_TIP_Y + 2)}
                    L ${fx(LYNE_END_X)} ${fx(LYNE_END_Y)}`}
                fill="none"
                stroke="rgba(200,220,255,0.35)"
                strokeWidth="2"
                strokeDasharray="6 8"
              />

              {/* ── Lyne arm ─────────────────────────────────────────── */}
              <line
                x1={fx(NECK_TIP_X - 6)} y1={fx(NECK_TIP_Y + 2)}
                x2={fx(LYNE_END_X + 2)} y2={fx(LYNE_END_Y - 1)}
                stroke="url(#copper-arm)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <line
                x1={fx(NECK_TIP_X - 6)} y1={fx(NECK_TIP_Y + 2)}
                x2={fx(LYNE_END_X + 2)} y2={fx(LYNE_END_Y - 1)}
                stroke="rgba(220,190,100,0.18)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* ── Condenser casing (cooling water jacket) ──────────── */}
              <rect
                x="222" y={fx(COIL_TOP_Y - 8)}
                width="70" height={fx(COIL_BOT_Y - COIL_TOP_Y + 16)}
                rx="10" ry="10"
                fill="rgba(30,50,70,0.60)"
                stroke="rgba(80,130,160,0.5)"
                strokeWidth="1.5"
              />
              {/* water surface shimmer */}
              <line
                x1="230" y1={fx(COIL_TOP_Y - 2)}
                x2="284" y2={fx(COIL_TOP_Y - 2)}
                stroke="rgba(100,180,220,0.35)"
                strokeWidth="1.5"
              />
              {/* COLD label */}
              <text
                x="257" y={fx(COIL_TOP_Y + 12)}
                textAnchor="middle"
                fontSize="7"
                fill="rgba(100,180,220,0.6)"
                fontFamily="monospace"
              >COLD</text>

              {/* Condenser coil (serpentine) */}
              {[0, 1, 2, 3, 4].map((i) => {
                const cy = lerp(COIL_TOP_Y + 25, COIL_BOT_Y - 20, i / 4);
                const isEven = i % 2 === 0;
                const x1 = isEven ? 234 : 278;
                const x2 = isEven ? 278 : 234;
                return (
                  <g key={i}>
                    <line
                      x1={fx(x1)} y1={fx(cy)}
                      x2={fx(x2)} y2={fx(cy)}
                      stroke="url(#copper-arm)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    {i < 4 && (
                      <path
                        d={isEven
                          ? `M ${fx(x2)} ${fx(cy)} Q ${fx(x2 + 10)} ${fx(lerp(cy, lerp(COIL_TOP_Y + 25, COIL_BOT_Y - 20, (i + 1) / 4), 0.5))} ${fx(x2)} ${fx(lerp(COIL_TOP_Y + 25, COIL_BOT_Y - 20, (i + 1) / 4))}`
                          : `M ${fx(x2)} ${fx(cy)} Q ${fx(x2 - 10)} ${fx(lerp(cy, lerp(COIL_TOP_Y + 25, COIL_BOT_Y - 20, (i + 1) / 4), 0.5))} ${fx(x2)} ${fx(lerp(COIL_TOP_Y + 25, COIL_BOT_Y - 20, (i + 1) / 4))}`}
                        fill="none"
                        stroke="url(#copper-arm)"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}

              {/* Condenser outlet pipe to safe */}
              <line
                x1={fx(COIL_X)} y1={fx(COIL_BOT_Y)}
                x2={fx(COIL_X)} y2={fx(SAFE_TOP_Y - 2)}
                stroke="#c08030"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* ── Spirit safe vessel ──────────────────────────────────── */}
              <rect
                x={fx(SAFE_X - SAFE_W / 2)} y={fx(SAFE_TOP_Y)}
                width={fx(SAFE_W)} height={fx(SAFE_BOT_Y - SAFE_TOP_Y)}
                rx="4" ry="4"
                fill="url(#safe-glass)"
                stroke="rgba(200,180,100,0.45)"
                strokeWidth="1.5"
              />
              {/* glass reflection */}
              <rect
                x={fx(SAFE_X - SAFE_W / 2 + 4)} y={fx(SAFE_TOP_Y + 6)}
                width="5" height={fx((SAFE_BOT_Y - SAFE_TOP_Y) * 0.6)}
                rx="2" ry="2"
                fill="rgba(255,245,220,0.18)"
              />
              {/* safe label */}
              <text
                x={fx(SAFE_X)} y={fx(SAFE_BOT_Y + 14)}
                textAnchor="middle"
                fontSize="7"
                fill="rgba(220,180,80,0.7)"
                fontFamily="monospace"
              >spirit safe</text>

              {/* ABV% label on safe */}
              <text
                x={fx(SAFE_X)} y={fx(SAFE_TOP_Y - 6)}
                textAnchor="middle"
                fontSize="8.5"
                fill={accent}
                fontFamily="monospace"
                fontWeight="700"
              >{spirit.abv}%</text>

              {/* ── Labels ────────────────────────────────────────────── */}
              <text x="18" y={fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.45))} fontSize="8" fill="rgba(220,190,100,0.7)" fontFamily="monospace">wash</text>
              <line x1="46" y1={fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.45))} x2={fx(POT_CX - POT_BOT_RX + 4)} y2={fx(lerp(POT_TOP_Y, POT_BOT_Y, 0.45))} stroke="rgba(220,190,100,0.3)" strokeWidth="0.8" strokeDasharray="3 3" />
              <text x="18" y={fx(NECK_BASE_Y - 30)} fontSize="8" fill="rgba(200,220,255,0.6)" fontFamily="monospace">vapor</text>
              <line x1="46" y1={fx(NECK_BASE_Y - 31)} x2={fx(NECK_BASE_X - 14)} y2={fx(NECK_BASE_Y - 31)} stroke="rgba(200,220,255,0.3)" strokeWidth="0.8" strokeDasharray="3 3" />
              <text x="18" y="120" fontSize="8" fill="rgba(200,220,255,0.6)" fontFamily="monospace">lyne arm</text>
              <line x1="62" y1="119" x2={fx(LYNE_START_X - 2)} y2="119" stroke="rgba(200,220,255,0.3)" strokeWidth="0.8" strokeDasharray="3 3" />
              <text x="18" y={fx(FLAME_Y + 12)} fontSize="8" fill="rgba(255,160,40,0.65)" fontFamily="monospace">flame</text>
            </svg>
          </div>

          {/* explainer caption below still */}
          <p className="text-cream-300/70 text-xs text-center max-w-[300px] mt-3 italic" style={{ lineHeight: 1.6 }}>
            <T v={{
              en: "A spirit is the same simple molecule as in beer, merely gathered — to change a drink's meaning, sometimes you only change its dose.",
              zh: "烈酒与啤酒中是同一个简单分子，只是被聚集起来——要改变一种饮品的意义，有时你只需改变它的剂量。",
            }} />
          </p>
        </div>

        {/* ── RIGHT: Spirit selector + ABV gauge + detail panel ─────────── */}
        <div className="flex flex-col gap-6">

          {/* Spirit selector chips */}
          <div>
            <div className="label-mono text-cream-500/70 mb-3">
              <T v={{ en: "Select a spirit", zh: "选择烈酒" }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SPIRITS.map((s) => {
                const active = s.key === activeKey;
                return (
                  <button
                    key={s.key}
                    onClick={() => setActiveKey(s.key)}
                    className="vessel text-left p-3 transition-all duration-200"
                    style={{
                      borderColor: active ? s.accent : "rgba(120,90,40,0.35)",
                      background: active ? hexA(s.accent, 0.12) : "rgba(20,14,8,0.7)",
                      boxShadow: active ? `0 0 12px ${hexA(s.accent, 0.25)}` : "none",
                    }}
                  >
                    <div
                      className="label-mono text-xs font-semibold mb-1"
                      style={{ color: active ? s.accent : "rgba(200,175,120,0.8)" }}
                    >
                      {lang === "zh"
                        ? <span className="zh">{s.name.zh}</span>
                        : s.name.en}
                    </div>
                    <div className="text-cream-500/60 text-xs">
                      {lang === "zh"
                        ? <span className="zh">{s.region.zh}</span>
                        : s.region.en}
                    </div>
                    <div
                      className="tnum text-xs mt-1 font-semibold"
                      style={{ color: s.accent }}
                    >
                      {s.abv}% ABV
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ABV gauge */}
          <div>
            <div className="label-mono text-cream-500/70 mb-3">
              <T v={{ en: "Alcohol by volume — fermentation ceiling vs. distillate", zh: "酒精含量——发酵上限 vs 馏出液" }} />
            </div>
            <div className="relative h-8 rounded-full overflow-hidden" style={{ background: "rgba(30,20,10,0.8)", border: "1px solid rgba(120,90,40,0.3)" }}>
              {/* fermentation ceiling marker */}
              <div
                className="absolute top-0 bottom-0 w-px"
                style={{ left: `${fermentPct}%`, background: "rgba(100,180,120,0.7)" }}
              />
              {/* distilled fill */}
              <div
                className="absolute top-0 left-0 bottom-0 rounded-full transition-all duration-700"
                style={{
                  width: `${spiritPct}%`,
                  background: `linear-gradient(90deg, rgba(80,60,20,0.6) 0%, ${hexA(accent, 0.9)} 100%)`,
                }}
              />
              {/* wash fill */}
              <div
                className="absolute top-0 left-0 bottom-0 rounded-full"
                style={{
                  width: `${fermentPct}%`,
                  background: "linear-gradient(90deg, rgba(40,80,40,0.5) 0%, rgba(70,140,70,0.6) 100%)",
                }}
              />
              {/* labels */}
              <span
                className="absolute top-1/2 -translate-y-1/2 label-mono text-xs px-2"
                style={{ left: "1%", color: "rgba(130,200,130,0.9)" }}
              >
                ~12–15%
              </span>
              <span
                className="absolute top-1/2 -translate-y-1/2 label-mono text-xs tnum font-semibold px-2 transition-all duration-700"
                style={{
                  left: `${spiritPct - 2}%`,
                  transform: "translateX(-100%) translateY(-50%)",
                  color: accent,
                }}
              >
                {spirit.abv}%
              </span>
            </div>
            <div className="flex justify-between mt-2 text-cream-500/50 text-xs font-mono">
              <span>0%</span>
              <span style={{ marginLeft: `${fermentPct - 14}%`, color: "rgba(130,200,130,0.7)" }}>
                <T v={{ en: "ferment ceiling", zh: "发酵上限" }} />
              </span>
              <span>{SCALE_MAX}%</span>
            </div>
          </div>

          {/* Detail vessel panel */}
          <div
            className="vessel p-5 grid-fine"
            style={{ borderColor: hexA(accent, 0.45), background: hexA(accent, 0.06) }}
          >
            <div
              className="display text-2xl mb-1 font-semibold"
              style={{ color: accent }}
            >
              <T v={spirit.name} />
            </div>
            <div className="rule-liquid mb-4" style={{ borderColor: hexA(accent, 0.3) }} />

            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="label-mono text-cream-500/60">
                <T v={{ en: "Base", zh: "基料" }} />
              </dt>
              <dd className="text-cream-200">
                <T v={spirit.base} />
              </dd>

              <dt className="label-mono text-cream-500/60">
                <T v={{ en: "Origin", zh: "产地" }} />
              </dt>
              <dd className="text-cream-200">
                <T v={spirit.region} />
              </dd>

              <dt className="label-mono text-cream-500/60">ABV</dt>
              <dd className="tnum font-semibold" style={{ color: accent }}>
                {spirit.abv}%
              </dd>

              <dt className="label-mono text-cream-500/60">
                <T v={{ en: "Boiling point", zh: "沸点" }} />
              </dt>
              <dd className="tnum text-cream-300">78°C <span className="text-cream-500/50">/ 172°F</span></dd>
            </dl>
          </div>

          {/* Explainer text */}
          <div className="vessel p-4" style={{ borderColor: "rgba(120,90,40,0.3)" }}>
            <div className="label-mono text-gold-400 text-xs mb-2">
              <T v={{ en: "How distillation works", zh: "蒸馏的原理" }} />
            </div>
            <p className="text-cream-300/85 text-sm" style={{ lineHeight: 1.75 }}>
              <T v={{
                en: "Ethanol boils at 78.3°C; water at 100°C. When a fermented wash is heated gently, alcohol vaporises first — rising up the swan neck, along the lyne arm, then cooling in the condenser coil back into liquid. The result is a spirit two to four times stronger than the wash it came from. Yeast cannot survive above roughly 15% ABV; distillation removed that ceiling entirely.",
                zh: "乙醇沸点为 78.3°C，水为 100°C。当发酵液被温和加热，酒精率先汽化——沿天鹅颈上升，经过林恩臂，在冷凝盘管中冷却回液态。结果是一种比来源发酵液浓烈两到四倍的烈酒。酵母在约 15% ABV 以上无法存活；蒸馏则彻底移除了这一上限。",
              }} />
            </p>
          </div>

        </div>
      </div>

      {/* Bottom caption */}
      <div className="mt-10 pt-6 border-t" style={{ borderColor: "rgba(120,90,40,0.2)" }}>
        <blockquote className="text-center text-cream-300/70 text-sm italic max-w-2xl mx-auto" style={{ lineHeight: 1.8 }}>
          <T v={{
            en: "A spirit is the same simple molecule as in beer, merely gathered — to change a drink's meaning, sometimes you only have to change its dose.",
            zh: "烈酒与啤酒中是同一个简单分子，只是被聚集起来——要改变一种饮品的意义，有时你只需改变它的剂量。",
          }} />
        </blockquote>
      </div>
    </section>
  );
}
