import { ArrowRight, Award, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorsData';

export default function AboutDesigner({ onConsultClick }) {
  return (
    <section id="about" className="section-block" style={{ paddingBottom: '2.5rem' }}>
      <div className="container">
        <div className="founder-grid">
          <div className="founder-portrait-frame">
            <img
              src="/images/ubaidullah-khan.jpg"
              alt="Ubaidullah Khan — Founder & Principal Interior Designer at A1 Interiors"
            />
          </div>

          <div>
            <div className="eyebrow">PLANNING &amp; EXECUTION LEAD</div>
            <h2 className="section-title" style={{ marginTop: '0.4rem' }}>
              Meet <em>{BUSINESS_INFO.founder}</em>
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                fontWeight: 600,
                color: 'var(--accent-bronze)',
                margin: '0.35rem 0 1rem',
              }}
            >
              {BUSINESS_INFO.role} · {BUSINESS_INFO.name}
            </p>

            <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.98rem' }}>
              Every residence, bungalow, and commercial space at{' '}
              <strong>{BUSINESS_INFO.name}</strong> is personally planned,
              detailed, and executed under the direct supervision of{' '}
              <strong>Mr. {BUSINESS_INFO.founder}</strong> and our dedicated
              in-house team.
            </p>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.98rem' }}>
              From your very first floor-plan walkthrough and day-one quotation to
              POP, concealed wiring, modular carpentry, and final handover, you
              work directly with the person responsible for delivering your
              masterpiece.
            </p>

            <div className="founder-badges">
              <span className="founder-badge">
                <CheckCircle2
                  size={14}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px', color: 'var(--accent-bronze)' }}
                />
                Direct Site Supervision
              </span>
              <span className="founder-badge">
                <Award
                  size={14}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px', color: 'var(--accent-bronze)' }}
                />
                In-House Carpentry &amp; Execution
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
                marginTop: '1.75rem',
              }}
            >
              <button
                type="button"
                className="btn-hero-primary"
                onClick={onConsultClick}
              >
                Schedule a Site Visit
                <ArrowRight size={17} />
              </button>

              <a
                href={`tel:+91${BUSINESS_INFO.phones[0]}`}
                className="btn-pill-outline"
              >
                <Phone size={14} />
                Call {BUSINESS_INFO.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
