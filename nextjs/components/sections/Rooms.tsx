/** rooms: six rooms listed by name with a sticky frame of photos that open over one another (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rooms__sheet m-surface u-sheet">
        <div className="rooms__head">
          <h2 className="m-text-2" id="rooms-title" data-8b-motion="lines" data-8b-split="lines">Room by room</h2>
          <div className="m-rule" data-8b-motion="rule">
            <p className="m-text-6">Most calls start with one room. Here is what we do in each of them, from a single extra socket to a full rewire while you live in the house.</p>
          </div>
        </div>
        <div className="rooms__body">
          <ol className="rooms__list" data-8b-items=":scope > li" data-8b-fixed="6">
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">Kitchen</h3>
              <p className="m-text-6">Extra sockets at worktop height, lighting under the cabinets and a circuit of its own for the oven and the hob.</p>
            </li>
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">Bathroom</h3>
              <p className="m-text-6">Quiet extractor fans, shaver points, heated towel rails and lit mirrors, all placed by the zones that keep water and power apart.</p>
            </li>
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">Living rooms</h3>
              <p className="m-text-6">Dimmers, wall lights, cables hidden behind a mounted television and a data point where the router actually needs to be.</p>
            </li>
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">Outside</h3>
              <p className="m-text-6">Garden and path lighting, outdoor sockets, and power to a shed or a garden office on its own buried cable.</p>
            </li>
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">Garage and drive</h3>
              <p className="m-text-6">Car chargers, garage circuits and the supply upgrade a heat pump or a workshop needs before anything is plugged in.</p>
            </li>
            <li className="rooms__row">
              <h3 className="m-text-3 rooms__name">The fuse board</h3>
              <p className="m-text-6">A modern board with protection on every circuit, so one fault switches off one room instead of the whole house.</p>
            </li>
          </ol>
          <div className="rooms__frame" data-8b-items=":scope > figure" data-8b-fixed="6">
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1643949915197-2984de8bbd92?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2l0Y2hlbiUyMHBlbmRhbnQlMjBsaWdodHMlMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDEzMzk1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A pale kitchen with lighting glowing under the wall cabinets" width="1200" height="1500" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: worktop sockets</span>
              </div>
            </figure>
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1642755623069-eb720c326553?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmF0aHJvb20lMjBpbnRlcmlvciUyMGxpZ2h0aW5nfGVufDF8MXx8fDE3OTE0MTMzOTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A bathroom basin under a round mirror lit from behind" width="1200" height="1500" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: a lit mirror</span>
              </div>
            </figure>
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1698870157085-11632d2ddef8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGl2aW5nJTIwcm9vbSUyMGxhbXAlMjBldmVuaW5nfGVufDF8MXx8fDE3OTE0MTMzOTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A living room in the evening, lamps lit beside a sofa and tall windows" width="1200" height="1796" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: wall lights</span>
              </div>
            </figure>
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1788894499164-2df2512adaed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z2FyZGVuJTIwbGlnaHRzJTIwZHVzayUyMGhvdXNlfGVufDF8MXx8fDE3OTE0MTMzOTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A stone house at dusk with outdoor lights glowing along its walls" width="1200" height="1800" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: path lights</span>
              </div>
            </figure>
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1765272088009-100c96a4cd4e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBjYXIlMjBjaGFyZ2luZyUyMGhvbWUlMjBkcml2ZXdheXxlbnwxfDF8fHwxNzkxNDEzNDE5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A white electric car plugged into a wall charger beside a green wall" width="1200" height="1800" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: a car charger</span>
              </div>
            </figure>
            <figure className="m-notch rooms__photo">
              <img src="https://images.unsplash.com/photo-1660330590022-9f4ff56b63f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZWxlY3RyaWNpYW4lMjB3b3JraW5nJTIwaG9tZXxlbnwxfDB8fHwxNzkxNDEzMzg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1150&q=60" alt="An electrician in a cap working inside an open fuse board" width="1200" height="675" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Most asked: a board upgrade</span>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
