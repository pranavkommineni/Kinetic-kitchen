/**
 * ResultsPanel.jsx
 * ─────────────────────────────────────────────────────────────────
 * Right-side panel showing results after form submission.
 * Shows a prompt if no results yet.
 */

import { useState } from "react";
import MetricCard from "./MetricCard";
import HydrationTracker from "./HydrationTracker";
import MealCard from "./MealCard";
import ChartsSection from "./ChartsSection";
import FoodTypeBreakdown from "./FoodTypeBreakdown";

export default function ResultsPanel({ results, loading }) {

  const [activeTab, setActiveTab] = useState("pre");

  // ── EMPTY STATE ────────────────────────────────────────────────
  if (!results && !loading) {
    return (
      <div className="results-empty">
        <div className="empty-icon">🥗</div>
        <h3 className="empty-title">Your Plan Appears Here</h3>
        <p className="empty-sub">Fill in your details on the left and hit <strong>Generate Plan</strong> to see your personalized nutrition breakdown.</p>
        <div className="empty-steps">
          {["Enter age, gender, height & weight", "Set your fitness goal", "Add workout details", "Hit Generate Plan"].map((s, i) => (
            <div className="empty-step" key={i}>
              <span className="empty-step-num">{i + 1}</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── LOADING ────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="results-empty">
        <div className="spinner" />
        <p style={{ color: "var(--muted)", marginTop: "1rem" }}>Crunching your numbers...</p>
      </div>
    );
  }

  // ── RESULTS ────────────────────────────────────────────────────
  const { bmr, tdee, targetCal, macros, workoutBurn, meals, surplus, hydration, form } = results;
  const goalTag = surplus > 0 ? "surplus" : surplus < 0 ? "deficit" : "maintain";

  const metrics = [
    { value: bmr, unit: "kcal", label: "BMR" },
    { value: tdee, unit: "kcal", label: "TDEE" },
    { value: targetCal, unit: "kcal", label: "Daily Target" },
    { value: workoutBurn, unit: "kcal", label: "Workout Burn" },
    { value: macros.protein, unit: "g", label: "Protein" },
    { value: macros.carbs, unit: "g", label: "Carbs" },
    { value: macros.fats, unit: "g", label: "Fats" },
    { value: hydration, unit: "L", label: "Hydration" },
  ];

  return (
    <div className="results-panel">

      {/* ── STATUS BANNER ─────────────────────────────────────── */}
      <div className="status-banner">
        <div>
          <div style={{ fontFamily: "var(--font-head)", fontSize: ".75rem", color: "var(--muted)", marginBottom: ".25rem" }}>CALORIE STATUS</div>
          <span className={`tag-pill tag-${goalTag}`}>
            {surplus > 0 ? `+${surplus} kcal SURPLUS` : surplus < 0 ? `${surplus} kcal DEFICIT` : "MAINTENANCE"}
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "var(--font-head)", fontSize: "1.5rem", fontWeight: 700, color: "var(--neon-g)" }}>{targetCal}</div>
          <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>kcal/day target</div>
        </div>
      </div>

      {/* ── METRIC GRID ───────────────────────────────────────── */}
      <div className="results-grid">
        {metrics.map((m, i) => (
          <MetricCard key={i} value={m.value} unit={m.unit} label={m.label} />
        ))}
      </div>

      {/* ── FOOD TYPE BREAKDOWN ───────────────────────────────── */}
      <FoodTypeBreakdown macros={macros} targetCal={targetCal} goal={form.goal} />

      {/* ── HYDRATION + BMI ─────────────────────────────────── */}
      <HydrationTracker
        goal={hydration}
        bmi={parseFloat((+form.weight / Math.pow(+form.height / 100, 2)).toFixed(1))}
      />

      {/* ── MEALS ─────────────────────────────────────────────── */}
      <div className="glass-card" style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontFamily: "var(--font-head)", fontSize: ".85rem", color: "var(--neon-g)", marginBottom: "1rem" }}>
          🍽️ Meal Recommendations
        </div>
        <div className="tab-nav">
          <button className={`tab-btn ${activeTab === "pre" ? "active" : ""}`} onClick={() => setActiveTab("pre")}>Pre-Workout</button>
          <button className={`tab-btn ${activeTab === "post" ? "active" : ""}`} onClick={() => setActiveTab("post")}>Post-Workout</button>
        </div>
        <div className="meal-grid">
          {meals[activeTab].map((meal, i) => (
            <MealCard key={i} meal={meal} timing={activeTab} />
          ))}
        </div>
      </div>

      {/* ── CHARTS ────────────────────────────────────────────── */}
      <ChartsSection results={results} />

    </div>
  );
}
