/** charge: car charger offer: a village seen from above behind a sheet with a list, a button and a price tab (animation: scene:charge) */
export default function Charge() {
  return (
    <section id="charge" data-8b-section="charge" aria-labelledby="charge-title">
      <div className="charge__panel">
        <div className="charge__view">
          <img src="https://images.unsplash.com/photo-1763327374244-157b04b597d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWVyaWFsJTIwdmlldyUyMGhvdXNlcyUyMHJvb2Z0b3BzfGVufDF8MHx8fDE3OTE0MTMzNjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1800&q=60" alt="A village seen from above, its roofs and drives between winding roads" width="1800" height="1350" loading="lazy" />
        </div>
        <div className="charge__sheet m-surface">
          <h2 className="m-text-3" id="charge-title">Plug in on the drive, wake up full</h2>
          <p className="m-text-6">Car chargers, solar panels and home batteries, fitted by the same team that checks your supply first. We size the charger to your house, not to a brochure.</p>
          <ul className="charge__list" data-8b-items=":scope > li">
            <li className="m-text">A 7 kW charger matched to your supply</li>
            <li className="m-text">Load balancing, so the car and the oven can share</li>
            <li className="m-text">Off-peak charging set up on your phone before we leave</li>
            <li className="m-text">Ready for solar and a battery whenever you are</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Get a charger quote</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
          {" "}
          <aside className="charge__tab m-surface-2" aria-label="Charger price">
            <span className="m-text-5">Chargers fitted from</span>
            {" "}
            <strong className="m-text-3">£895</strong>
            {" "}
            <span className="m-text-6">with the supply check and certificate</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
