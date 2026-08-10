import { useState, useEffect } from 'react';
import { siteContent } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scrollTo';
import EcoModeToggle from './EcoModeToggle';
import SoundToggle from './SoundToggle';

export default function Navbar({ visible }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = siteContent.navLinks.map((link) => link.id);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${visible ? 'navbar--visible' : ''}`}>
      <nav className="navbar-inner container" aria-label="Main navigation">
        <button
          className="navbar-logo"
          onClick={() => scrollToSection('hero')}
          type="button"
          aria-label="Scroll to top"
        >
          <span className="navbar-logo-text">CU</span>
          <span className="navbar-logo-version">10.0</span>
        </button>

        <ul className="navbar-links">
          {siteContent.navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`navbar-link ${activeSection === link.id ? 'navbar-link--active' : ''}`}
                onClick={() => handleNavClick(link.id)}
                type="button"
              >
                {link.label}
                <span className="navbar-link-indicator" />
              </button>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <SoundToggle compact />
          <EcoModeToggle compact />
          <button
            className="navbar-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            type="button"
          >
            <span className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <ul className="mobile-menu-links">
          {siteContent.navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`mobile-menu-link ${activeSection === link.id ? 'mobile-menu-link--active' : ''}`}
                onClick={() => handleNavClick(link.id)}
                type="button"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-controls">
          <SoundToggle />
          <EcoModeToggle />
        </div>
      </div>
    </header>
  );
}
