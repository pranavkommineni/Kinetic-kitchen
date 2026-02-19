/**
 * MetricCard.jsx
 * ─────────────────────────────────────────────────────────────────
 * Reusable card for displaying a single numeric nutrition metric.
 *
 * Props:
 *   value  — The numeric value to display (e.g. 2150)
 *   unit   — Unit label (e.g. "kcal", "g", "L")
 *   label  — Description label below the value
 */

export default function MetricCard({ value, unit, label }) {
  return (
    <div className="metric-card">
      <div>
        <span className="metric-val">{value}</span>
        <span className="metric-unit"> {unit}</span>
      </div>
      <div className="metric-label">{label}</div>
    </div>
  );
}
