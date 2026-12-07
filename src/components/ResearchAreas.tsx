import { useState } from 'react';
import iconArrowLight from '../assets/icon-arrow-light.svg';
import iconArrowDark from '../assets/icon-arrow-dark.svg';
import vialUnlabeled from '../assets/vial-unlabeled.png';
import { RESEARCH_AREAS } from '../data/catalog';

export function ResearchAreas() {
  const [activeIndex, setActiveIndex] = useState('01');

  return (
    <section className="editorial-section categories-section" id="categories">
      <div className="editorial-inner">
        <div className="section-header-row">
          <div>
            <h2 className="section-h1 archivo">Research areas</h2>
          </div>
          <p className="section-subtitle archivo">52 compounds in 7 areas</p>
        </div>

        {RESEARCH_AREAS.map((area) => {
          const isActive = area.index === activeIndex;
          return (
            <button
              key={area.index}
              type="button"
              className={`category-row archivo${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(area.index)}
            >
              <span className="category-index">{area.index}</span>
              <span className="category-title">{area.title}</span>
              <span className="category-compounds">{area.compounds}</span>
              <span className="category-count">{area.countLabel}</span>

              {isActive && (
                <span className="category-thumb-frame" aria-hidden="true">
                  <span className="category-thumb-box">
                    <span className="category-thumb-img-wrap">
                      <img
                        alt=""
                        className="category-thumb-img"
                        src={area.image ?? vialUnlabeled}
                      />
                    </span>
                  </span>
                </span>
              )}

              <img
                alt=""
                className="category-arrow"
                src={isActive ? iconArrowLight : iconArrowDark}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
