import { PROCESS_STEPS } from '../data/interiorsData';

export default function ProcessSection() {
  return (
    <section id="process-steps" className="section-block">
      <div className="container">
        <div className="eyebrow">HOW WE WORK</div>
        <h2 className="section-title">
          Our interior design process, <em>step by step.</em>
        </h2>

        <div className="process-timeline-wrap">
          {PROCESS_STEPS.map((item) => {
            const isPreToken = item.phase === 'pre-token';
            const isToken = item.phase === 'token';

            return (
              <div key={item.step} className="process-row">
                <div
                  className={`process-phase-label ${isToken ? 'token-active' : ''}`}
                >
                  {item.step === 1 && 'NO TOKEN YET'}
                  {isToken && 'TOKEN'}
                </div>

                <div className="process-rail">
                  {isPreToken && <div className="process-rail-line-dashed" />}
                  {!isPreToken && <div className="process-rail-line-solid" />}
                  {isToken ? (
                    <div className="process-token-dot" aria-hidden="true" />
                  ) : (
                    <div className="process-step-num">{item.step}</div>
                  )}
                </div>

                <div className="process-content">
                  {isToken && (
                    <span
                      className="font-serif"
                      style={{
                        fontSize: '1.5rem',
                        color: 'var(--accent-bronze)',
                        marginRight: '0.6rem',
                        fontWeight: 600,
                      }}
                    >
                      {item.step}
                    </span>
                  )}
                  <span className="process-content-title">{item.title}</span>{' '}
                  <span className="process-content-desc">{item.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
