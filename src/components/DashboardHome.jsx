/**
 * DashboardHome.jsx
 * ─────────────────────────────────────────────────────────────────
 * Main dashboard shown right after login.
 * Shows welcome, quick stats, and a prompt to use the calculator.
 *
 * Props:
 *   username    — logged in username
 *   results     — nutrition results (null if not calculated yet)
 *   onGoCalc    — navigate to calculator tab
 */

import FoodTypeBreakdown from "./FoodTypeBreakdown";
import ChartsSection from "./ChartsSection";
import HydrationTracker from "./HydrationTracker";

export default function DashboardHome({ username, results, onGoCalc }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="dashboard-home">

      {/* ── WELCOME HEADER ────────────────────────────────────── */}
      <div className="dash-welcome">
        <div>
          <div className="dash-greeting">{greeting}, <span>{username}!</span> 👋</div>
          <div className="dash-sub">Here's your nutrition overview for today.</div>
        </div>
        {!results && (
          <button className="hero-cta" onClick={onGoCalc} style={{ animation: "none" }}>
            ⚡ Get My Plan
          </button>
        )}
      </div>

      {/* ── NO RESULTS YET ────────────────────────────────────── */}
      {!results && (
        <div className="dash-empty-grid">
          {[
            { icon: "🔥", title: "Calorie Target", desc: "Calculate your personalized daily calorie goal" },
            { icon: "💪", title: "Macro Split", desc: "Get your protein, carbs & fat targets" },
            { icon: "🍽️", title: "Meal Plan", desc: "Pre & post-workout meal recommendations" },
            { icon: "💧", title: "Hydration", desc: "Science-based daily water intake goal" },
            { icon: "📊", title: "Progress Charts", desc: "Visualize your weekly calorie balance" },
            { icon: "🥗", title: "Food Breakdown", desc: "Calories classified by food category" },
          ].map((card, i) => (
            <div className="dash-feature-card glass-card" key={i} onClick={onGoCalc}>
              <div className="dash-feature-icon">{card.icon}</div>
              <div className="dash-feature-title">{card.title}</div>
              <div className="dash-feature-desc">{card.desc}</div>
              <div className="dash-feature-cta">Calculate →</div>
            </div>
          ))}
        </div>
      )}

      {/* ── RESULTS OVERVIEW ──────────────────────────────────── */}
      {results && (
        <>
          {/* Quick stats row */}
          <div className="dash-stats-row">
            {[
              { icon: "🔥", val: results.targetCal, unit: "kcal", label: "Daily Target", color: "#00ff96" },
              { icon: "💪", val: results.macros.protein, unit: "g", label: "Protein", color: "#00b4ff" },
              { icon: "⚡", val: results.workoutBurn, unit: "kcal", label: "Workout Burn", color: "#ffaa00" },
              { icon: "💧", val: results.hydration, unit: "L", label: "Water Goal", color: "#ff6b9d" },
            ].map((s, i) => (
              <div className="dash-stat-card glass-card" key={i}>
                <div className="dash-stat-icon">{s.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem", fontWeight: 700, color: s.color }}>
                    {s.val}<span style={{ fontSize: ".8rem", opacity: .7 }}> {s.unit}</span>
                  </div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Food type breakdown */}
          <FoodTypeBreakdown
            macros={results.macros}
            targetCal={results.targetCal}
            goal={results.form.goal}
          />

          {/* Hydration tracker + BMI */}
          <HydrationTracker
            goal={results.hydration}
            bmi={parseFloat((+results.form.weight / Math.pow(+results.form.height / 100, 2)).toFixed(1))}
          />

          {/* Charts */}
          <ChartsSection results={results} />
        </>
      )}

    </div>
  );
}
