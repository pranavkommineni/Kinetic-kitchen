/**
 * MealCard.jsx
 * ─────────────────────────────────────────────────────────────────
 * Displays a single meal recommendation with macro breakdown.
 *
 * Props:
 *   meal   — Meal object: { name, desc, p, c, f, kcal }
 *   timing — "pre" | "post" (controls the label shown)
 */

export default function MealCard({ meal, timing }) {
  const timingLabel = timing === "pre" ? "⚡ Pre-Workout" : "🔄 Post-Workout";

  return (
    <div className="meal-card">
      {/* Timing badge */}
      <div className="meal-timing">{timingLabel}</div>

      {/* Meal name */}
      <div className="meal-name">{meal.name}</div>

      {/* Macro pills */}
      <div className="meal-macros">
        <span className="meal-macro macro-p">P: {meal.p}g</span>
        <span className="meal-macro macro-c">C: {meal.c}g</span>
        <span className="meal-macro macro-f">F: {meal.f}g</span>
      </div>

      {/* Description */}
      <div className="meal-desc">{meal.desc}</div>

      {/* Calorie count */}
      <div className="meal-kcal">{meal.kcal} kcal</div>
    </div>
  );
}
