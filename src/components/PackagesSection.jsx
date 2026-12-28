import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PACKAGES } from '../data/interiorsData';

export default function PackagesSection({
  selectedPackageId,
  onSelectPackage,
  onRequestEstimate,
}) {
  const activePkg =
    PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[0];

  return (
    <section id="packages" className="section-block packages-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="eyebrow">TURNKEY INTERIOR PACKAGES</div>
            <h2 className="section-title">
              Transparent Packages for <em>Every Space.</em>
            </h2>
          </div>
          <p
            style={{
              maxWidth: '420px',
              margin: 0,
              fontSize: '0.94rem',
              color: 'var(--text-muted)',
            }}
          >
            From 1 BHK starter homes to 3 BHK family residences, 4 BHK penthouses,
            bungalows, and commercial shops &amp; offices—everything built to last.
          </p>
        </div>

        <div className="package-tabs" role="tablist" aria-label="Interior Packages">
          {PACKAGES.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              role="tab"
              aria-selected={pkg.id === activePkg.id}
              className={`package-tab ${pkg.id === activePkg.id ? 'active' : ''}`}
              onClick={() => onSelectPackage(pkg.id)}
            >
              {pkg.tabLabel}
            </button>
          ))}
        </div>

        <div className="package-showcase" role="tabpanel">
          <div>
            <div className="eyebrow">{activePkg.badge}</div>
            <h3
              className="font-serif"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                fontWeight: 500,
                margin: '0.35rem 0 0.5rem',
                lineHeight: 1.1,
              }}
            >
              {activePkg.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.96rem' }}>
              {activePkg.subtitle}
            </p>

            <div className="package-price-badge">
              <span className="package-price-main">{activePkg.price}</span>
              <span className="package-price-sub">{activePkg.priceNote}</span>
            </div>

            <div className="package-items-grid">
              {activePkg.items.map((item) => (
                <div key={item} className="package-item-row">
                  <CheckCircle2
                    size={17}
                    color="var(--accent-bronze)"
                    style={{ flexShrink: 0 }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn-hero-primary"
              onClick={() => onRequestEstimate(activePkg.id)}
            >
              Get Estimate for {activePkg.tabLabel}
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="package-visual-card">
            <img src={activePkg.image} alt={activePkg.title} />
          </div>
        </div>

        <div className="all-packages-grid">
          {PACKAGES.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              className={`mini-pkg-card ${pkg.id === activePkg.id ? 'active' : ''}`}
              onClick={() => onSelectPackage(pkg.id)}
            >
              <div>
                <div className="eyebrow" style={{ fontSize: '0.64rem' }}>
                  {pkg.badge}
                </div>
                <div
                  className="font-serif"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    margin: '0.3rem 0',
                  }}
                >
                  {pkg.tabLabel}
                </div>
              </div>
              <div
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: 'var(--accent-bronze)',
                  marginTop: '0.65rem',
                }}
              >
                {pkg.price}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
