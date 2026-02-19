/**
 * LoginPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Login screen shown before the main app.
 * Demo credentials: admin / kinetic123
 *
 * Validation rules:
 *   - Username: required
 *   - Password: required, minimum 7 characters
 *
 * Props:
 *   onLogin(username) — called when login succeeds
 */

import { useState } from "react";

const VALID_USERS = [
  { username: "admin", password: "kinetic123" },
  { username: "pranav", password: "fitness123" },
  { username: "demo", password: "demo1234" },
];

function getPasswordStrength(pw) {
  if (pw.length === 0) return { level: 0, label: "", color: "transparent" };
  if (pw.length < 4) return { level: 1, label: "Too short", color: "#ff4d6d" };
  if (pw.length < 7) return { level: 2, label: "Weak", color: "#ff9900" };
  if (pw.length < 10) return { level: 3, label: "Fair", color: "#ffdd00" };
  const hasUpper = /[A-Z]/.test(pw);
  const hasNum = /[0-9]/.test(pw);
  const hasSym = /[^A-Za-z0-9]/.test(pw);
  const extras = [hasUpper, hasNum, hasSym].filter(Boolean).length;
  if (extras >= 2) return { level: 5, label: "Strong", color: "#00ff96" };
  return { level: 4, label: "Good", color: "#00b4ff" };
}

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [focused, setFocused] = useState("");

  const strength = getPasswordStrength(password);

  const shake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  const handleSubmit = () => {
    const e = {};
    if (!username.trim()) {
      e.username = "Username is required";
    }
    if (!password) {
      e.password = "Password is required";
    } else if (password.length < 7) {
      e.password = "Password must be at least 7 characters";
    }

    if (Object.keys(e).length) { setErrors(e); shake(); return; }

    const match = VALID_USERS.find(
      u => u.username === username.trim().toLowerCase() && u.password === password
    );

    if (!match) {
      setErrors({ general: "Invalid username or password. Please try again." });
      shake();
      return;
    }

    onLogin(match.username);
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSubmit(); };

  const clearError = (field) => setErrors(prev => {
    const next = { ...prev };
    delete next[field];
    delete next.general;
    return next;
  });

  return (
    <div className="login-page">
      {/* Animated background grid */}
      <div className="login-bg-grid" />

      {/* Background orbs */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />

      {/* Floating particles */}
      <div className="login-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`login-particle login-particle-${i + 1}`} />
        ))}
      </div>

      <div className={`login-box ${shaking ? "shake" : ""}`}>

        {/* Top accent line */}
        <div className="login-accent-line" />

        {/* Logo */}
        <div className="login-logo-wrap">
          <div className="login-logo-icon">⚡</div>
          <div>
            <div className="login-logo">KINETIC KITCHEN</div>
            <div className="login-tagline">Activity-Based Nutrition Assistant</div>
          </div>
        </div>

        <div className="login-divider" />

        <h2 className="login-title">Welcome Back</h2>
        <p className="login-sub">Sign in to access your nutrition dashboard</p>

        {/* General error */}
        {errors.general && (
          <div className="login-error-banner">
            <span className="login-error-icon">⚠</span>
            {errors.general}
          </div>
        )}

        {/* Username */}
        <div className="form-group login-field">
          <label className="form-label">
            <span className="login-field-icon">👤</span> Username
          </label>
          <div className={`login-input-wrap ${focused === "username" ? "login-input-focused" : ""} ${errors.username ? "login-input-invalid" : ""}`}>
            <input
              className="form-input login-input"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={e => { setUsername(e.target.value); clearError("username"); }}
              onKeyDown={handleKey}
              onFocus={() => setFocused("username")}
              onBlur={() => setFocused("")}
              autoFocus
              autoComplete="username"
            />
          </div>
          {errors.username && (
            <span className="form-error login-field-error">⚠ {errors.username}</span>
          )}
        </div>

        {/* Password */}
        <div className="form-group login-field">
          <label className="form-label">
            <span className="login-field-icon">🔒</span> Password
            <span className="login-min-hint">min. 7 characters</span>
          </label>
          <div className={`login-input-wrap ${focused === "password" ? "login-input-focused" : ""} ${errors.password ? "login-input-invalid" : ""}`}>
            <input
              className="form-input login-input"
              type={showPass ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={e => { setPassword(e.target.value); clearError("password"); }}
              onKeyDown={handleKey}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused("")}
              style={{ paddingRight: "3.2rem" }}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="login-show-pass"
              onClick={() => setShowPass(p => !p)}
              tabIndex={-1}
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Password strength bar — only when user is typing */}
          {password.length > 0 && (
            <div className="pw-strength">
              <div className="pw-strength-bars">
                {[1, 2, 3, 4, 5].map(n => (
                  <div
                    key={n}
                    className="pw-bar"
                    style={{
                      background: n <= strength.level ? strength.color : "rgba(255,255,255,0.08)",
                      boxShadow: n <= strength.level ? `0 0 6px ${strength.color}60` : "none",
                    }}
                  />
                ))}
              </div>
              <span className="pw-strength-label" style={{ color: strength.color }}>
                {strength.label}
              </span>
            </div>
          )}

          {errors.password && (
            <span className="form-error login-field-error">⚠ {errors.password}</span>
          )}
        </div>

        {/* Submit */}
        <button className="submit-btn login-submit" onClick={handleSubmit}>
          <span>SIGN IN</span>
          <span className="login-submit-arrow">→</span>
        </button>

        {/* Demo hint */}
        <div className="login-hint">
          <span>Demo: </span>
          <code>admin</code> / <code>kinetic123</code>
        </div>

      </div>
    </div>
  );
}
