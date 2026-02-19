/**
 * Footer.jsx
 * ─────────────────────────────────────────────────────────────────
 * Simple app footer with branding and attribution.
 */

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        ⚡ <span>KINETIC KITCHEN</span> — Activity-Based Nutrition Assistant
      </p>
      <p style={{ marginTop: ".5rem", fontSize: ".75rem" }}>
        Powered by Mifflin-St Jeor BMR • TDEE Science • Macro Optimization
      </p>
    </footer>
  );
}
