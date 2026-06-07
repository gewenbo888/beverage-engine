"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { CARD_SETS } from "./content";

/** Safe #rrggbb -> rgba(r,g,b,a) */
function hexA(hex: string, a: number) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return `rgba(227,179,65,${a})`;
  const r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(227,179,65,${a})`;
  return `rgba(${r},${g},${b},${a})`;
}

export default function DrinkCards({ set }: { set: string }) {
  const data = CARD_SETS[set];
  const { lang } = useLang();
  const [active, setActive] = useState<string>(data?.items[0]?.key ?? "");

  if (!data) return null;
  const current = data.items.find((i) => i.key === active) ?? data.items[0];

  return (
    <div className="rise-in">
      <p className="mb-7 max-w-2xl text-base leading-relaxed text-cream-300">
        <T v={data.intro} />
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* selector column */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1">
          {data.items.map((item) => {
            const on = item.key === active;
            return (
              <button
                key={item.key}
                onClick={() => setActive(item.key)}
                className="group relative overflow-hidden rounded-xl border p-4 text-left transition"
                style={{
                  borderColor: on ? item.accent : "rgba(246,220,148,0.12)",
                  background: on ? hexA(item.accent, 0.08) : "rgba(18,13,8,0.5)",
                  boxShadow: on ? `0 0 30px -14px ${item.accent}` : "none",
                }}
                aria-pressed={on}
              >
                <span
                  className="absolute left-0 top-0 h-full w-1 transition"
                  style={{ background: item.accent, opacity: on ? 1 : 0.3 }}
                />
                <div className="flex items-baseline justify-between gap-3 pl-2">
                  <span className={`display text-lg ${on ? "text-cream-50" : "text-cream-100"} ${lang === "zh" ? "zh" : ""}`}>
                    <T v={item.name} />
                  </span>
                  <span className="mono shrink-0 text-[0.6rem] uppercase tracking-wider" style={{ color: item.accent }}>
                    <T v={item.tag} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* detail panel */}
        <div key={current.key} className="vessel rise-in relative overflow-hidden rounded-2xl p-7" style={{ borderColor: hexA(current.accent, 0.3) }}>
          <div className="absolute inset-x-0 top-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${current.accent}, transparent)` }} />
          {/* liquid swirl mark */}
          <svg viewBox="0 0 80 80" className="absolute -right-4 -top-4 h-28 w-28 opacity-20">
            <circle cx="40" cy="40" r="30" fill="none" stroke={current.accent} strokeWidth="1.2" />
            <path d={`M14 40 Q 27 ${26}, 40 40 T 66 40`} fill="none" stroke={current.accent} strokeWidth="1.4" className="drift" />
          </svg>
          <div className="label-mono" style={{ color: current.accent }}>
            <T v={current.tag} />
          </div>
          <h4 className={`display mt-3 text-3xl text-cream-50 ${lang === "zh" ? "zh" : ""}`}>
            <T v={current.name} />
          </h4>
          <div className="mt-4 h-px w-16" style={{ background: hexA(current.accent, 0.5) }} />
          <p className="mt-5 text-lg leading-relaxed text-cream-200">
            <T v={current.body} />
          </p>
        </div>
      </div>
    </div>
  );
}
