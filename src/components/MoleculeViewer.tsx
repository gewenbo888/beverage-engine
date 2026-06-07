"use client";

import { useState, useEffect, useRef } from "react";
import { useLang, T } from "./lang";
import { MOLECULES } from "./content";

/* ── helpers ── */
function hexA(hex: string, a: number): string {
  const h = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return `rgba(120,100,80,${a})`;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(120,100,80,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

/* element color palette */
const EL_COLOR: Record<string, string> = {
  C: "#2f2a24",
  O: "#cf5a78",
  N: "#5fc9d6",
  H: "#ece3d2",
};
const EL_TEXT: Record<string, string> = {
  C: "#d4c9b0",
  O: "#fff0f4",
  N: "#0a1e21",
  H: "#3a3028",
};
const EL_STROKE: Record<string, string> = {
  C: "#8a7a62",
  O: "#e88aa0",
  N: "#9ce8f0",
  H: "#c8b89a",
};

const SVG_SIZE = 340;
const PAD = 44;
const ATOM_R: Record<string, number> = { C: 13, O: 14, N: 14, H: 9 };

type Atom = { el: "C" | "O" | "N" | "H"; x: number; y: number };
type Bond = { a: number; b: number; double?: boolean };
type Molecule = typeof MOLECULES[number];

function atomPx(atom: Atom): [number, number] {
  const span = SVG_SIZE - PAD * 2;
  return [
    parseFloat((PAD + atom.x * span).toFixed(2)),
    parseFloat((PAD + atom.y * span).toFixed(2)),
  ];
}

function perpOffset(
  ax: number, ay: number, bx: number, by: number, d: number
): [number, number] {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  return [parseFloat(((-dy / len) * d).toFixed(2)), parseFloat(((dx / len) * d).toFixed(2))];
}

function MolSVG({ mol }: { mol: Molecule }) {
  const atoms = mol.atoms as Atom[];
  const bonds = mol.bonds as Bond[];
  const coords = atoms.map(atomPx);

  return (
    <svg
      viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
      width={SVG_SIZE}
      height={SVG_SIZE}
      role="img"
      aria-label={mol.name.en}
      className="block"
    >
      {/* glow backdrop */}
      <defs>
        <radialGradient id={`glow-${mol.key}`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor={mol.accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={mol.accent} stopOpacity="0" />
        </radialGradient>
        <filter id={`blur-${mol.key}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <ellipse
        cx={(SVG_SIZE / 2).toFixed(2)}
        cy={(SVG_SIZE / 2).toFixed(2)}
        rx="120"
        ry="110"
        fill={`url(#glow-${mol.key})`}
        filter={`url(#blur-${mol.key})`}
      />

      {/* bonds */}
      {bonds.map((bond, i) => {
        const [ax, ay] = coords[bond.a];
        const [bx, by] = coords[bond.b];
        if (bond.double) {
          const [ox, oy] = perpOffset(ax, ay, bx, by, 3.5);
          return (
            <g key={i}>
              <line
                x1={(ax + ox).toFixed(2)} y1={(ay + oy).toFixed(2)}
                x2={(bx + ox).toFixed(2)} y2={(by + oy).toFixed(2)}
                stroke="#7a6e60" strokeWidth="1.6" strokeLinecap="round"
              />
              <line
                x1={(ax - ox).toFixed(2)} y1={(ay - oy).toFixed(2)}
                x2={(bx - ox).toFixed(2)} y2={(by - oy).toFixed(2)}
                stroke="#7a6e60" strokeWidth="1.6" strokeLinecap="round"
              />
            </g>
          );
        }
        return (
          <line
            key={i}
            x1={ax.toFixed(2)} y1={ay.toFixed(2)}
            x2={bx.toFixed(2)} y2={by.toFixed(2)}
            stroke="#7a6e60" strokeWidth="2.2" strokeLinecap="round"
          />
        );
      })}

      {/* atoms */}
      {atoms.map((atom, i) => {
        const [cx, cy] = coords[i];
        const r = ATOM_R[atom.el] ?? 11;
        return (
          <g key={i}>
            <circle
              cx={cx.toFixed(2)} cy={cy.toFixed(2)} r={(r + 2.5).toFixed(2)}
              fill={EL_COLOR[atom.el]} opacity="0.22"
            />
            <circle
              cx={cx.toFixed(2)} cy={cy.toFixed(2)} r={r.toFixed(2)}
              fill={EL_COLOR[atom.el]}
              stroke={EL_STROKE[atom.el]}
              strokeWidth="1.2"
            />
            {atom.el !== "H" && (
              <text
                x={cx.toFixed(2)} y={cy.toFixed(2)}
                textAnchor="middle" dominantBaseline="central"
                fontSize={atom.el === "C" ? "8" : "8.5"}
                fontFamily="'JetBrains Mono',monospace"
                fontWeight="600"
                fill={EL_TEXT[atom.el]}
                pointerEvents="none"
              >
                {atom.el}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ── main component ── */
export default function MoleculeViewer() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<string>("caffeine");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const mol = MOLECULES.find((m) => m.key === activeKey) ?? MOLECULES[0];

  /* chip label map */
  const chipLabels: Record<string, { en: string; zh: string }> = {
    caffeine:  { en: "Caffeine",      zh: "咖啡因"   },
    ethanol:   { en: "Ethanol",       zh: "乙醇"     },
    sucrose:   { en: "Sucrose",       zh: "蔗糖"     },
    citric:    { en: "Citric Acid",   zh: "柠檬酸"   },
    co2:       { en: "CO₂",           zh: "二氧化碳" },
    ester:     { en: "Aroma Ester",   zh: "香气酯"   },
  };

  if (!mounted) return null;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16">
      {/* section header */}
      <div className="mb-10 flex flex-col gap-2">
        <p className="label-mono text-cream-300/50 tracking-widest text-xs uppercase">
          <T v={{ en: "Molecular Gastronomy", zh: "分子品饮学" }} />
        </p>
        <h2 className="display text-3xl md:text-4xl text-cream-100 leading-tight">
          <T v={{ en: "The Molecules of Flavor", zh: "风味的分子" }} />
        </h2>
        <div className="rule-liquid mt-3" style={{ background: hexA(mol.accent, 0.55) }} />
        <p className="text-cream-300/65 text-sm leading-relaxed max-w-2xl mt-1">
          <T v={{
            en: "Every sip is a choreography of molecules. Six key structures shape nearly all of what we experience as beverage.",
            zh: "每一口都是分子的编排。六个关键结构，塑造了我们所体验的几乎一切饮品感知。",
          }} />
        </p>
      </div>

      {/* molecule selector chips */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Select molecule">
        {MOLECULES.map((m) => {
          const active = m.key === activeKey;
          const label = chipLabels[m.key] ?? { en: m.key, zh: m.key };
          return (
            <button
              key={m.key}
              role="tab"
              aria-selected={active}
              onClick={() => setActiveKey(m.key)}
              className={[
                "px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-200",
                "flex items-center gap-1.5",
                active
                  ? "text-ink-900"
                  : "border-cream-300/15 text-cream-300/50 hover:border-cream-300/35 hover:text-cream-300/80 bg-transparent",
              ].join(" ")}
              style={
                active
                  ? {
                      background: m.accent,
                      borderColor: m.accent,
                      boxShadow: `0 0 14px ${hexA(m.accent, 0.45)}`,
                    }
                  : {}
              }
            >
              <span className={lang === "zh" ? "zh" : ""}>{label[lang]}</span>
              <span
                className="opacity-60 tracking-tight"
                style={active ? { color: "#0a0705cc" } : { color: m.accent }}
                dangerouslySetInnerHTML={{ __html: m.formula }}
              />
            </button>
          );
        })}
      </div>

      {/* main grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.05fr] gap-8 items-start">

        {/* LEFT — viewer */}
        <div className="flex flex-col items-center gap-4">
          <div
            className="glass rounded-2xl p-4 w-full flex justify-center items-center relative overflow-hidden"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, ${hexA(mol.accent, 0.07)} 0%, #0f0d0a 100%)`,
              border: `1px solid ${hexA(mol.accent, 0.22)}`,
              minHeight: "360px",
            }}
          >
            {/* grid-fine background */}
            <div className="grid-fine absolute inset-0 pointer-events-none" />

            {/* sway wrapper */}
            <div className="drift" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <MolSVG mol={mol} />
            </div>
          </div>

          {/* element legend */}
          <div
            className="vessel rounded-xl px-5 py-3 w-full flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Element legend"
          >
            <p className="label-mono text-cream-300/40 text-[10px] uppercase tracking-widest w-full mb-1">
              <T v={{ en: "Element key", zh: "元素图例" }} />
            </p>
            {(["C", "O", "N", "H"] as const).map((el) => {
              const names: Record<string, { en: string; zh: string }> = {
                C: { en: "Carbon",   zh: "碳" },
                O: { en: "Oxygen",   zh: "氧" },
                N: { en: "Nitrogen", zh: "氮" },
                H: { en: "Hydrogen", zh: "氢" },
              };
              return (
                <div key={el} className="flex items-center gap-1.5">
                  <span
                    className="inline-block rounded-full border"
                    style={{
                      width: 14, height: 14,
                      background: EL_COLOR[el],
                      borderColor: EL_STROKE[el],
                      borderWidth: 1,
                      flexShrink: 0,
                    }}
                  />
                  <span className="mono text-[11px] text-cream-300/60">
                    {el}
                    <span className="text-cream-300/35 ml-1 text-[10px]">
                      <T v={names[el]} />
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT — detail panel */}
        <div className="flex flex-col gap-4">

          {/* name + formula */}
          <div
            className="vessel rounded-2xl p-6"
            style={{ borderColor: hexA(mol.accent, 0.28) }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="display text-2xl text-cream-100">
                  <T v={mol.name} />
                </h3>
                <p
                  className="mono text-lg mt-0.5"
                  style={{ color: mol.accent }}
                  dangerouslySetInnerHTML={{ __html: mol.formula }}
                />
              </div>
              {/* accent badge */}
              <span
                className="rounded-full px-3 py-1 text-xs font-mono text-ink-900 shrink-0 mt-1"
                style={{ background: mol.accent }}
              >
                {mol.key}
              </span>
            </div>

            <div className="rule-liquid mb-4" style={{ background: hexA(mol.accent, 0.35) }} />

            {/* role */}
            <div className="mb-4">
              <p className="label-mono text-[10px] uppercase tracking-widest text-cream-300/40 mb-1">
                <T v={{ en: "Role in beverages", zh: "在饮品中的作用" }} />
              </p>
              <p className="text-cream-200/80 text-sm leading-relaxed">
                <T v={mol.role} />
              </p>
            </div>

            {/* taste sensation */}
            <div>
              <p className="label-mono text-[10px] uppercase tracking-widest text-cream-300/40 mb-2">
                <T v={{ en: "Primary sensation", zh: "主要感知" }} />
              </p>
              <span
                className="inline-block rounded-lg px-4 py-1.5 text-sm font-mono"
                style={{
                  background: hexA(mol.accent, 0.15),
                  border: `1px solid ${hexA(mol.accent, 0.4)}`,
                  color: mol.accent,
                }}
              >
                <T v={mol.taste} />
              </span>
            </div>
          </div>

          {/* bilingual caption */}
          <div
            className="vessel rounded-xl px-5 py-4"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            <p className="text-cream-300/45 text-[11.5px] leading-relaxed italic">
              <T v={{
                en: "Most of what we call \"taste\" is actually smell. A beverage is chemistry composed like music — a few bass notes of sugar and acid under a shimmering chord of aroma.",
                zh: "我们所说的「味道」，大部分其实是气味。一杯饮品是像音乐一样被编排的化学——几个糖与酸的低音，托起一片芳香的泛音和弦。",
              }} />
            </p>
          </div>

          {/* bond legend */}
          <div className="vessel rounded-xl px-5 py-3">
            <p className="label-mono text-[10px] uppercase tracking-widest text-cream-300/40 mb-2">
              <T v={{ en: "Bond types", zh: "化学键类型" }} />
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <svg width="36" height="12" className="shrink-0">
                  <line x1="2" y1="6" x2="34" y2="6" stroke="#7a6e60" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                <span className="text-cream-300/55 text-[11px] mono">
                  <T v={{ en: "Single bond (σ)", zh: "单键（σ）" }} />
                </span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="36" height="12" className="shrink-0">
                  <line x1="2" y1="4" x2="34" y2="4" stroke="#7a6e60" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="2" y1="8" x2="34" y2="8" stroke="#7a6e60" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <span className="text-cream-300/55 text-[11px] mono">
                  <T v={{ en: "Double bond (σ+π)", zh: "双键（σ+π）" }} />
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* bottom rule */}
      <div className="rule-liquid mt-12" style={{ background: hexA(mol.accent, 0.3) }} />
    </section>
  );
}
