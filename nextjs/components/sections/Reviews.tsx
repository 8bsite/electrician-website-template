/** reviews: eight short reviews in two rows that scroll past in opposite directions (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="reviews__sheet m-surface u-sheet">
        <div className="reviews__head">
          <h2 className="m-text-3" id="reviews-title" data-8b-motion="lines" data-8b-split="lines">What the neighbours say</h2>
          <div className="m-rule" data-8b-motion="rule">
            <p className="m-text-6">From reviews left after jobs this year, kept short and unedited.</p>
          </div>
        </div>
        <div className="reviews__track">
          <ul className="reviews__list" data-8b-items=":scope > li">
            <li className="reviews__card">
              <blockquote className="m-text">“They found the fault in twenty minutes after two other firms had given up on it.”</blockquote>
              <p className="m-text-6">Priya, Crookes · fault finding</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“Full rewire with two kids at home. Every evening the rooms were usable and swept.”</blockquote>
              <p className="m-text-6">Mark, Walkley · rewire</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“The quote was the bill. Not a pound more, and they explained every line of it.”</blockquote>
              <p className="m-text-6">Hannah, Nether Edge · fuse board</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“Charger on the drive in half a day, and they set the cheap night rate up for me.”</blockquote>
              <p className="m-text-6">Colin, Dore · car charger</p>
            </li>
          </ul>
          <ul className="reviews__list" data-8b-items=":scope > li">
            <li className="reviews__card">
              <blockquote className="m-text">“Six flats tested in one morning, reports in my inbox by tea time.”</blockquote>
              <p className="m-text-6">Amrit, landlord · reports</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“Jess sorted the kitchen lighting and made it look like it had always been there.”</blockquote>
              <p className="m-text-6">Ellie, Hillsborough · lighting</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“Answered at midnight, here by quarter to one, power back on by two.”</blockquote>
              <p className="m-text-6">Sam, Heeley · emergency</p>
            </li>
            <li className="reviews__card">
              <blockquote className="m-text">“Garden lights and a socket for the shed. Tidy trench, no mess on the lawn.”</blockquote>
              <p className="m-text-6">Ruth, Totley · outside</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
