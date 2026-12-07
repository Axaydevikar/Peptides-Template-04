import { useState } from 'react';
import arrowDark from '../assets/arrow-dark.svg';
import { COA_LOTS } from '../data/catalog';

export function CoaSection() {
  const [selectedLot, setSelectedLot] = useState(COA_LOTS[0]);

  return (
    <section className="editorial-section coa-section" id="coa">
      <div className="editorial-inner">
        <div className="section-header-row">
          <div className="coa-heading-wrap archivo">
            <p className="coa-eyebrow-spacer">&#8203;</p>
            <h2 className="coa-title">The numbers, not the adjectives.</h2>
          </div>

          <a className="btn btn-white archivo" href="#coa">
            <span>COA library</span>
            <img alt="" className="btn-arrow" src={arrowDark} />
          </a>
        </div>

        <div className="coa-panel archivo">
          <div className="coa-left">
            <p className="coa-compound-label">{selectedLot.compound}</p>
            <p className="coa-purity-figure">{selectedLot.purity}</p>
            <p className="coa-lot-meta">
              Lot {selectedLot.lot} · tested {selectedLot.date}
            </p>
          </div>

          <div className="coa-right">
            <div className="coa-table-head">
              <span className="coa-col-lot">Lot</span>
              <span className="coa-col-date">Date</span>
              <span className="coa-col-purity">Purity</span>
              <span className="coa-col-status">Status</span>
            </div>

            {COA_LOTS.map((lot) => (
              <button
                key={lot.lot}
                type="button"
                className="coa-table-row archivo"
                onClick={() => setSelectedLot(lot)}
              >
                <span className="coa-col-lot">{lot.lot}</span>
                <span className="coa-col-date">{lot.date}</span>
                <span className="coa-col-purity">{lot.purity}</span>
                <span
                  className={`coa-col-status${
                    lot.status === 'Previous' ? ' is-previous' : ''
                  }`}
                >
                  {lot.status}
                </span>
              </button>
            ))}

            <p className="coa-footnote">
              Older lots stay published so results can be compared over time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
