import arrowDark from '../assets/arrow-dark.svg';
import vialUnlabeled from '../assets/vial-unlabeled.png';
import { HERO_STATS } from '../data/catalog';

const DIVIDER_LEFT_OFFSETS = [420, 720, 1020];

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-canvas">
        <div className="grid-line-v1" aria-hidden="true" />
        <div className="grid-line-v2" aria-hidden="true" />
        <div className="grid-line-v3" aria-hidden="true" />
        <div className="grid-line-h1" aria-hidden="true" />
        <div className="grid-line-h2" aria-hidden="true" />

        <div className="hero-eyebrow-bar">
          <p className="hero-eyebrow-left archivo">(01) — Research peptides, Canada</p>
          <p className="hero-eyebrow-right archivo">Est. lab-first supplier</p>
        </div>

        <div className="hero-copy-col">
          <h1 className="hero-title archivo">
            <span className="hero-title-line-dark">No test,</span>
            <span className="hero-title-line-cyan">no listing.</span>
          </h1>

          <p className="hero-description archivo">
            Every compound we sell is tested by an independent lab before it goes live. The report is
            published with the lot number, so you can check the exact vial you receive.
          </p>

          <div className="hero-cta-row">
            <a className="btn btn-cyan archivo" href="#products">
              <span>Shop the catalogue</span>
              <img alt="" className="btn-arrow" src={arrowDark} />
            </a>
            <a className="btn btn-outline-cyan archivo" href="#quality">
              <span>How we test</span>
            </a>
          </div>
        </div>

        <div className="hero-visual-col">
          <div className="hero-feature-block archivo">
            <p className="hero-feature-lot">LOT NXP-RETA-02</p>
            <p className="hero-feature-hplc">HPLC 99.63%</p>
            <p className="hero-feature-date">Report published Sep 26, 2026</p>
          </div>

          <div className="hero-vial-left-wrap" aria-hidden="true">
            <div className="hero-vial-left-rot">
              <div className="hero-vial-left-box">
                <img alt="" className="hero-vial-img" src={vialUnlabeled} />
              </div>
            </div>
          </div>

          <div className="hero-vial-right-wrap" aria-hidden="true">
            <div className="hero-vial-right-rot">
              <div className="hero-vial-right-box">
                <img alt="" className="hero-vial-img" src={vialUnlabeled} />
              </div>
            </div>
          </div>
        </div>

        {DIVIDER_LEFT_OFFSETS.map((left) => (
          <div
            key={left}
            className="hero-stat-divider"
            style={{ left: `${left}px` }}
            aria-hidden="true"
          />
        ))}

        <div className="hero-stats-row">
          {HERO_STATS.map((stat, idx) => (
            <div key={stat.value} className={`hero-stat-item hero-stat-item-${idx}`}>
              <p className="hero-stat-value archivo">{stat.value}</p>
              <p className="hero-stat-label archivo">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
