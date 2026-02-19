/**
 * Navbar.jsx
 * Fixed top navigation with logo + username + logout
 */

export default function Navbar({ activeNav, onNavClick, username, onLogout }) {
  const links = [
    { id: "dashboard",  label: "Dashboard"  },
    { id: "calculator", label: "Calculator" },
    { id: "about",      label: "About"      },
  ];

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => onNavClick("dashboard")}>
        ⚡ KINETIC KITCHEN
      </div>
      <div className="nav-links">
        {links.map(({ id, label }) => (
          <span
            key={id}
            className={`nav-link ${activeNav === id ? "active" : ""}`}
            onClick={() => onNavClick(id)}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="nav-user">
        <span className="nav-username">👤 {username}</span>
        <button className="nav-logout" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}
