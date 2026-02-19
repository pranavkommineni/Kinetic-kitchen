/**
 * CalculatorPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Two-column layout:
 *   LEFT  — section title + user input form
 *   RIGHT — results / prompt to fill form
 */

import CalculatorForm from "./CalculatorForm";
import ResultsPanel   from "./ResultsPanel";

export default function CalculatorPage({ form, errors, loading, results, onChange, onSubmit }) {
  return (
    <div className="calc-page">

      {/* ── PAGE TITLE ─────────────────────────────────────────── */}
      <div className="page-title-block">
        <span className="section-tag">Nutrition Calculator</span>
        <h1 className="page-title">Your Personal Nutrition Plan</h1>
        <p className="page-subtitle">
          Enter your details and workout info to get a science-backed calorie, macro, and meal plan.
        </p>
      </div>

      {/* ── TWO-COLUMN LAYOUT ──────────────────────────────────── */}
      <div className="calc-layout">

        {/* LEFT — Form */}
        <aside className="calc-sidebar">
          <CalculatorForm
            form={form}
            errors={errors}
            loading={loading}
            onChange={onChange}
            onSubmit={onSubmit}
          />
        </aside>

        {/* RIGHT — Results */}
        <main className="calc-main">
          <ResultsPanel results={results} loading={loading} />
        </main>

      </div>
    </div>
  );
}
