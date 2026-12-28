import { BUSINESS_INFO } from '../data/interiorsData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              className="font-serif"
              style={{ fontSize: '1.85rem', color: '#fff', fontWeight: 500 }}
            >
              {BUSINESS_INFO.name}
            </div>
            <div
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold-light)',
                marginTop: '0.15rem',
              }}
            >
              {BUSINESS_INFO.founder} · {BUSINESS_INFO.role}
            </div>
            <p
              className="font-serif"
              style={{
                fontStyle: 'italic',
                fontSize: '1.15rem',
                color: '#f7f3ed',
                margin: '0.85rem 0 0.4rem',
              }}
            >
              “{BUSINESS_INFO.motto}”
            </p>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#a89f93' }}>
              {BUSINESS_INFO.tagline}
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold-light)',
                marginBottom: '0.85rem',
                fontWeight: 600,
              }}
            >
              Areas We Serve
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.45rem 0.9rem',
                fontSize: '0.85rem',
              }}
            >
              {BUSINESS_INFO.serviceAreas.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold-light)',
                marginBottom: '0.85rem',
                fontWeight: 600,
              }}
            >
              Studio &amp; Direct Contact
            </div>
            <div style={{ fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div>{BUSINESS_INFO.address}</div>
              <div>
                Phone:{' '}
                <a href={`tel:+91${BUSINESS_INFO.phones[0]}`} style={{ color: '#fff' }}>
                  {BUSINESS_INFO.phones[0]}
                </a>{' '}
                /{' '}
                <a href={`tel:+91${BUSINESS_INFO.phones[1]}`} style={{ color: '#fff' }}>
                  {BUSINESS_INFO.phones[1]}
                </a>
              </div>
              <div>
                Email:{' '}
                <a href={`mailto:${BUSINESS_INFO.email}`} style={{ color: '#fff' }}>
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.8rem',
            color: '#9c9386',
          }}
        >
          <span>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</span>
          <span>Residential · Commercial · Turnkey Interiors in Pune &amp; PCMC</span>
        </div>
      </div>
    </footer>
  );
}
