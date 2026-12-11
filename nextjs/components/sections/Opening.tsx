/** opening: one aqua sheet with the h1, a short note, two links and a numbered three-step process (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-second">
        <div className="op-second__sheet m-surface-2">
          <div className="op-second__head">
            <h1 className="m-text-2 op-second__title" id="opening-title">From first look to final certificate</h1>
            <div className="op-second__note m-rule">
              <p className="m-text">Every job runs the same three steps, whether it is one socket or a whole house, with the same small team from the first call to the last test.</p>
              <div className="op-second__cta">
                <a className="m-btn-2" href="#contact">
                  <span className="m-btn-2__label">Book a visit</span>
                </a>
                <a className="m-link" href="#prices">See fixed prices</a>
              </div>
            </div>
          </div>
          <ol className="op-steps" data-8b-items=":scope > li">
            <li className="op-step m-rule">
              <span className="op-step__no m-text-5" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4">We come and look</h3>
              <p className="m-text">A free visit of about forty minutes. We test what is there, listen to what you want and note anything that changes the price.</p>
            </li>
            <li className="op-step m-rule">
              <span className="op-step__no m-text-5" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4">You get one fixed price</h3>
              <p className="m-text">An itemised quote within two working days. No day rates, and nothing added halfway through unless you ask for it.</p>
            </li>
            <li className="op-step m-rule">
              <span className="op-step__no m-text-5" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4">We fit, test and sign off</h3>
              <p className="m-text">Tidy work, tested circuit by circuit, with your certificate emailed before we drive away.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
