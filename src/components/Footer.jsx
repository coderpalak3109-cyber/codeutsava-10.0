import { siteContent } from "../data/content";
import { scrollToSection } from "../utils/scrollTo";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* Ambient green energy */}
      <div className="footer-energy" aria-hidden="true">
        <div className="footer-energy-orb footer-energy-orb-1" />
        <div className="footer-energy-orb footer-energy-orb-2" />
        <div className="footer-energy-line footer-energy-line-1" />
        <div className="footer-energy-line footer-energy-line-2" />
      </div>

      <div className="footer-grid container">

        {/* =================================================
            BRAND / INSTITUTE
        ================================================== */}
        <div className="footer-brand">

          <button
            className="footer-logo"
            onClick={() => scrollToSection("hero")}
            type="button"
            aria-label="Back to CodeUtsava home"
          >
            <span className="footer-logo-main">
              {siteContent.brand.name}
            </span>

            <span className="footer-logo-version">
              {siteContent.brand.version}
            </span>
          </button>

          <p className="footer-tagline">
            {siteContent.brand.tagline}
          </p>

          <div className="footer-institute">

            {/* NIT Raipur Logo */}
            <div className="footer-institute-mark">
              <img
                src="/assets/images/nitrr_new_logo_new.png"
                alt="NIT Raipur"
                className="footer-nit-logo"
              />
            </div>

            <div>
              <h3>{siteContent.footer.org}</h3>

              <p>{siteContent.footer.institute}</p>

              <p>{siteContent.footer.location}</p>
            </div>

          </div>

          <p className="footer-description">
            A celebration of technology, innovation and responsible
            computing — where ideas connect, evolve and create impact.
          </p>

        </div>

        {/* =================================================
            QUICK LINKS
        ================================================== */}
        <nav
          className="footer-nav"
          aria-label="Footer navigation"
        >
          <h3 className="footer-nav-title">
            Explore
          </h3>

          <ul>
            {siteContent.navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className="footer-link"
                  onClick={() => scrollToSection(link.id)}
                  type="button"
                >
                  <span>{link.label}</span>
                  <span className="footer-link-arrow">↗</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* =================================================
            CONNECT
        ================================================== */}
        <div className="footer-social">

          <h3 className="footer-nav-title">
            Connect
          </h3>

          <p className="footer-connect-text">
            Follow CodeUtsava for updates, announcements
            and everything happening around the festival.
          </p>

          <div className="footer-social-links">
            {siteContent.footer.links.map((link) => (
              <a
                key={link.label}
                className="footer-social-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <span>{link.label}</span>
                <span>↗</span>
              </a>
            ))}
          </div>

        </div>

      </div>

      {/* =================================================
          FOOTER ACTION BAR
      ================================================== */}
      <div className="footer-action-bar container">

        <button
          className="footer-back-top"
          onClick={handleBackToTop}
          type="button"
        >
          <span className="footer-back-top-icon">↑</span>
          <span>Back to top</span>
        </button>

        <div className="footer-location">
          <span className="footer-location-dot" />
          <span>{siteContent.footer.location}</span>
        </div>

      </div>

      {/* =================================================
          BOTTOM
      ================================================== */}
      <div className="footer-bottom container">

        <p>
          © {new Date().getFullYear()}{" "}
          {siteContent.brand.name}. All rights reserved.
        </p>

        <p className="footer-motto">
          {siteContent.brand.motto}
        </p>

        <p className="footer-credit">
          Crafted with <span>♥</span> by TCP Team
        </p>

      </div>

    </footer>
  );
}