/**
 * App.jsx — Root component
 *
 * Flow:
 *  1. LoginPage    → user authenticates
 *  2. Main App     → Navbar + Dashboard / Calculator / About
 */

import { useRef, useState } from "react";
import "./styles/global.css";

import { useNutrition } from "./hooks/useNutrition";
import LoginPage        from "./components/LoginPage";
import Navbar           from "./components/Navbar";
import DashboardHome    from "./components/DashboardHome";
import CalculatorPage   from "./components/CalculatorPage";
import AboutSection     from "./components/AboutSection";
import Footer           from "./components/Footer";

export default function App() {
  const [user,      setUser]      = useState(null);   // null = not logged in
  const [activeNav, setActiveNav] = useState("dashboard");

  const { form, errors, results, loading, toast, handleChange, handleSubmit } = useNutrition();

  const onLogin  = (username) => setUser(username);
  const onLogout = () => { setUser(null); setActiveNav("dashboard"); };

  const onSubmit = async () => {
    await handleSubmit();
    setActiveNav("dashboard");
  };

  const navClick = (id) => setActiveNav(id);

  // ── NOT LOGGED IN ─────────────────────────────────────────────
  if (!user) return <LoginPage onLogin={onLogin} />;

  // ── LOGGED IN ─────────────────────────────────────────────────
  return (
    <div className="kk-app">
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />

      <Navbar
        activeNav={activeNav}
        onNavClick={navClick}
        username={user}
        onLogout={onLogout}
      />

      <div className="main-content">

        {activeNav === "dashboard" && (
          <DashboardHome
            username={user}
            results={results}
            onGoCalc={() => setActiveNav("calculator")}
          />
        )}

        {activeNav === "calculator" && (
          <CalculatorPage
            form={form}
            errors={errors}
            loading={loading}
            results={results}
            onChange={handleChange}
            onSubmit={onSubmit}
          />
        )}

        {activeNav === "about" && <AboutSection />}

      </div>

      <Footer />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
