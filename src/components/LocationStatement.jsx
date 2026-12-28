import { ArrowRight, Building2, Compass, Home, PackageCheck } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/interiorsData';

const iconMap = {
  residential: Home,
  commercial: Building2,
  turnkey: PackageCheck,
  consultancy: Compass,
};

export default function LocationStatement({ onSelectCategory }) {
  return (
    <section id="services" className="section-block" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        <div className="giant-display">PCMC &amp; PUNE</div>

        <div className="eyebrow">IN PUNE &amp; PIMPRI-CHINCHWAD</div>
        <p className="statement-copy">
          Across Pimpri-Chinchwad&apos;s planned sectors and Pune&apos;s growing
          neighborhoods—from Jadhav Wadi and Ravet to Nigdi, Wakad, and Aundh—we
          design practical, durable homes, bungalows, and commercial workspaces built
          for real life.
        </p>

        <div className="category-cards-grid">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = iconMap[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                className="category-card"
                onClick={() => onSelectCategory(cat)}
              >
                <div>
                  <div className="category-card-left">
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{cat.title}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--text-soft)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {cat.subtitle}
                  </div>
                </div>
                <ArrowRight size={17} color="var(--text-muted)" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
