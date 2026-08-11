import { siteContent } from "../data/content";
import { scrollToSection } from "../utils/scrollTo";

export default function Footer() {
  return (
    <footer className="cu9-footer">

      {/* Ambient background */}
      <div className="cu9-footer-glow cu9-footer-glow-one" />
      <div className="cu9-footer-glow cu9-footer-glow-two" />

      {/* =================================================
          MAIN FOOTER
      ================================================== */}
      <div className="cu9-footer-main container">

        {/* LEFT — LOGOS + INSTITUTE */}
        <div className="cu9-footer-institute">

          <div className="cu9-footer-logos">

            {/* NIT Raipur */}
            <div className="cu9-footer-logo-box">
              <img
                src="/assets/images/nitrr_new_logo_new.png"
                alt="NIT Raipur"
              />
            </div>

            {/* CodeUtsava */}
            <button
              className="cu9-footer-code-logo"
              onClick={() => scrollToSection("hero")}
              type="button"
            >
              <span>CODEUTSAVA</span>
              <small>10.0</small>
            </button>

          </div>

          <div className="cu9-footer-about">

            <h2>ABOUT NIT RAIPUR</h2>

            <p>
              The institute is committed to the challenging task of
              developing technical education by preparing seasoned
              graduates in highly sophisticated fields of engineering
              and technology.
            </p>

            <p>
              CodeUtsava is the flagship technical festival of the
              Turing Club of Programmers, NIT Raipur.
            </p>

          </div>

        </div>


        {/* RIGHT — SOCIAL + LINKS */}
        <div className="cu9-footer-right">

          {/* Social links */}
          <div className="cu9-footer-social">

            {siteContent.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                {link.label}
              </a>
            ))}

          </div>

          <p className="cu9-footer-social-text">
            Follow us for updates
          </p>


          {/* Quick links */}
          <nav className="cu9-footer-links">

            {siteContent.navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            ))}

          </nav>

        </div>

      </div>


      {/* =================================================
          FOOTER BAR
      ================================================== */}
      <div className="cu9-footer-bar container">

        <p>
          Architected with{" "}
          <span className="cu9-heart">♥</span>{" "}
          by TCP Team
        </p>

        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="cu9-back-top"
        >
          Back to Top ↑
        </button>

        <p className="cu9-footer-location">
          ● {siteContent.footer.location}
        </p>

      </div>

    </footer>
  );
}