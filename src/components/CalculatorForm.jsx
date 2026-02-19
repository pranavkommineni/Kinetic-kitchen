/**
 * CalculatorForm.jsx — Left sidebar input form
 */

export default function CalculatorForm({ form, errors, loading, onChange, onSubmit }) {
  return (
    <div className="glass-card" style={{ height: "100%" }}>

      <div className="form-section-title">📋 Personal Metrics</div>
      <div className="form-grid-single">

        <div className="form-group">
          <label className="form-label">Age</label>
          <input className={`form-input ${errors.age ? "input-error" : ""}`}
            type="number" name="age" placeholder="e.g. 28"
            value={form.age} onChange={onChange} />
          {errors.age && <span className="form-error">⚠ {errors.age}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Gender</label>
          <select className="form-select" name="gender" value={form.gender} onChange={onChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Height (cm)</label>
          <input className={`form-input ${errors.height ? "input-error" : ""}`}
            type="number" name="height" placeholder="e.g. 175"
            value={form.height} onChange={onChange} />
          {errors.height && <span className="form-error">⚠ {errors.height}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Weight (kg)</label>
          <input className={`form-input ${errors.weight ? "input-error" : ""}`}
            type="number" name="weight" placeholder="e.g. 75"
            value={form.weight} onChange={onChange} />
          {errors.weight && <span className="form-error">⚠ {errors.weight}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Fitness Goal</label>
          <select className="form-select" name="goal" value={form.goal} onChange={onChange}>
            <option value="cutting">Cutting (Fat Loss)</option>
            <option value="bulking">Bulking (Muscle Gain)</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Activity Level</label>
          <select className="form-select" name="activityLevel" value={form.activityLevel} onChange={onChange}>
            <option value="sedentary">Sedentary (desk job)</option>
            <option value="light">Light (1–3 days/wk)</option>
            <option value="moderate">Moderate (3–5 days/wk)</option>
            <option value="active">Active (6–7 days/wk)</option>
            <option value="very_active">Very Active (athlete)</option>
          </select>
        </div>

      </div>

      <div className="form-section-title">🏋️ Workout Details</div>
      <div className="form-grid-single">

        <div className="form-group">
          <label className="form-label">Workout Type</label>
          <select className="form-select" name="workoutType" value={form.workoutType} onChange={onChange}>
            <option value="cardio">Cardio</option>
            <option value="strength">Strength Training</option>
            <option value="hiit">HIIT</option>
            <option value="yoga">Yoga / Flexibility</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Duration (min)</label>
          <input className={`form-input ${errors.workoutDuration ? "input-error" : ""}`}
            type="number" name="workoutDuration" placeholder="e.g. 45"
            value={form.workoutDuration} onChange={onChange} />
          {errors.workoutDuration && <span className="form-error">⚠ {errors.workoutDuration}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Intensity</label>
          <select className="form-select" name="intensity" value={form.intensity} onChange={onChange}>
            <option value="low">Low</option>
            <option value="moderate">Moderate</option>
            <option value="high">High</option>
            <option value="extreme">Extreme</option>
          </select>
        </div>

      </div>

      <button className="submit-btn" onClick={onSubmit} disabled={loading}>
        {loading ? "CALCULATING..." : "⚡ GENERATE PLAN"}
      </button>

    </div>
  );
}
