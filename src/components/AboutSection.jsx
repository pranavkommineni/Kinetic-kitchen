/**
 * AboutSection.jsx
 * ─────────────────────────────────────────────────────────────────
 * Science information cards explaining the methodology behind
 * the nutrition calculations.
 */

const SCIENCE_CARDS = [
  {
    icon:  "🧬",
    title: "Mifflin-St Jeor BMR",
    text:  "The gold-standard equation for estimating basal metabolic rate, accounting for age, gender, height, and weight with clinical-grade accuracy.",
  },
  {
    icon:  "⚡",
    title: "TDEE Calculation",
    text:  "Total Daily Energy Expenditure adapts your BMR to your lifestyle and workout routine using validated activity multipliers from 1.2× to 1.9×.",
  },
  {
    icon:  "🎯",
    title: "Goal-Specific Macros",
    text:  "Protein, carb, and fat ratios are dynamically adjusted for cutting, bulking, or maintenance to maximize your individual results.",
  },
  {
    icon:  "💧",
    title: "Hydration Science",
    text:  "Water recommendations are calculated from body weight and workout intensity using sports science protocols (0.033L/kg baseline).",
  },
];

export default function AboutSection() {
  return (
    <section className="section">
      <div className="section-header">
        <span className="section-tag">About</span>
        <h2 className="section-title">Built on Science</h2>
      </div>

      <div className="about-grid">
        {SCIENCE_CARDS.map((card, i) => (
          <div className="glass-card about-card" key={i}>
            <div className="about-icon">{card.icon}</div>
            <div className="about-card-title">{card.title}</div>
            <div className="about-card-text">{card.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
