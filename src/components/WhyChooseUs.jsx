import { Clock, Gem, Handshake, Headphones, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/interiorsData';

const pillarIcons = [Gem, ShieldCheck, Clock, Handshake, Headphones];

export default function WhyChooseUs() {
  return (
    <section id="process" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="eyebrow">THE A1 INTERIORS PROMISE</div>
            <h2 className="section-title">
              Built on Craft, <em>Delivered on Time.</em>
            </h2>
          </div>
          <div
            className="motto-pill"
            style={{ marginBottom: 0, alignSelf: 'flex-start' }}
          >
            “{BUSINESS_INFO.motto}”
          </div>
        </div>

        <div className="pillars-grid">
          {WHY_CHOOSE_US.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div key={pillar.title} className="pillar-card">
                <div className="pillar-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <h3
                  className="font-serif"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    margin: '0 0 0.4rem',
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.86rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
