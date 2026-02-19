/**
 * HydrationTracker.jsx
 * ─────────────────────────────────────────────────────────────────
 * Interactive hydration tracker with an animated SVG water bottle
 * that fills up as the user logs water intake.
 * After the tracker a BMI donut-chart card is rendered.
 *
 * Props:
 *   goal — Daily water goal in litres (from nutrition calculation)
 *   bmi  — Body Mass Index value (weight kg / height m²)
 */

import { useState } from "react";

// ── BMI helpers ──────────────────────────────────────────────────────────────
const BMI_CATEGORIES = [
  { label: "Underweight", max: 18.5, color: "#00b4ff", icon: "🪶" },
  { label: "Normal", max: 25, color: "#00ff96", icon: "✅" },
  { label: "Overweight", max: 30, color: "#ffd700", icon: "⚠️" },
  { label: "Obese", max: 60, color: "#ff4e6a", icon: "🔴" },
];

function getBmiCategory(bmi) {
  return BMI_CATEGORIES.find(c => bmi < c.max) ?? BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
}

// ── BMI Donut Chart (SVG arc, speedometer style 10–40) ───────────────────────
function BmiDonutChart({ bmi }) {
  const MIN = 10, MAX = 40, RANGE = MAX - MIN;
  const clamped = Math.min(MAX, Math.max(MIN, bmi));

  const segments = [
    { label: "Underweight", from: 10, to: 18.5, color: "#00b4ff" },
    { label: "Normal", from: 18.5, to: 25, color: "#00ff96" },
    { label: "Overweight", from: 25, to: 30, color: "#ffd700" },
    { label: "Obese", from: 30, to: 40, color: "#ff4e6a" },
  ];

  const CX = 80, CY = 80, R = 58, STROKE = 16;
  const CIRC = 2 * Math.PI * R;
  const GAP_FRAC = 2 / 360;
  const START_DEG = -220;
  const SPAN_DEG = 260;

  const cat = getBmiCategory(bmi);

  const segs = segments.map(seg => {
    const frac = (seg.to - seg.from) / RANGE;
    const arcFrac = frac * (SPAN_DEG / 360) - GAP_FRAC;
    const dashLen = arcFrac * CIRC;
    const startFrac = (seg.from - MIN) / RANGE * (SPAN_DEG / 360) + ((START_DEG + 90) / 360) + GAP_FRAC / 2;
    const dashOffset = CIRC - startFrac * CIRC;
    return { ...seg, dashLen, dashOffset };
  });

  const ptrFrac = (clamped - MIN) / RANGE;
  const ptrDeg = START_DEG + ptrFrac * SPAN_DEG;
  const ptrRad = (ptrDeg * Math.PI) / 180;
  const ptrX = CX + R * Math.cos(ptrRad);
  const ptrY = CY + R * Math.sin(ptrRad);

  return (
    <div className="bmi-donut-container">
      <svg viewBox="0 0 160 160" className="bmi-donut-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="bmiGlow">
            <feGaussianBlur stdDeviation="2.5" result="col" />
            <feComposite in="SourceGraphic" in2="col" />
          </filter>
        </defs>

        {/* Background arc track */}
        <circle
          cx={CX} cy={CY} r={R}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={STROKE}
          strokeDasharray={`${(SPAN_DEG / 360) * CIRC} ${CIRC}`}
          strokeDashoffset={-((START_DEG + 90) / 360) * CIRC}
          strokeLinecap="butt"
        />

        {/* Category segments */}
        {segs.map(s => (
          <circle
            key={s.label}
            cx={CX} cy={CY} r={R}
            fill="none"
            stroke={s.color}
            strokeWidth={STROKE}
            strokeDasharray={`${s.dashLen} ${CIRC - s.dashLen}`}
            strokeDashoffset={s.dashOffset}
            strokeLinecap="butt"
            opacity={cat.label === s.label ? 1 : 0.3}
            style={{ transition: "opacity 0.5s" }}
          />
        ))}

        {/* Pointer */}
        <circle cx={ptrX} cy={ptrY} r="5" fill={cat.color} filter="url(#bmiGlow)"
          style={{ transition: "all 0.7s cubic-bezier(.4,0,.2,1)" }} />
        <circle cx={ptrX} cy={ptrY} r="2.5" fill="white" />

        {/* Center text */}
        <text x={CX} y={CY - 8} textAnchor="middle" fill="white" fontSize="22" fontWeight="800" fontFamily="monospace">
          {bmi.toFixed(1)}
        </text>
        <text x={CX} y={CY + 10} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7.5" fontFamily="sans-serif" letterSpacing="0.5">
          BMI
        </text>
        <text x={CX} y={CY + 24} textAnchor="middle" fill={cat.color} fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
          {cat.icon} {cat.label.toUpperCase()}
        </text>

        {/* Scale tick labels */}
        <text x="20" y="150" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">10</text>
        <text x="140" y="150" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">40+</text>
      </svg>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function HydrationTracker({ goal, bmi }) {
  const [waterDrank, setWaterDrank] = useState(0);
  const [ripple, setRipple] = useState(false);

  const addWater = (litres) => {
    setWaterDrank(prev => Math.min(goal + 0.5, parseFloat((prev + litres).toFixed(2))));
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
  };

  const reset = () => setWaterDrank(0);

  const progressPct = Math.min(100, (waterDrank / goal) * 100);
  const remaining = Math.max(0, goal - waterDrank).toFixed(1);
  const isGoalMet = waterDrank >= goal;

  const waterColor = isGoalMet ? "#00ff96" : "#00b4ff";
  const waterColor2 = isGoalMet ? "#00b4ff" : "#0070cc";

  const BOTTLE_TOP = 70;
  const BOTTLE_BOTTOM = 280;
  const bottleHeight = BOTTLE_BOTTOM - BOTTLE_TOP;
  const fillHeight = (progressPct / 100) * bottleHeight;
  const fillY = BOTTLE_BOTTOM - fillHeight;

  return (
    <>
      {/* ── Hydration Tracker Card ── */}
      <div className="glass-card glass-card-blue hydration-card">

        {/* Header */}
        <div className="hydration-header">
          <span className="hydration-title">💧 Hydration Tracker</span>
          <span className="hydration-goal-badge">Goal: {goal}L / day</span>
        </div>

        {/* Main layout */}
        <div className="hydration-body">

          {/* Animated SVG Bottle */}
          <div className="bottle-wrap">
            <svg viewBox="0 0 120 320" className="bottle-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={waterColor} stopOpacity="0.9" />
                  <stop offset="100%" stopColor={waterColor2} stopOpacity="1" />
                </linearGradient>
                <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                  <stop offset="40%" stopColor="rgba(255,255,255,0.04)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.10)" />
                </linearGradient>
                <clipPath id="bottleClip">
                  <path d="M44,0 L44,18 C44,18 20,35 18,70 L18,272 Q18,285 30,285 L90,285 Q102,285 102,272 L102,70 C100,35 76,18 76,18 L76,0 Z" />
                </clipPath>
              </defs>

              {/* Bottle outline */}
              <path
                d="M44,0 L44,18 C44,18 20,35 18,70 L18,272 Q18,285 30,285 L90,285 Q102,285 102,272 L102,70 C100,35 76,18 76,18 L76,0 Z"
                fill="rgba(0,180,255,0.06)"
                stroke="rgba(0,180,255,0.35)"
                strokeWidth="2"
              />

              {/* Water fill */}
              <g clipPath="url(#bottleClip)">
                <rect
                  x="18" y={fillY}
                  width="84" height={fillHeight + 5}
                  fill="url(#waterGrad)"
                  style={{ transition: "y 0.7s cubic-bezier(.4,0,.2,1), height 0.7s cubic-bezier(.4,0,.2,1)" }}
                />
                {progressPct > 0 && (
                  <ellipse
                    cx="60" cy={fillY}
                    rx="42" ry="5"
                    fill={waterColor}
                    opacity="0.8"
                    className={`bottle-wave ${ripple ? "bottle-wave-ripple" : ""}`}
                    style={{ transition: "cy 0.7s cubic-bezier(.4,0,.2,1)" }}
                  />
                )}
              </g>

              {/* Glass sheen */}
              <path
                d="M44,0 L44,18 C44,18 20,35 18,70 L18,272 Q18,285 30,285 L90,285 Q102,285 102,272 L102,70 C100,35 76,18 76,18 L76,0 Z"
                fill="url(#glassGrad)"
              />

              {/* Tick marks */}
              {[25, 50, 75].map(pct => {
                const ty = BOTTLE_BOTTOM - (pct / 100) * bottleHeight;
                return (
                  <g key={pct}>
                    <line x1="18" y1={ty} x2="26" y2={ty} stroke="rgba(0,180,255,0.5)" strokeWidth="1.5" />
                    <text x="10" y={ty + 4} fill="rgba(0,180,255,0.5)" fontSize="7" textAnchor="end" fontFamily="monospace">{pct}%</text>
                  </g>
                );
              })}

              {/* Cap */}
              <rect x="40" y="-6" width="40" height="10" rx="4"
                fill="rgba(0,180,255,0.25)"
                stroke="rgba(0,180,255,0.5)" strokeWidth="1.5"
              />

              {/* Percentage inside bottle */}
              {progressPct > 12 && (
                <text
                  x="60" y={fillY + Math.min(fillHeight / 2, 24)}
                  textAnchor="middle"
                  fill="white" fontSize="13" fontWeight="bold" fontFamily="monospace" opacity="0.9"
                  style={{ transition: "y 0.7s cubic-bezier(.4,0,.2,1)" }}
                >
                  {Math.round(progressPct)}%
                </text>
              )}
            </svg>

            {isGoalMet && <div className="bottle-glow" />}
          </div>

          {/* Stats & Buttons */}
          <div className="hydration-stats">
            <div className={`hydration-status-msg ${isGoalMet ? "goal-met" : ""}`}>
              {isGoalMet ? "🎉 Daily goal reached!" : `${remaining}L left to reach your goal`}
            </div>

            <div className="hydration-stat-block">
              <div className="hydration-stat-val" style={{ color: waterColor }}>
                {waterDrank.toFixed(2)}L
              </div>
              <div className="hydration-stat-label">consumed</div>
            </div>

            <div className="hydration-mini-bar">
              <div
                className="hydration-mini-fill"
                style={{
                  width: `${progressPct}%`,
                  background: `linear-gradient(90deg, ${waterColor2}, ${waterColor})`,
                }}
              />
            </div>
            <div className="hydration-mini-labels">
              <span>0L</span><span>{goal}L</span>
            </div>

            <div className="hydration-btns">
              {[0.25, 0.5, 1].map(v => (
                <button
                  key={v}
                  className="hydration-add-btn"
                  onClick={() => addWater(v)}
                  disabled={waterDrank >= goal + 0.5}
                >
                  <span className="hydration-btn-icon">+</span>
                  {v}L
                </button>
              ))}
            </div>

            <button className="hydration-reset-btn" onClick={reset}>↺ Reset</button>
          </div>
        </div>
      </div>

      {/* ── BMI Card (shown only when bmi is provided) ── */}
      {bmi != null && (
        <div className="bmi-card glass-card">
          <div className="bmi-card-header">
            <span className="bmi-card-title">⚖️ Body Mass Index</span>
            <span className="bmi-card-badge">BMI Score</span>
          </div>

          <div className="bmi-card-body">
            <BmiDonutChart bmi={bmi} />

            <div className="bmi-legend">
              {BMI_CATEGORIES.map(c => (
                <div
                  key={c.label}
                  className={`bmi-legend-item ${getBmiCategory(bmi).label === c.label ? "active" : ""}`}
                >
                  <span className="bmi-legend-dot" style={{ background: c.color }} />
                  <span className="bmi-legend-text">
                    {c.icon} <strong>{c.label}</strong>
                    <span className="bmi-legend-range">
                      {c.label === "Underweight" ? "< 18.5"
                        : c.label === "Normal" ? "18.5 – 24.9"
                          : c.label === "Overweight" ? "25 – 29.9"
                            : "≥ 30"}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
