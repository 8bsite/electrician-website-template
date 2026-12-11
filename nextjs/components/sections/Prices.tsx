/** prices: fixed price list of eight jobs in ruled rows on a dark ground */
export default function Prices() {
  return (
    <section id="prices" className="u-ground" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="prices__head">
        <h2 className="m-text-3" id="prices-title" data-8b-motion="lines" data-8b-split="lines">Fixed prices for the jobs we do most</h2>
        <div className="m-rule" data-8b-motion="rule">
          <p className="m-text-7">Prices include parts, testing, the certificate and VAT. Anything bigger gets a written quote after a free visit.</p>
        </div>
      </div>
      <dl className="prices__list" data-8b-items=":scope > div">
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Extra double socket</dt>
          <dd className="m-text-7 prices__inc">On an existing circuit, chased in and made good</dd>
          <dd className="m-text-4 prices__amount">from £95</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Light fitting changed</dt>
          <dd className="m-text-7 prices__inc">Per fitting, where the wiring is already there</dd>
          <dd className="m-text-4 prices__amount">from £45</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Outdoor socket</dt>
          <dd className="m-text-7 prices__inc">Weatherproof, on its own protected circuit</dd>
          <dd className="m-text-4 prices__amount">from £140</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Smoke alarms, linked</dt>
          <dd className="m-text-7 prices__inc">Three mains alarms with battery back-up</dd>
          <dd className="m-text-4 prices__amount">from £240</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Fuse board upgrade</dt>
          <dd className="m-text-7 prices__inc">A protected circuit for every room, surge protection included</dd>
          <dd className="m-text-4 prices__amount">from £585</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Car charger fitted</dt>
          <dd className="m-text-7 prices__inc">A 7 kW charger and up to ten metres of cable</dd>
          <dd className="m-text-4 prices__amount">from £895</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Landlord report</dt>
          <dd className="m-text-7 prices__inc">For a home of up to three bedrooms</dd>
          <dd className="m-text-4 prices__amount">£160</dd>
        </div>
        <div className="prices__row" data-8b-motion="rule" data-rule-axis="x">
          <dt className="m-text-4 prices__job">Full rewire, three-bed semi</dt>
          <dd className="m-text-7 prices__inc">Usually seven working days, room by room</dd>
          <dd className="m-text-4 prices__amount">from £5,400</dd>
        </div>
      </dl>
    </section>
  );
}
