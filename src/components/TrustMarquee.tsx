import { Fragment } from 'react';
import { TRUST_ITEMS } from '../data/catalog';

export function TrustMarquee() {
  return (
    <section className="trust-section" aria-label="Verification standards">
      <div className="trust-marquee archivo">
        {TRUST_ITEMS.map((item, idx) => (
          <Fragment key={item}>
            {idx > 0 && <span className="trust-slash">/</span>}
            <span className="trust-item">{item}</span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
