/** faq: six questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__sheet m-surface u-sheet">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="lines" data-8b-split="lines">Questions we get asked at the door</h2>
          <div className="m-rule" data-8b-motion="rule">
            <p className="m-text-6">Something else? Call <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a> and whoever answers can usually tell you straight away.</p>
          </div>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary className="m-text-4">Do you charge for the first visit?</summary>
            <p className="m-text-6">No. The visit and the written quote are free, and there is no obligation to book the work.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-4">Are you registered and insured?</summary>
            <p className="m-text-6">Yes. Work that has to be notified to building control is notified by us, every job comes with its certificate, and we carry five million pounds of public liability cover.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-4">Can we stay in the house during a rewire?</summary>
            <p className="m-text-6">Most families do. We work room by room, keep power on in the rooms you use each night and plan the kitchen and bathroom days with you.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-4">Will you make good after cutting into walls?</summary>
            <p className="m-text-6">Yes. Chases and holes are filled and sanded flush, ready for paint. We do not decorate, but we can recommend people who do.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-4">Which areas do you cover?</summary>
            <p className="m-text-6">Sheffield and the villages around it, out to Hathersage, Stocksbridge and Dronfield. Ask if you are a little further out.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-4">Can you work alongside my builder or kitchen fitter?</summary>
            <p className="m-text-6">Often. We do the first fix before the plasterer, come back for the second fix and talk to your other trades directly, so you do not have to carry messages.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
