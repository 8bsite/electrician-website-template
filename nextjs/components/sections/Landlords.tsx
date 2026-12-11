/** landlords: landlord certificate: heading, lead, button and a five-line test sheet that fills in as you read (animation: scene:landlords) */
export default function Landlords() {
  return (
    <section id="landlords" data-8b-section="landlords" aria-labelledby="landlords-title">
      <div className="ll__sheet m-surface u-sheet">
        <div className="ll__intro">
          <h2 className="m-text-3" id="landlords-title" data-8b-motion="lines" data-8b-split="lines">Landlord certificates without the chasing</h2>
          <div className="m-rule" data-8b-motion="rule">
            <p className="m-text-6">A rented home needs an electrical condition report every five years. We book around your tenants, test everything on the list and send the report to you and your agent the same day.</p>
          </div>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a landlord check</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
        <ol className="ll__list" data-8b-items=":scope > li" aria-label="What a landlord check covers">
          <li className="ll__row">
            <span className="m-text-4 ll__item">Fuse board and trip times</span>
            <span className="ll__state">
              <span className="m-badge ll__due">Due</span>
              <span className="m-badge-2 ll__done">Passed</span>
            </span>
            <span className="ll__fill" aria-hidden="true" />
          </li>
          <li className="ll__row">
            <span className="m-text-4 ll__item">Earthing and bonding to gas and water</span>
            <span className="ll__state">
              <span className="m-badge ll__due">Due</span>
              <span className="m-badge-2 ll__done">Passed</span>
            </span>
            <span className="ll__fill" aria-hidden="true" />
          </li>
          <li className="ll__row">
            <span className="m-text-4 ll__item">Every socket, switch and light fitting</span>
            <span className="ll__state">
              <span className="m-badge ll__due">Due</span>
              <span className="m-badge-2 ll__done">Passed</span>
            </span>
            <span className="ll__fill" aria-hidden="true" />
          </li>
          <li className="ll__row">
            <span className="m-text-4 ll__item">Smoke and heat alarms, linked</span>
            <span className="ll__state">
              <span className="m-badge ll__due">Due</span>
              <span className="m-badge-2 ll__done">Passed</span>
            </span>
            <span className="ll__fill" aria-hidden="true" />
          </li>
          <li className="ll__row">
            <span className="m-text-4 ll__item">Report sent to you the same day</span>
            <span className="ll__state">
              <span className="m-badge ll__due">Due</span>
              <span className="m-badge-2 ll__done">Passed</span>
            </span>
            <span className="ll__fill" aria-hidden="true" />
          </li>
        </ol>
      </div>
    </section>
  );
}
