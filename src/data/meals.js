/**
 * meals.js
 * ─────────────────────────────────────────────────────────────────
 * Static meal recommendation database.
 *
 * Structure: MEALS[goal][timing] → Array of meal objects
 *
 * Each meal object:
 * {
 *   name: string,   — Display name
 *   desc: string,   — Description / prep notes
 *   p:    number,   — Protein in grams
 *   c:    number,   — Carbohydrates in grams
 *   f:    number,   — Fats in grams
 *   kcal: number,   — Total calories
 * }
 */

export const MEALS = {

  // ── CUTTING ─────────────────────────────────────────────────────
  // High protein, lower carbs & calories to support fat loss
  cutting: {
    pre: [
      {
        name: "Greek Yogurt & Berries",
        desc: "Low-fat Greek yogurt with mixed berries and a drizzle of honey. High protein, moderate carbs.",
        p: 20, c: 25, f: 3, kcal: 207,
      },
      {
        name: "Egg White Omelette",
        desc: "Egg whites with spinach, bell pepper, and feta. Lean protein with micronutrient-dense veggies.",
        p: 24, c: 6, f: 5, kcal: 165,
      },
    ],
    post: [
      {
        name: "Protein Shake + Banana",
        desc: "Whey protein shake blended with a banana for fast-digesting carbs to kickstart recovery.",
        p: 30, c: 30, f: 3, kcal: 267,
      },
      {
        name: "Tuna Rice Bowl",
        desc: "Canned tuna over brown rice with cucumber, avocado, and soy sauce.",
        p: 35, c: 40, f: 8, kcal: 372,
      },
    ],
  },

  // ── BULKING ──────────────────────────────────────────────────────
  // Higher carbs and calories to fuel muscle growth
  bulking: {
    pre: [
      {
        name: "Oats & Peanut Butter",
        desc: "Rolled oats with whole milk, banana, and 2 tbsp peanut butter. Dense caloric load pre-lift.",
        p: 18, c: 65, f: 18, kcal: 490,
      },
      {
        name: "Whole-Egg Scramble",
        desc: "3 whole eggs, 2 slices sourdough toast with avocado. Calorie-dense muscle fuel.",
        p: 24, c: 42, f: 22, kcal: 458,
      },
    ],
    post: [
      {
        name: "Chicken & Sweet Potato",
        desc: "Grilled chicken breast with roasted sweet potato and broccoli. The classic mass builder.",
        p: 50, c: 55, f: 8, kcal: 496,
      },
      {
        name: "Mass Shake",
        desc: "Whole milk, whey, oats, banana, peanut butter blended. 700+ kcal liquid meal.",
        p: 48, c: 90, f: 22, kcal: 754,
      },
    ],
  },

  // ── MAINTENANCE ──────────────────────────────────────────────────
  // Balanced macros for body recomposition and sustained energy
  maintenance: {
    pre: [
      {
        name: "Cottage Cheese & Fruit",
        desc: "Low-fat cottage cheese with pineapple and walnuts. Balanced protein and carbs.",
        p: 22, c: 28, f: 7, kcal: 263,
      },
      {
        name: "Whole Grain Toast & Eggs",
        desc: "2 poached eggs on whole grain toast with sliced tomato and olive oil.",
        p: 18, c: 30, f: 12, kcal: 296,
      },
    ],
    post: [
      {
        name: "Salmon & Quinoa",
        desc: "Baked salmon fillet with quinoa, edamame, and lemon tahini dressing.",
        p: 42, c: 48, f: 18, kcal: 530,
      },
      {
        name: "Turkey Wrap",
        desc: "Lean turkey, hummus, mixed greens, and roasted red pepper in a whole wheat wrap.",
        p: 35, c: 45, f: 10, kcal: 410,
      },
    ],
  },
};
