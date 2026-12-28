import { ArrowRight, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorsData';

export default function Hero({ onEstimateClick, onBookClick }) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">WE WORK IN PUNE &amp; PCMC</div>

            <h1 className="hero-title">
              Interior Designer in <span className="accent">Pune &amp; PCMC</span> for
              1BHK, 2BHK, 3BHK, Penthouses &amp; Commercial Spaces
            </h1>

            <div className="motto-pill">
              <Sparkles size={15} color="var(--accent-bronze)" />
              <span>“{BUSINESS_INFO.motto}”</span>
            </div>

            <p className="hero-subcopy">
              Turnkey luxury homes, bungalows, shops, and workspaces — designed &amp;
              delivered by <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.founder}).{' '}
              {BUSINESS_INFO.tagline}.
            </p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn-hero-primary"
                onClick={onEstimateClick}
              >
                Get your Pune &amp; PCMC estimate
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="link-underline"
                style={{ background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer' }}
                onClick={onBookClick}
              >
                Book a consultation <ArrowRight size={15} />
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">₹5L+</div>
                <div className="stat-label">1 BHK Turnkey Starts</div>
              </div>
              <div>
                <div className="stat-value">100%</div>
                <div className="stat-label">Customized Carpentry</div>
              </div>
              <div>
                <div className="stat-value">25–30 Days+</div>
                <div className="stat-label">On-Time Handover (As Per Scope)</div>
              </div>
            </div>
          </div>

          <div>
            <div className="arch-frame">
              <img
                src="/images/hero-living.jpg"
                alt="Luxury living room and foyer designed by A1 Interiors"
              />
              <div className="arch-caption">
                <div>
                  <div style={{ fontWeight: 600 }}>{BUSINESS_INFO.name}</div>
                  <div style={{ opacity: 0.8, fontSize: '0.72rem' }}>
                    {BUSINESS_INFO.motto}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-gold-light)',
                    fontWeight: 600,
                  }}
                >
                  Turnkey Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
