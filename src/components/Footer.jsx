import { siteContent } from '../data/content';
import { scrollToSection } from '../utils/scrollTo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <button
            className="footer-logo"
            onClick={() => scrollToSection('hero')}
            type="button"
          >
            {siteContent.brand.name} {siteContent.brand.version}
          </button>
          <p className="footer-tagline">{siteContent.brand.tagline}</p>
          <p className="footer-org">
            {siteContent.footer.org}<br />
            {siteContent.footer.institute}<br />
            {siteContent.footer.location}
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h3 className="footer-nav-title">Quick Links</h3>
          <ul>
            {siteContent.navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className="footer-link"
                  onClick={() => scrollToSection(link.id)}
                  type="button"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-social">
          <h3 className="footer-nav-title">Connect</h3>
          <ul>
            {siteContent.footer.links.map((link) => (
              <li key={link.label}>
                <a
                  className="footer-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} {siteContent.brand.name}. All rights reserved.</p>
        <p className="footer-motto">{siteContent.brand.motto}</p>
      </div>
    </footer>
  );
}
