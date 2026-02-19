# ⚡ Kinetic Kitchen — Activity-Based Nutrition Assistant

A full-stack React web application that connects physical activity with personalized nutrition.

---

## 📁 Folder Structure

```
kinetic-kitchen/
├── public/
│   └── index.html
├── src/
│   ├── main.jsx                  ← React entry point
│   ├── App.jsx                   ← Root component, layout & state orchestration
│   │
│   ├── components/               ← UI Components (one responsibility each)
│   │   ├── Navbar.jsx            ← Fixed navigation bar
│   │   ├── Hero.jsx              ← Landing hero section
│   │   ├── CalculatorForm.jsx    ← User input form with validation
│   │   ├── Dashboard.jsx         ← Results dashboard (metrics + meals + charts)
│   │   ├── MetricCard.jsx        ← Single stat display card
│   │   ├── MealCard.jsx          ← Single meal suggestion card
│   │   ├── HydrationTracker.jsx  ← Interactive water intake tracker
│   │   ├── ChartsSection.jsx     ← All 4 Recharts visualizations
│   │   ├── AboutSection.jsx      ← Science info cards
│   │   └── Footer.jsx            ← App footer
│   │
│   ├── hooks/
│   │   └── useNutrition.js       ← Custom hook: form state, validation, calculation
│   │
│   ├── utils/
│   │   └── nutritionEngine.js    ← Pure functions: BMR, TDEE, macros, hydration
│   │
│   ├── data/
│   │   └── meals.js              ← Meal recommendation data by goal
│   │
│   └── styles/
│       └── global.css            ← All CSS (variables, layout, animations)
│
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

## 🧠 Architecture

| Layer | File | Purpose |
|---|---|---|
| **Logic** | `nutritionEngine.js` | Pure math functions (BMR, TDEE, macros) |
| **Data** | `meals.js` | Static meal database |
| **State** | `useNutrition.js` | Custom hook managing all form + result state |
| **UI** | `components/*.jsx` | Presentational components, each focused on one section |
| **Root** | `App.jsx` | Wires everything together, passes props down |

## 🔬 Science

- **BMR**: Mifflin-St Jeor Equation
- **TDEE**: BMR × Activity Multiplier (5 levels)
- **Goal Calories**: TDEE ±15-20% based on goal
- **Macros**: Goal-specific P/C/F percentage splits
- **Hydration**: Body weight × 0.033L + workout adjustment
