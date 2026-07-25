import { useState } from "react";
import { NAV_ITEMS } from "../data/content.js";
 
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
 
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };
 
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
 
      <header>
        <nav className="nav" aria-label="Primary">
          <a href="#" className="brand" onClick={closeMenu}>
            <span className="brand-mark">TK</span>
            <span className="brand-text">
              The Kalyani School
              <span>The Happy Place · CBSE, Pune</span>
            </span>
          </a>
 
          <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="navLinks">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className={openDropdown === item.label ? "open" : ""}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.dropdown && window.innerWidth <= 760) {
                      e.preventDefault();
                      setOpenDropdown(openDropdown === item.label ? null : item.label);
                    } else {
                      closeMenu();
                    }
                  }}
                >
                  {item.label}
                </a>
                {item.dropdown && (
                  <ul className="dropdown">
                    {item.dropdown.map((sub) => (
                      <li key={sub.label}>
                        <a href={sub.href} onClick={closeMenu}>{sub.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
 
          <div className="nav-cta">
            <a href="#" className="btn btn-ghost">Parent Portal</a>
            <a href="#admissions" className="btn btn-primary">Enquire Now</a>
          </div>
 
          <button
            className="menu-toggle"
            id="menuToggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </header>
    </>
  );
}