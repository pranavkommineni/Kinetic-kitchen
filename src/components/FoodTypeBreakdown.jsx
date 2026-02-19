/**
 * FoodTypeBreakdown.jsx
 * ─────────────────────────────────────────────────────────────────
 * Classifies the user's calorie target into food type categories
 * with visual progress bars and emoji icons.
 *
 * Props:
 *   macros    — { protein, carbs, fats }
 *   targetCal — Total daily calorie target
 *   goal      — cutting | bulking | maintenance
 */

const FOOD_CATEGORIES = {
  cutting: [
    { name: "Lean Proteins",      emoji: "🍗", examples: "Chicken, Fish, Egg Whites, Greek Yogurt",   pct: 0.40, color: "#00ff96" },
    { name: "Complex Carbs",      emoji: "🥗", examples: "Brown Rice, Oats, Sweet Potato, Quinoa",    pct: 0.30, color: "#00b4ff" },
    { name: "Healthy Fats",       emoji: "🥑", examples: "Avocado, Olive Oil, Nuts, Seeds",           pct: 0.20, color: "#ffaa00" },
    { name: "Fibrous Vegetables", emoji: "🥦", examples: "Broccoli, Spinach, Kale, Bell Peppers",     pct: 0.10, color: "#ff6b9d" },
  ],
  bulking: [
    { name: "Complex Carbs",      emoji: "🍚", examples: "Rice, Pasta, Oats, Bread, Potatoes",        pct: 0.40, color: "#00b4ff" },
    { name: "Lean Proteins",      emoji: "🥩", examples: "Chicken, Beef, Eggs, Whey, Cottage Cheese", pct: 0.30, color: "#00ff96" },
    { name: "Healthy Fats",       emoji: "🥜", examples: "Peanut Butter, Olive Oil, Whole Eggs",      pct: 0.20, color: "#ffaa00" },
    { name: "Fruits & Veggies",   emoji: "🍌", examples: "Banana, Berries, Spinach, Broccoli",        pct: 0.10, color: "#ff6b9d" },
  ],
  maintenance: [
    { name: "Lean Proteins",      emoji: "🍗", examples: "Chicken, Fish, Tofu, Legumes, Eggs",        pct: 0.30, color: "#00ff96" },
    { name: "Complex Carbs",      emoji: "🌾", examples: "Whole Grains, Oats, Sweet Potato, Quinoa",  pct: 0.35, color: "#00b4ff" },
    { name: "Healthy Fats",       emoji: "🫒", examples: "Olive Oil, Nuts, Avocado, Fatty Fish",      pct: 0.25, color: "#ffaa00" },
    { name: "Fruits & Veggies",   emoji: "🥗", examples: "Mixed Greens, Berries, Apple, Cucumber",    pct: 0.10, color: "#ff6b9d" },
  ],
};

export default function FoodTypeBreakdown({ macros, targetCal, goal }) {
  const categories = FOOD_CATEGORIES[goal] ?? FOOD_CATEGORIES.maintenance;

  return (
    <div className="glass-card" style={{ marginBottom: "1.5rem" }}>
      <div style={{ fontFamily: "var(--font-head)", fontSize: ".85rem", color: "var(--neon-g)", marginBottom: "1.5rem" }}>
        🍽️ Calorie Breakdown by Food Type
      </div>

      <div className="food-type-grid">
        {categories.map((cat, i) => {
          const kcal = Math.round(targetCal * cat.pct);
          return (
            <div className="food-type-card" key={i} style={{ "--cat-color": cat.color }}>

              {/* Header */}
              <div className="food-type-header">
                <span className="food-type-emoji">{cat.emoji}</span>
                <div>
                  <div className="food-type-name">{cat.name}</div>
                  <div className="food-type-kcal" style={{ color: cat.color }}>{kcal} kcal</div>
                </div>
                <div className="food-type-pct" style={{ color: cat.color }}>{Math.round(cat.pct * 100)}%</div>
              </div>

              {/* Progress bar */}
              <div className="food-type-bar-wrap">
                <div className="food-type-bar" style={{ width: `${cat.pct * 100}%`, background: cat.color }} />
              </div>

              {/* Examples */}
              <div className="food-type-examples">{cat.examples}</div>

            </div>
          );
        })}
      </div>

      {/* Macro summary row */}
      <div className="macro-summary-row">
        <div className="macro-summary-item">
          <span className="macro-summary-val" style={{ color: "#00ff96" }}>{macros.protein}g</span>
          <span className="macro-summary-label">Protein</span>
        </div>
        <div className="macro-summary-divider" />
        <div className="macro-summary-item">
          <span className="macro-summary-val" style={{ color: "#00b4ff" }}>{macros.carbs}g</span>
          <span className="macro-summary-label">Carbs</span>
        </div>
        <div className="macro-summary-divider" />
        <div className="macro-summary-item">
          <span className="macro-summary-val" style={{ color: "#ffaa00" }}>{macros.fats}g</span>
          <span className="macro-summary-label">Fats</span>
        </div>
        <div className="macro-summary-divider" />
        <div className="macro-summary-item">
          <span className="macro-summary-val" style={{ color: "#ff6b9d" }}>{Math.round(targetCal * 0.1 / 4)}g</span>
          <span className="macro-summary-label">Fiber goal</span>
        </div>
      </div>

    </div>
  );
}
