import arrowWhite2 from '../assets/arrow-white-2.svg';
import { QUALITY_STEPS } from '../data/catalog';

export function QualitySteps() {
  return (
    <section className="editorial-section quality-section" id="quality">
      <div className="quality-layout">
        <div className="quality-left">
          <h2 className="quality-title archivo">
            <span className="quality-title-dark">No test,</span>
            <span>no listing.</span>
          </h2>
          <p className="quality-lead archivo">
            Five steps, recorded against the lot number on your vial.
          </p>
          <a className="btn btn-navy archivo" href="#coa">
            <span>Read the full standard</span>
            <img alt="" className="btn-arrow" src={arrowWhite2} />
          </a>
        </div>

        <div className="quality-steps archivo">
          {QUALITY_STEPS.map((step) => (
            <div key={step.index} className="quality-step-row">
              <span className="quality-step-num">{step.index}</span>
              <div className="quality-step-body">
                <h3 className="quality-step-title">{step.title}</h3>
                <p className="quality-step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
