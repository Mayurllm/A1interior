import { TESTIMONIALS } from '../data/interiorsData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="eyebrow">CLIENT STORIES</div>
        <h2 className="section-title">
          What our customers <em>say</em>
        </h2>
      </div>

      <div className="hanging-rod" aria-hidden="true" />

      <div className="container">
        <div className="testimonials-arch-grid">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="arch-hanger-wrap">
              <div className="arch-hanger-stem" aria-hidden="true" />
              <article className="arch-testimonial-card">
                <div className="arch-ring" aria-hidden="true" />
                <p className="arch-quote">{item.quote}</p>
                <div className="arch-meta">
                  <div className="arch-stars" aria-label={`${item.rating} out of 5 stars`}>
                    ★★★★★
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem', color: '#fff' }}>
                    {item.author}, {item.project}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
