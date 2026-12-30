"use client";

import React from "react";

/**
 * 1.01^365 ≈ 37.78 — Mathematically accurate exponential growth plot.
 * Gunmetal & Electric Blue foundation with surgical Illini Orange curve.
 */
export function CompoundGrowthGraphic() {
  const width = 300;
  const height = 128;
  const padL = 28;
  const padR = 14;
  const padT = 16;
  const padB = 22;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.pow(1.01, 365); // 37.783434...

  const toX = (t: number) => padL + (t / 365) * plotW;
  const toY = (v: number) => padT + plotH - (v / (maxVal * 1.06)) * plotH;

  const samples: string[] = [];
  for (let t = 0; t <= 365; t += 5) {
    const v = Math.pow(1.01, t);
    samples.push(`${t === 0 ? "M" : "L"}${toX(t).toFixed(1)},${toY(v).toFixed(1)}`);
  }
  samples.push(`L${toX(365).toFixed(1)},${toY(maxVal).toFixed(1)}`);
  const curvePath = samples.join(" ");
  const areaPath = `${curvePath} L${toX(365).toFixed(1)},${toY(0).toFixed(1)} L${toX(0).toFixed(1)},${toY(0).toFixed(1)} Z`;

  const milestones = [
    { t: 0, label: "1.00" },
    { t: 180, label: "6.00" },
    { t: 300, label: "19.8" },
    { t: 365, label: "37.78" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-4">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-serif-editorial text-[22px] italic leading-none text-[#E1E8EF]">
          “1% better every day.”
        </span>
        <span className="font-mono-math text-[11px] font-medium text-[#559CFF]">
          1.01³⁶⁵ ≈ 37.78
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-1 h-[126px] w-full overflow-visible"
        role="img"
        aria-label="Exponential curve plotting 1.01 to the power of t from day 0 (1.00) to day 365 (37.78) compared against a flat baseline of 1.00"
      >
        <defs>
          <linearGradient id="compoundFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5F05" stopOpacity="0.28" />
            <stop offset="68%" stopColor="#559CFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#121619" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[10, 20, 30].map((v) => (
          <line
            key={v}
            x1={padL}
            y1={toY(v)}
            x2={width - padR}
            y2={toY(v)}
            stroke="#53616E"
            strokeOpacity="0.28"
            strokeDasharray="2 4"
          />
        ))}

        <line x1={padL} y1={toY(0)} x2={width - padR} y2={toY(0)} stroke="#53616E" strokeOpacity="0.65" />
        <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#53616E" strokeOpacity="0.65" />

        {/* Flat 1.00^365 baseline */}
        <line
          x1={toX(0)}
          y1={toY(1)}
          x2={toX(365)}
          y2={toY(1)}
          stroke="#53616E"
          strokeOpacity="0.85"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text
          x={toX(365) - 2}
          y={toY(1) - 5}
          textAnchor="end"
          fill="#8E9BA8"
          fontSize="8.5"
          className="font-mono-math"
        >
          1.00³⁶⁵ = 1.00
        </text>

        <path d={areaPath} fill="url(#compoundFill)" />
        <path
          d={curvePath}
          fill="none"
          stroke="#FF5F05"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {milestones.map((m) => {
          const val = Math.pow(1.01, m.t);
          const isEnd = m.t === 365;
          return (
            <g key={m.t}>
              <circle
                cx={toX(m.t)}
                cy={toY(val)}
                r={isEnd ? 4.2 : 2.5}
                fill={isEnd ? "#E1E8EF" : "#FF5F05"}
                stroke="#121619"
                strokeWidth="1.2"
              />
              {isEnd && (
                <text
                  x={toX(m.t) - 6}
                  y={toY(val) - 8}
                  textAnchor="end"
                  fill="#E1E8EF"
                  fontSize="9.5"
                  fontWeight="600"
                  className="font-mono-math"
                >
                  {m.label}×
                </text>
              )}
              {m.t === 300 && (
                <text
                  x={toX(m.t) - 7}
                  y={toY(val) - 5}
                  textAnchor="end"
                  fill="#E1E8EF"
                  fillOpacity="0.72"
                  fontSize="8"
                  className="font-mono-math"
                >
                  {m.label}
                </text>
              )}
            </g>
          );
        })}

        <text x={padL - 4} y={toY(30) + 3} textAnchor="end" fill="#8E9BA8" fontSize="8" className="font-mono-math">30</text>
        <text x={padL - 4} y={toY(15) + 3} textAnchor="end" fill="#8E9BA8" fontSize="8" className="font-mono-math">15</text>
        <text x={toX(0)} y={height - 6} textAnchor="middle" fill="#8E9BA8" fontSize="8" className="font-mono-math">d0</text>
        <text x={toX(182)} y={height - 6} textAnchor="middle" fill="#8E9BA8" fontSize="8" className="font-mono-math">d180</text>
        <text x={toX(365)} y={height - 6} textAnchor="end" fill="#FF5F05" fontSize="8" className="font-mono-math">d365</text>
      </svg>

      <p className="text-[10px] tracking-[0.04em] text-[#8E9BA8]">
        Metaphor for compounding small daily steps — not a literal formula.
      </p>
    </div>
  );
}

/**
 * Distinctive typographic art emphasizing the two Cs:
 * Complacency (steel flat line) vs Change (ascending Illini orange trajectory).
 */
export function ComplacencyChangeGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-0.5">
          <span className="font-serif-editorial text-[50px] leading-none text-[#8E9BA8]">
            C
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[13px] tracking-[0.14em] uppercase text-[#8E9BA8]">
              omplacency
            </span>
            <svg viewBox="0 0 118 16" className="mt-1 h-3 w-[114px]" aria-hidden="true">
              <line x1="0" y1="9" x2="112" y2="9" stroke="#53616E" strokeOpacity="0.9" strokeWidth="1.7" strokeDasharray="3 4" />
              <circle cx="112" cy="9" r="2.2" fill="#8E9BA8" />
            </svg>
          </div>
        </div>

        <span className="font-mono-math text-[10px] uppercase tracking-[0.22em] text-[#53616E]">
          vs
        </span>

        <div className="flex items-baseline gap-0.5">
          <span className="font-serif-editorial text-[50px] leading-none text-[#FF5F05]">
            C
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[13px] font-semibold tracking-[0.14em] uppercase text-[#E1E8EF]">
              hange
            </span>
            <svg viewBox="0 0 118 22" className="mt-0.5 h-4 w-[114px]" aria-hidden="true">
              <path d="M2,19 Q48,18 76,11 T110,3" fill="none" stroke="#FF5F05" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M103,2 L112,3 L108,10" fill="none" stroke="#E1E8EF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="my-1 h-px w-full bg-gradient-to-r from-[#53616E]/35 via-[#559CFF]/45 to-[#FF5F05]/45" />

      <p className="text-center font-serif-editorial text-[23px] italic tracking-[-0.01em] text-[#E1E8EF]">
        “Complacency is the enemy of change.”
      </p>
    </div>
  );
}

/**
 * Nonlinear comeback / optimization-landscape visualization:
 * Real low point, setbacks, local dips, and upward ascent.
 */
export function OnlyWayUpGraphic() {
  const pts: Array<[number, number]> = [
    [12, 54],
    [34, 62],
    [52, 76],
    [72, 92],
    [94, 84],
    [110, 88],
    [136, 70],
    [154, 75],
    [182, 54],
    [206, 59],
    [238, 38],
    [258, 42],
    [292, 18],
    [306, 12],
  ];
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const area = `${line} L306,104 L12,104 Z`;

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-4">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-serif-editorial text-[24px] italic leading-none text-[#E1E8EF]">
          “The only way is up.”
        </span>
        <span className="font-mono-math text-[9.5px] uppercase tracking-[0.14em] text-[#559CFF]">
          nonlinear climb
        </span>
      </div>

      <svg
        viewBox="0 0 320 112"
        className="mt-1 h-[108px] w-full overflow-visible"
        role="img"
        aria-label="Nonlinear upward comeback curve showing a low valley followed by rebounds, small setbacks, and steady ascent"
      >
        <defs>
          <linearGradient id="upGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#53616E" stopOpacity="0.85" />
            <stop offset="42%" stopColor="#559CFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FF5F05" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="upArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#559CFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#121619" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d="M6,96 Q110,104 210,82 T316,58" fill="none" stroke="#53616E" strokeOpacity="0.22" strokeDasharray="2 5" />
        <path d="M6,80 Q110,92 210,66 T316,38" fill="none" stroke="#53616E" strokeOpacity="0.16" strokeDasharray="2 5" />

        <path d={area} fill="url(#upArea)" />
        <path
          d={line}
          fill="none"
          stroke="url(#upGrad)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <circle cx="72" cy="92" r="4" fill="#121619" stroke="#559CFF" strokeWidth="1.8" />
        <text x="72" y="108" textAnchor="middle" fill="#8E9BA8" fontSize="8" className="font-mono-math">
          first step
        </text>

        <circle cx="154" cy="75" r="2.2" fill="#559CFF" />
        <circle cx="206" cy="59" r="2.2" fill="#FF5F05" />

        <circle cx="306" cy="12" r="4.5" fill="#E1E8EF" stroke="#121619" strokeWidth="1.4" />
        <text x="296" y="10" textAnchor="end" fill="#E1E8EF" fontSize="8.5" fontWeight="600" className="font-mono-math">
          late 2027
        </text>
      </svg>

      <p className="text-[10.5px] leading-snug text-[#8E9BA8]">
        Setbacks aren’t the end of the curve — look back with compassion and keep climbing.
      </p>
    </div>
  );
}

/**
 * Quality over quantity — sparse high-signal constellation vs dense noise.
 */
export function QualityOverQuantityGraphic() {
  const noiseDots = [
    [20, 26], [36, 18], [48, 36], [28, 48], [58, 22], [68, 42], [44, 58], [76, 26],
    [16, 40], [58, 52], [32, 32], [82, 48], [64, 14], [40, 44], [24, 62],
  ];
  const signalNodes = [
    { x: 158, y: 18, r: 4 },
    { x: 196, y: 34, r: 5 },
    { x: 170, y: 56, r: 4.5 },
    { x: 222, y: 18, r: 3.5 },
    { x: 214, y: 56, r: 4 },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between p-4">
      <span className="font-serif-editorial text-[22px] italic leading-none text-[#E1E8EF]">
        “Quality over quantity.”
      </span>

      <svg
        viewBox="0 0 245 72"
        className="mt-1 h-[66px] w-full"
        role="img"
        aria-label="Comparison showing scattered low-signal dots versus five strongly connected luminous nodes"
      >
        {noiseDots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.8} fill="#53616E" fillOpacity="0.65" />
        ))}
        <text x="48" y="69" textAnchor="middle" fill="#8E9BA8" fontSize="7.5" className="font-mono-math">
          noise
        </text>

        <path d="M104,36 L132,36 M127,31 L133,36 L127,41" fill="none" stroke="#559CFF" strokeOpacity="0.8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

        <line x1="158" y1="18" x2="196" y2="34" stroke="#559CFF" strokeOpacity="0.7" strokeWidth="1.4" />
        <line x1="196" y1="34" x2="170" y2="56" stroke="#559CFF" strokeOpacity="0.7" strokeWidth="1.4" />
        <line x1="196" y1="34" x2="222" y2="18" stroke="#E1E8EF" strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="196" y1="34" x2="214" y2="56" stroke="#FF5F05" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="158" y1="18" x2="170" y2="56" stroke="#53616E" strokeOpacity="0.55" strokeWidth="1" />
        {signalNodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={i === 1 ? "#FF5F05" : "#559CFF"} stroke="#121619" strokeWidth="1.2" />
        ))}
        <text x="190" y="69" textAnchor="middle" fill="#559CFF" fontSize="7.5" className="font-mono-math">
          depth
        </text>
      </svg>

      <p className="text-[10px] text-[#8E9BA8]">
        Friendships · Mentors · Projects · Focus · Time
      </p>
    </div>
  );
}

/**
 * Standard Normal Gaussian PDF N(0, 1) with shaded sigma bands.
 */
export function GaussianGraphic() {
  const W = 190;
  const H = 68;
  const baseY = 56;
  const scaleY = 44;
  const zToX = (z: number) => 12 + ((z + 3.4) / 6.8) * (W - 24);
  const pdf = (z: number) => Math.exp(-0.5 * z * z);

  const curvePts: string[] = [];
  for (let z = -3.4; z <= 3.4; z += 0.1) {
    curvePts.push(`${z <= -3.39 ? "M" : "L"}${zToX(z).toFixed(1)},${(baseY - pdf(z) * scaleY).toFixed(1)}`);
  }
  const sigma1Pts: string[] = [`M${zToX(-1).toFixed(1)},${baseY}`];
  for (let z = -1; z <= 1.01; z += 0.08) {
    sigma1Pts.push(`L${zToX(z).toFixed(1)},${(baseY - pdf(z) * scaleY).toFixed(1)}`);
  }
  sigma1Pts.push(`L${zToX(1).toFixed(1)},${baseY} Z`);

  return (
    <div className="flex h-full w-full flex-col justify-between p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono-math text-[11px] font-medium text-[#E1E8EF]">
          𝒩(μ, σ²)
        </span>
        <span className="font-mono-math text-[9px] text-[#559CFF]">
          Statistics
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Normal distribution bell curve with 1-sigma shaded interval">
        <path d={sigma1Pts.join(" ")} fill="#559CFF" fillOpacity="0.22" />
        <line x1={zToX(-3.4)} y1={baseY} x2={zToX(3.4)} y2={baseY} stroke="#53616E" strokeOpacity="0.6" strokeWidth="1" />
        <line x1={zToX(0)} y1={baseY} x2={zToX(0)} y2={baseY - scaleY} stroke="#E1E8EF" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 3" />
        <path d={curvePts.join(" ")} fill="none" stroke="#559CFF" strokeWidth="1.9" strokeLinecap="round" />
        <text x={zToX(0)} y={65} textAnchor="middle" fill="#E1E8EF" fontSize="8" className="font-mono-math">μ</text>
        <text x={zToX(-1)} y={65} textAnchor="middle" fill="#8E9BA8" fontSize="7" className="font-mono-math">−σ</text>
        <text x={zToX(1)} y={65} textAnchor="middle" fill="#8E9BA8" fontSize="7" className="font-mono-math">+σ</text>
      </svg>
    </div>
  );
}

/**
 * Gradient Descent optimization contour plot: θ_{t+1} = θ_t - η∇L(θ_t).
 */
export function GradientDescentGraphic() {
  const path = [
    [22, 18], [46, 36], [66, 26], [86, 44], [100, 38], [116, 49], [126, 47],
  ];
  return (
    <div className="flex h-full w-full flex-col justify-between p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-math text-[10px] font-medium text-[#E1E8EF]">
          θₜ₊₁ = θₜ − η∇L(θₜ)
        </span>
      </div>
      <svg viewBox="0 0 190 82" className="w-full" role="img" aria-label="Optimization contour ellipses showing iterative gradient descent stepping toward a minimum">
        {[
          { rx: 80, ry: 34, op: 0.2 },
          { rx: 58, ry: 25, op: 0.28 },
          { rx: 38, ry: 17, op: 0.36 },
          { rx: 19, ry: 9, op: 0.48 },
        ].map((e, i) => (
          <ellipse
            key={i}
            cx="128"
            cy="48"
            rx={e.rx}
            ry={e.ry}
            transform="rotate(-12 128 48)"
            fill="none"
            stroke="#53616E"
            strokeOpacity={e.op}
            strokeWidth="1"
          />
        ))}
        <polyline
          points={path.map(([x, y]) => `${x},${y}`).join(" ")}
          fill="none"
          stroke="#FF5F05"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {path.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === path.length - 1 ? 3.5 : 2.1}
            fill={i === path.length - 1 ? "#E1E8EF" : "#FF5F05"}
          />
        ))}
        <text x="136" y="47" fill="#E1E8EF" fontSize="9" className="font-mono-math">θ*</text>
        <text x="14" y="13" fill="#8E9BA8" fontSize="7.5" className="font-mono-math">θ₀</text>
      </svg>
    </div>
  );
}

/**
 * Compact 3-layer Neural Network architecture graphic.
 */
export function NeuralNetGraphic() {
  const layers = [
    { x: 24, ys: [18, 42, 66] },
    { x: 92, ys: [12, 32, 52, 72] },
    { x: 162, ys: [28, 56] },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-between p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-math text-[10px] text-[#E1E8EF]">
          h⁽ˡ⁺¹⁾ = σ(Wh⁽ˡ⁾ + b)
        </span>
      </div>
      <svg viewBox="0 0 190 84" className="w-full" role="img" aria-label="Three-layer neural network architecture connecting inputs, hidden layer, and output nodes">
        {layers[0].ys.map((y1, i) =>
          layers[1].ys.map((y2, j) => (
            <line
              key={`a-${i}-${j}`}
              x1={layers[0].x}
              y1={y1}
              x2={layers[1].x}
              y2={y2}
              stroke={(i + j) % 3 === 0 ? "#559CFF" : "#53616E"}
              strokeOpacity={(i + j) % 3 === 0 ? 0.65 : 0.35}
              strokeWidth={(i + j) % 3 === 0 ? 1.15 : 0.75}
            />
          ))
        )}
        {layers[1].ys.map((y1, i) =>
          layers[2].ys.map((y2, j) => (
            <line
              key={`b-${i}-${j}`}
              x1={layers[1].x}
              y1={y1}
              x2={layers[2].x}
              y2={y2}
              stroke={(i + j) % 2 === 0 ? "#FF5F05" : "#53616E"}
              strokeOpacity={(i + j) % 2 === 0 ? 0.65 : 0.35}
              strokeWidth={(i + j) % 2 === 0 ? 1.2 : 0.75}
            />
          ))
        )}
        {layers.map((layer, li) =>
          layer.ys.map((y, ni) => (
            <circle
              key={`n-${li}-${ni}`}
              cx={layer.x}
              cy={y}
              r={li === 2 ? 4.8 : 3.8}
              fill={li === 2 && ni === 0 ? "#FF5F05" : li === 1 ? "#252D35" : "#121619"}
              stroke={li === 2 ? "#E1E8EF" : li === 1 ? "#559CFF" : "#53616E"}
              strokeWidth="1.4"
            />
          ))
        )}
      </svg>
    </div>
  );
}

/**
 * Dedicated 5:30 AM everyday wake-up visual:
 * Pre-dawn bedroom window photo in gunmetal twilight + brushed-metal bedside LED clock.
 */
export function AlarmClock530Graphic({ image }: { image: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[12px]">
      <img
        src={image}
        alt="Quiet bedroom window at pre-dawn twilight"
        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        style={{
          filter: "grayscale(0.7) brightness(0.55) contrast(1.18)",
        }}
        draggable={false}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(18,22,25,0.35) 0%, rgba(18,22,25,0.52) 52%, rgba(18,22,25,0.94) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "radial-gradient(ellipse at 50% 88%, rgba(85,156,255,0.22) 0%, transparent 72%)",
        }}
      />

      <div className="absolute inset-x-4 bottom-4 flex flex-col items-center">
        <div
          className="relative flex w-full items-center justify-center rounded-[10px] border border-[#53616E]/65 bg-[#121619]/95 px-3 py-3"
          style={{
            boxShadow:
              "0 14px 30px rgba(0,0,0,0.65), inset 0 1px 0 rgba(225,232,239,0.14)",
          }}
        >
          <div className="absolute -top-[4px] left-1/2 h-[3px] w-10 -translate-x-1/2 rounded-t bg-[#252D35]" />
          <div className="flex items-baseline gap-1.5 font-mono-math tracking-[0.06em]">
            <span
              className="text-[40px] font-semibold leading-none text-[#E1E8EF]"
              style={{ textShadow: "0 0 16px rgba(85,156,255,0.55)" }}
            >
              5
            </span>
            <span
              className="clock-colon text-[36px] font-semibold leading-none text-[#559CFF]"
              style={{ textShadow: "0 0 14px rgba(85,156,255,0.6)" }}
            >
              :
            </span>
            <span
              className="text-[40px] font-semibold leading-none text-[#E1E8EF]"
              style={{ textShadow: "0 0 16px rgba(85,156,255,0.55)" }}
            >
              30
            </span>
            <span className="ml-1 self-end pb-1 text-[12px] font-medium tracking-[0.14em] text-[#FF5F05]">
              AM
            </span>
          </div>
        </div>
        <span className="mt-2 font-mono-math text-[9.5px] uppercase tracking-[0.22em] text-[#E1E8EF]/82">
          Every Single Day
        </span>
      </div>
    </div>
  );
}

/**
 * Sleek Gunmetal & Metallic Blue Apple Hardware Showcase:
 * Space Black MacBook Pro + iPhone 18 Pro visual pairing.
 */
export function AppleHardwareGraphic({
  macImage,
  phoneImage,
}: {
  macImage: string;
  phoneImage: string;
}) {
  return (
    <div
      className="relative flex h-full w-full items-stretch gap-2.5 overflow-hidden rounded-[13px] p-2.5"
      style={{
        background:
          "linear-gradient(145deg, #252D35 0%, #171C21 48%, #121619 100%)",
      }}
    >
      {/* Space Black MacBook Pro */}
      <div className="relative h-full flex-[1.45] overflow-hidden rounded-[9px] border border-[#53616E]/45 bg-[#121619]">
        <img
          src={macImage}
          alt="Space Black MacBook Pro"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ filter: "grayscale(0.32) contrast(1.1) brightness(0.92)" }}
          draggable={false}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(18,22,25,0.92) 100%)",
          }}
        />
        <div className="pointer-events-none absolute bottom-2 left-2.5 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#559CFF]" />
          <span className="font-mono-math text-[9.5px] uppercase tracking-[0.12em] text-[#E1E8EF]">
            MacBook Pro
          </span>
        </div>
      </div>

      {/* Metallic Blue Pro iPhone — iPhone 18 Pro focus */}
      <div className="relative h-full flex-[0.82] overflow-hidden rounded-[9px] border border-[#559CFF]/38 bg-[#121619]">
        <img
          src={phoneImage}
          alt="Metallic blue Pro iPhone representing iPhone 18 Pro"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
          style={{ filter: "contrast(1.12) saturate(0.9) brightness(0.94)" }}
          draggable={false}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(18,22,25,0.94) 100%)",
          }}
        />
        <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F05]" />
          <span className="font-mono-math text-[9px] uppercase tracking-[0.09em] text-[#E1E8EF]">
            iPhone 18 Pro
          </span>
        </div>
      </div>
    </div>
  );
}
