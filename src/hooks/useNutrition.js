/**
 * useNutrition.js
 * ─────────────────────────────────────────────────────────────────
 * Custom React hook that manages:
 *
 *  1. FORM STATE       — All user input fields
 *  2. VALIDATION       — Field-level error messages
 *  3. CALCULATION      — Calls nutrition engine functions
 *  4. RESULTS STATE    — Computed nutrition data passed to Dashboard
 *  5. UI STATE         — Loading spinner, toast notifications
 *
 * Usage:
 *   const { form, errors, results, loading, handleChange, handleSubmit } = useNutrition();
 */

import { useState, useCallback } from "react";
import {
  calcBMR,
  calcTDEE,
  calcGoalCalories,
  calcMacros,
  calcHydration,
  calcWorkoutBurn,
  genWeeklyData,
} from "../utils/nutritionEngine";
import { MEALS } from "../data/meals";

// ─── INITIAL FORM VALUES ────────────────────────────────────────────────────
const INITIAL_FORM = {
  age:           "",
  gender:        "male",
  height:        "",           // cm
  weight:        "",           // kg
  goal:          "maintenance",
  activityLevel: "moderate",
  workoutType:   "strength",
  workoutDuration: "45",       // minutes
  intensity:     "moderate",
};

// ─── HOOK ───────────────────────────────────────────────────────────────────
export function useNutrition() {
  const [form,    setForm]    = useState(INITIAL_FORM);
  const [errors,  setErrors]  = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast,   setToast]   = useState(null);

  // ── FORM HANDLER ──────────────────────────────────────────────────────────
  /**
   * Generic change handler — works for both <input> and <select> elements.
   * Clears the error for a field as soon as the user edits it.
   */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  }, []);

  // ── VALIDATION ────────────────────────────────────────────────────────────
  /**
   * Validates all required numeric fields.
   * Returns an errors object; empty object means validation passed.
   */
  const validate = (f) => {
    const e = {};
    if (!f.age    || +f.age    < 10  || +f.age    > 100) e.age    = "Age must be between 10 and 100";
    if (!f.height || +f.height < 100 || +f.height > 250) e.height = "Height must be 100–250 cm";
    if (!f.weight || +f.weight < 30  || +f.weight > 300) e.weight = "Weight must be 30–300 kg";
    if (!f.workoutDuration || +f.workoutDuration < 5)    e.workoutDuration = "Minimum 5 minutes";
    return e;
  };

  // ── TOAST ─────────────────────────────────────────────────────────────────
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // ── SUBMIT ────────────────────────────────────────────────────────────────
  /**
   * Runs validation → simulates API call delay → runs calculations → sets results.
   */
  const handleSubmit = useCallback(async () => {
    // 1. Validate
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("⚠️ Please fix the form errors");
      return;
    }

    setErrors({});
    setLoading(true);

    // 2. Simulate async (backend API call in a real app)
    await new Promise(resolve => setTimeout(resolve, 1200));

    // 3. Run calculations
    const weight   = +form.weight;
    const height   = +form.height;
    const age      = +form.age;
    const duration = +form.workoutDuration;

    const bmr         = calcBMR({ gender: form.gender, weight, height, age });
    const tdee        = calcTDEE(bmr, form.activityLevel);
    const targetCal   = calcGoalCalories(tdee, form.goal);
    const macros      = calcMacros(targetCal, form.goal);
    const hydration   = calcHydration(weight, duration, form.intensity);
    const workoutBurn = calcWorkoutBurn(form.workoutType, form.intensity, duration);
    const weeklyData  = genWeeklyData(targetCal);
    const meals       = MEALS[form.goal];
    const surplus     = targetCal - tdee;

    // 4. Set results
    setResults({
      bmr,
      tdee,
      targetCal,
      macros,
      hydration,
      workoutBurn,
      weeklyData,
      meals,
      surplus,
      form: { ...form },   // snapshot of inputs used
    });

    setLoading(false);
    showToast("✅ Nutrition plan calculated!");
  }, [form]);

  // ── RESET ─────────────────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    setForm(INITIAL_FORM);
    setResults(null);
    setErrors({});
  }, []);

  return {
    form,
    errors,
    results,
    loading,
    toast,
    handleChange,
    handleSubmit,
    handleReset,
  };
}
