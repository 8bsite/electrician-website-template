/** night: dark stage with the out-of-hours number while a grid of cells lights up around it (animation: scene:night) */
export default function Night() {
  return (
    <section id="night" className="u-ground" data-8b-section="night" aria-labelledby="night-title">
      <div className="night__stage">
        <div className="night__grid" aria-hidden="true" />
        <div className="night__panel">
          <h2 className="m-text-2" id="night-title">Lights out at 2 a.m.?</h2>
          <p className="m-text-7">One of us answers the out-of-hours line, not a call centre. Most callouts in Sheffield are reached within the hour, and we make the house safe before we talk about anything else.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2 night__phone" href="tel:+441140000001">
            <span className="m-text-3">0114 000 0001</span>
          </a>
          {" "}
          <p className="m-text-5">Emergency callout £95, the first hour included</p>
        </div>
      </div>
    </section>
  );
}
