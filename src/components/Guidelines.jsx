import { siteContent } from '../data/content';

export default function Guidelines() {
  return (
    <section id="guidelines" className="guidelines section">
      <div className="guidelines-grid-bg" aria-hidden="true" />
      <div className="container">
        <header className="section-header">
          <span className="section-label">05</span>
          <h2 className="section-title">{siteContent.guidelines.title}</h2>
          <p className="section-subtitle">{siteContent.guidelines.subtitle}</p>
        </header>

        <div className="guidelines-grid">
          {siteContent.guidelines.items.map((item, index) => (
            <article className="guideline-card card" key={item.title}>
              <span className="guideline-node" aria-hidden="true" />
              <span className="guideline-number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="guideline-title">{item.title}</h3>
              <p className="guideline-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
