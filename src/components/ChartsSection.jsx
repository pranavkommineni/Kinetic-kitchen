/**
 * ChartsSection.jsx
 * ─────────────────────────────────────────────────────────────────
 * Renders all 4 nutrition data visualizations using Recharts:
 *
 *  1. Macronutrient Pie Chart
 *  2. Weekly Calories: Consumed vs Burned (Bar Chart)
 *  3. Weekly Calorie Completion (Custom Progress Bars)
 *  4. Daily Calorie Balance / Deficit–Surplus (Line Chart)
 *
 * Props:
 *   results — Full results object from useNutrition
 */

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
  LineChart, Line,
  ResponsiveContainer,
} from "recharts";

// Neon palette matching global CSS
const MACRO_COLORS = ["#00ff96", "#00b4ff", "#ffaa00"];

// Custom tooltip shared by bar/line charts
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="label">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value} kcal
        </p>
      ))}
    </div>
  );
}

export default function ChartsSection({ results }) {
  const { macros, weeklyData, targetCal } = results;

  // Data for the macro pie chart (convert grams → kcal for fair comparison)
  const macroData = [
    { name: "Protein", value: macros.protein * 4 },
    { name: "Carbs",   value: macros.carbs   * 4 },
    { name: "Fats",    value: macros.fats     * 9 },
  ];

  // Data for the daily balance line chart
  const deficitData = weeklyData.map(d => ({
    day:     d.day,
    balance: d.consumed - d.burned - targetCal,
  }));

  return (
    <>
      <div className="section-header" style={{ marginTop: "3rem" }}>
        <span className="section-tag">Visualize</span>
        <h2 className="section-title">Nutrition Analytics</h2>
      </div>

      <div className="charts-grid">

        {/* ── 1. MACRO PIE ──────────────────────────────────────── */}
        <div className="glass-card chart-card">
          <div className="chart-title">MACRONUTRIENT SPLIT</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={macroData}
                cx="50%" cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {macroData.map((_, i) => (
                  <Cell key={i} fill={MACRO_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                formatter={v => `${v} kcal`}
                contentStyle={{ background: "#0a1118", border: "1px solid rgba(0,255,150,0.2)", borderRadius: 8 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ── 2. WEEKLY BAR ─────────────────────────────────────── */}
        <div className="glass-card chart-card">
          <div className="chart-title">WEEKLY CALORIES: CONSUMED vs BURNED</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "#5a7a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5a7a8a", fontSize: 10 }} axisLine={false} tickLine={false} width={40} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="consumed" name="Consumed" fill="#00ff96" radius={[4, 4, 0, 0]} />
              <Bar dataKey="burned"   name="Burned"   fill="#00b4ff" radius={[4, 4, 0, 0]} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#5a7a8a" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ── 3. WEEKLY PROGRESS BARS ───────────────────────────── */}
        <div className="glass-card chart-card">
          <div className="chart-title">WEEKLY CALORIE COMPLETION</div>
          <div className="week-grid">
            {weeklyData.map(d => {
              const pct = Math.min(100, Math.round((d.consumed / targetCal) * 100));
              return (
                <div className="day-col" key={d.day}>
                  <div className="day-label">{d.day}</div>
                  <div className="day-bar-wrap">
                    <div className="day-bar" style={{ height: `${pct}%` }} />
                  </div>
                  <div className="day-val">{pct}%</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 4. DEFICIT / SURPLUS LINE ─────────────────────────── */}
        <div className="glass-card chart-card">
          <div className="chart-title">DAILY CALORIE BALANCE</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={deficitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "#5a7a8a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5a7a8a", fontSize: 10 }} axisLine={false} tickLine={false} width={45} />
              <Tooltip
                contentStyle={{ background: "#0a1118", border: "1px solid rgba(0,255,150,0.2)", borderRadius: 8, fontSize: 12 }}
                formatter={v => [`${v > 0 ? "+" : ""}${v} kcal`, "Balance"]}
              />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#00ff96"
                strokeWidth={2.5}
                dot={{ fill: "#00ff96", r: 4 }}
                activeDot={{ r: 6, fill: "#00b4ff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </>
  );
}
