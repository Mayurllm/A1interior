import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/interiorsData';

export default function PortfolioShowcase({ onExplorePackages }) {
  const [activeId, setActiveId] = useState(PORTFOLIO_ITEMS[1].id);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="eyebrow">WORK IN PUNE &amp; PCMC</div>
            <h2 className="section-title">
              Homes &amp; spaces we&apos;ve shaped in <em>PCMC.</em>
            </h2>
          </div>

          <button
            type="button"
            className="link-underline"
            style={{
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              cursor: 'pointer',
              alignSelf: 'flex-start',
            }}
            onClick={onExplorePackages}
          >
            Explore turnkey packages <ArrowRight size={15} />
          </button>
        </div>

        <div className="portfolio-strip">
          {PORTFOLIO_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className={`portfolio-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() => setActiveId(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
              >
                <img src={item.image} alt={item.title} />
                <div className="portfolio-overlay">
                  <span className="portfolio-tag">{item.category}</span>
                  <h3 className="portfolio-item-title">{item.title}</h3>
                  <p className="portfolio-item-desc">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
