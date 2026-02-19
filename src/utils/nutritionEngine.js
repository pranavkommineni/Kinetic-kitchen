/**
 * nutritionEngine.js
 * ─────────────────────────────────────────────────────────────────
 * Pure utility functions for all nutrition calculations.
 * No React, no side-effects — just math.
 *
 * Functions exported:
 *  - calcBMR()          → Basal Metabolic Rate (Mifflin-St Jeor)
 *  - calcTDEE()         → Total Daily Energy Expenditure
 *  - calcGoalCalories() → Adjusted calories based on fitness goal
 *  - calcMacros()       → Protein / Carbs / Fats in grams
 *  - calcHydration()    → Daily water intake in litres
 *  - calcWorkoutBurn()  → Estimated calories burned per workout
 *  - genWeeklyData()    → Simulated 7-day calorie history for charts
 */

// ─── CONSTANTS ─────────────────────────────────────────────────────────────

/** Multiply BMR by these to get TDEE based on lifestyle activity level */
export const ACTIVITY_MULTIPLIERS = {
  sedentary:   1.2,    // Desk job, little to no exercise
  light:       1.375,  // Light exercise 1–3 days/week
  moderate:    1.55,   // Moderate exercise 3–5 days/week
  active:      1.725,  // Hard exercise 6–7 days/week
  very_active: 1.9,    // Very hard exercise / physical job
};

/**
 * Estimated calories burned per workout session by type and intensity.
 * Values represent a typical 60-minute session; scaled by duration below.
 */
export const WORKOUT_BURN_TABLE = {
  cardio:   { low: 200, moderate: 350, high: 500, extreme: 700 },
  strength: { low: 150, moderate: 280, high: 420, extreme: 580 },
  hiit:     { low: 250, moderate: 400, high: 600, extreme: 800 },
  yoga:     { low:  80, moderate: 150, high: 250, extreme: 350 },
};

/**
 * Macro percentage splits by goal (Protein / Carbs / Fat).
 * These follow evidence-based sports nutrition guidelines.
 */
const MACRO_SPLITS = {
  cutting:     { prot: 0.40, carb: 0.30, fat: 0.30 },
  bulking:     { prot: 0.30, carb: 0.50, fat: 0.20 },
  maintenance: { prot: 0.30, carb: 0.40, fat: 0.30 },
};

// ─── FUNCTIONS ──────────────────────────────────────────────────────────────

/**
 * Calculate Basal Metabolic Rate using the Mifflin-St Jeor equation.
 *
 * Formula:
 *   Men:   BMR = (10 × weight) + (6.25 × height) − (5 × age) + 5
 *   Women: BMR = (10 × weight) + (6.25 × height) − (5 × age) − 161
 *
 * @param {Object} params
 * @param {"male"|"female"} params.gender
 * @param {number} params.weight - Body weight in kilograms
 * @param {number} params.height - Height in centimetres
 * @param {number} params.age    - Age in years
 * @returns {number} BMR in kcal/day
 */
export function calcBMR({ gender, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(gender === "male" ? base + 5 : base - 161);
}

/**
 * Calculate Total Daily Energy Expenditure.
 * TDEE = BMR × Activity Multiplier
 *
 * @param {number} bmr           - Result from calcBMR()
 * @param {string} activityLevel - Key from ACTIVITY_MULTIPLIERS
 * @returns {number} TDEE in kcal/day
 */
export function calcTDEE(bmr, activityLevel) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] ?? 1.55;
  return Math.round(bmr * multiplier);
}

/**
 * Adjust TDEE based on the user's fitness goal.
 *
 * - Cutting:     −20% (caloric deficit for fat loss)
 * - Bulking:     +15% (caloric surplus for muscle growth)
 * - Maintenance: ±0%  (energy balance)
 *
 * @param {number} tdee
 * @param {"cutting"|"bulking"|"maintenance"} goal
 * @returns {number} Target calories in kcal/day
 */
export function calcGoalCalories(tdee, goal) {
  if (goal === "cutting")  return Math.round(tdee * 0.80);
  if (goal === "bulking")  return Math.round(tdee * 1.15);
  return tdee;
}

/**
 * Calculate daily macronutrient targets in grams.
 *
 * Calorie-to-gram conversions:
 *   Protein: 4 kcal/g
 *   Carbs:   4 kcal/g
 *   Fat:     9 kcal/g
 *
 * @param {number} calories - Target daily calories
 * @param {"cutting"|"bulking"|"maintenance"} goal
 * @returns {{ protein: number, carbs: number, fats: number }}
 */
export function calcMacros(calories, goal) {
  const { prot, carb, fat } = MACRO_SPLITS[goal] ?? MACRO_SPLITS.maintenance;
  return {
    protein: Math.round((calories * prot) / 4),
    carbs:   Math.round((calories * carb) / 4),
    fats:    Math.round((calories * fat)  / 9),
  };
}

/**
 * Calculate recommended daily water intake in litres.
 *
 * Base: weight (kg) × 0.033 L
 * Extra: duration (hrs) × intensity multiplier (0.5–0.75 L/hr)
 *
 * @param {number} weight          - Body weight in kg
 * @param {number} workoutDuration - Workout duration in minutes
 * @param {string} intensity       - Workout intensity level
 * @returns {number} Water intake in litres (1 decimal place)
 */
export function calcHydration(weight, workoutDuration, intensity) {
  const base  = weight * 0.033;
  const isHighIntensity = intensity === "high" || intensity === "extreme";
  const extra = (workoutDuration / 60) * (isHighIntensity ? 0.75 : 0.5);
  return parseFloat((base + extra).toFixed(1));
}

/**
 * Estimate calories burned in a single workout session.
 * Scales the table values (based on 60-min reference) by actual duration.
 *
 * @param {string} workoutType - cardio | strength | hiit | yoga
 * @param {string} intensity   - low | moderate | high | extreme
 * @param {number} duration    - Workout duration in minutes
 * @returns {number} Estimated kcal burned
 */
export function calcWorkoutBurn(workoutType, intensity, duration) {
  const basePerHour = WORKOUT_BURN_TABLE[workoutType]?.[intensity] ?? 300;
  return Math.round(basePerHour * (duration / 60));
}

/**
 * Generate simulated 7-day calorie history for chart visualizations.
 * Adds realistic ±10% variation around the target and simulates
 * lower burn on weekends.
 *
 * @param {number} targetCal - Daily calorie target
 * @returns {Array<{ day: string, consumed: number, burned: number }>}
 */
export function genWeeklyData(targetCal) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day, i) => ({
    day,
    consumed: Math.round(targetCal * (0.9 + Math.random() * 0.2)),
    burned:   Math.round((300 + Math.random() * 400) * (i < 5 ? 1 : 0.5)),
  }));
}
