import { FAQ_ITEMS } from '../data/catalog';

export function FaqSection() {
  return (
    <section className="editorial-section faq-section" id="faq">
      <div className="editorial-inner">
        <div className="faq-top">
          <div>
            <h2 className="faq-title archivo">Asked &amp; answered.</h2>
          </div>
        </div>

        {FAQ_ITEMS.map((item) => (
          <div key={item.index} className="faq-row archivo">
            <span className="faq-index">{item.index}</span>
            <h3 className="faq-question">{item.question}</h3>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
