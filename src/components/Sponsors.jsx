import { siteContent } from '../data/content';

export default function Sponsors() {
  return (
    <section id="sponsors" className="sponsors section">
      <div className="sponsors-eco-grid" aria-hidden="true" />

      <div className="container">
        <header className="section-header">
          <span className="section-label">03</span>

          <h2 className="section-title">
            {siteContent.sponsors.title}
          </h2>

          <p className="section-subtitle">
            {siteContent.sponsors.subtitle}
          </p>
        </header>

        <div className="sponsors-grid">
          {siteContent.sponsors.tiers.map((tier) => (
            <div className="sponsors-tier" key={tier.tier}>
              
              <h3 className="sponsors-tier-label">
                {tier.tier}
              </h3>

              <div className="sponsors-tier-cards">
                {tier.sponsors.map((sponsor) => (
                  <div
                    className="sponsor-card card"
                    key={sponsor.name}
                  >
                    <div
                      className="sponsor-node-ring"
                      aria-hidden="true"
                    />

                    <div className="sponsor-card-logo">
                      {sponsor.logo ? (
                        <img
                          src={sponsor.logo}
                          alt={`${sponsor.name} logo`}
                        />
                      ) : (
                        <span>
                          {sponsor.name.charAt(0)}
                        </span>
                      )}
                    </div>

                    <h4 className="sponsor-card-name">
                      {sponsor.name}
                    </h4>

                    <p className="sponsor-card-desc">
                      {sponsor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}