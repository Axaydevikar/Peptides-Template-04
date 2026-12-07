import arrowWhite2 from '../assets/arrow-white-2.svg';
import { BUNDLE_TIERS } from '../data/catalog';

export function BundleSection() {
  return (
    <section className="editorial-section bundles-section" id="bundles">
      <div className="editorial-inner">
        <div className="section-header-row">
          <div>
            <h2 className="section-h1 archivo">More vials, lower price.</h2>
          </div>

          <a className="btn btn-navy archivo" href="#products">
            <span>Build a bundle</span>
            <img alt="" className="btn-arrow" src={arrowWhite2} />
          </a>
        </div>

        {BUNDLE_TIERS.map((tier) => (
          <div key={tier.title} className="bundle-row archivo">
            <p className="bundle-discount">{tier.discount}</p>
            <div className="bundle-info">
              <p className="bundle-title">{tier.title}</p>
              <p className="bundle-desc">{tier.description}</p>
            </div>
            <p className="bundle-tag">{tier.tag}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
