/** tidy: tidy-work promise: a wide photo with a tab, a small photo and three ruled notes on a dark ground */
export default function Tidy() {
  return (
    <section id="tidy" className="u-ground" data-8b-section="tidy" aria-labelledby="tidy-title">
      <h2 className="m-text-2 tidy__title" id="tidy-title" data-8b-motion="lines" data-8b-split="lines">We leave the place tidier than we found it</h2>
      <div className="tidy__grid">
        <figure className="m-notch-2 tidy__wide" data-8b-motion="notch">
          <img src="https://images.unsplash.com/photo-1721395286594-8913b06056eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGVtcHR5JTIwYnJpZ2h0JTIwcm9vbSUyMHJlbm92YXRpb258ZW58MXwwfHx8MTc5MTQxMzQyMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=870&q=60" alt="A finished room with a pale wood floor and freshly painted white walls" width="1400" height="933" loading="lazy" />
          {" "}
          <div className="m-notch-2__tab">
            <span className="m-text-5">A rewire, day seven</span>
          </div>
        </figure>
        <figure className="m-notch-2 tidy__small" data-8b-motion="notch">
          <img src="https://images.unsplash.com/photo-1788855865596-6507bff9fa8b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxlY3RyaWNpYW4lMjBpbnN0YWxsaW5nJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTQxMzM4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="An electrician hanging a pendant light against a slatted wooden wall" width="900" height="1125" loading="lazy" />
        </figure>
        <ul className="tidy__notes" data-8b-items=":scope > li">
          <li className="m-rule" data-8b-motion="rule">
            <h3 className="m-text-4">Floors covered from the door in</h3>
            <p className="m-text-7">Dust sheets and boot covers go down before the first tool comes out of the van.</p>
          </li>
          <li className="m-rule" data-8b-motion="rule">
            <h3 className="m-text-4">Every chase filled and sanded</h3>
            <p className="m-text-7">Cuts in the plaster are filled and sanded flush, ready for paint rather than for another trade.</p>
          </li>
          <li className="m-rule" data-8b-motion="rule">
            <h3 className="m-text-4">Hoovered before we go</h3>
            <p className="m-text-7">Offcuts, boxes and dust leave with us, so the rooms go back to being rooms each evening.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
