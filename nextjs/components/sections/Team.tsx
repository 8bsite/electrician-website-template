import type { CSSProperties } from 'react';

/** team: four electricians with notched portraits, tabs and a speciality line (animation: scene:team) */
export default function Team() {
  return (
    <section id="team" data-8b-section="team" aria-labelledby="team-title">
      <div className="team__sheet m-surface u-sheet">
        <div className="team__head">
          <h2 className="m-text-3" id="team-title" data-8b-motion="lines" data-8b-split="lines">The people who come round</h2>
          <div className="m-rule" data-8b-motion="rule">
            <p className="m-text-6">Nine electricians, all employed by us and none subcontracted. The person who quotes is usually the person who fits, and they will still be here when you call next year.</p>
          </div>
        </div>
        <ul className="team__grid" data-8b-items=":scope > li">
          <li className="team__member" style={{ '--team-li-team-member-rotate-from': "-9deg" } as CSSProperties}>
            <figure className="m-notch team__photo">
              <img src="https://images.unsplash.com/photo-1782592273846-f5c5a336a926?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmVtYWxlJTIwZW5naW5lZXIlMjBwb3J0cmFpdCUyMHdvcmt3ZWFyfGVufDF8MXx8fDE3OTE0MTM0NTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Jess Okafor in patchwork overalls in front of a wall of tools" width="800" height="1080" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Lighting</span>
              </div>
            </figure>
            <h3 className="m-text-4">Jess Okafor</h3>
            <p className="m-text-6">Lighting and smart homes</p>
          </li>
          <li className="team__member" style={{ '--team-li-team-member-rotate-from': "5deg" } as CSSProperties}>
            <figure className="m-notch team__photo">
              <img src="https://images.unsplash.com/photo-1791164080237-9940a2657f38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29ya2VyJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwb3ZlcmFsbHN8ZW58MXwxfHx8MTc5MTQxMzQzM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="Dan Whitlow smiling in work overalls, sitting on stone steps" width="800" height="1200" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Rewires</span>
              </div>
            </figure>
            <h3 className="m-text-4">Dan Whitlow</h3>
            <p className="m-text-6">Rewires and fuse boards</p>
          </li>
          <li className="team__member" style={{ '--team-li-team-member-rotate-from': "-4deg" } as CSSProperties}>
            <figure className="m-notch team__photo">
              <img src="https://images.unsplash.com/photo-1783323260513-fb1857ac515c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdvcmtlciUyMHBvcnRyYWl0JTIwc21pbGluZyUyMG92ZXJhbGxzfGVufDF8MXx8fDE3OTE0MTM0MzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Ray Brennan in blue workwear standing in a garage workshop" width="800" height="981" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Testing</span>
              </div>
            </figure>
            <h3 className="m-text-4">Ray Brennan</h3>
            <p className="m-text-6">Landlord reports and testing</p>
          </li>
          <li className="team__member" style={{ '--team-li-team-member-rotate-from': "8deg" } as CSSProperties}>
            <figure className="m-notch team__photo">
              <img src="https://images.unsplash.com/photo-1782105208181-c5b3b8996ad8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29ya2VyJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwb3ZlcmFsbHN8ZW58MXwxfHx8MTc5MTQxMzQzM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Tom Lau smiling in a blue work jacket, leaning on a hand truck" width="800" height="1422" loading="lazy" />
              {" "}
              <div className="m-notch__tab">
                <span className="m-text-5">Chargers</span>
              </div>
            </figure>
            <h3 className="m-text-4">Tom Lau</h3>
            <p className="m-text-6">Car chargers and solar</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
