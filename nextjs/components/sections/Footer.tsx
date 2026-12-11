import type { CSSProperties } from 'react';

/** footer: dark footer with the large wordmark, company line, links, phone, email and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="u-ground" data-8b-section="footer">
      <p className="footer__word" style={{ '--len': "8" } as CSSProperties} aria-hidden="true" data-8b-motion="lines" data-8b-split="lines">Ohmstead</p>
      <div className="footer__cols">
        <div className="footer__col m-rule" data-8b-motion="rule">
          <h2 className="m-text-4">Ohmstead Electrical</h2>
          <p className="m-text-7">Home electricians for Sheffield and the villages around it.</p>
        </div>
        <nav className="footer__col m-rule" aria-label="Footer" data-8b-motion="rule">
          <ul>
            <li>
              <a className="m-link-2" href="#rooms">Services</a>
            </li>
            <li>
              <a className="m-link-2" href="#prices">Prices</a>
            </li>
            <li>
              <a className="m-link-2" href="#landlords">Landlords</a>
            </li>
            <li>
              <a className="m-link-2" href="#team">About</a>
            </li>
          </ul>
        </nav>
        <div className="footer__col m-rule" data-8b-motion="rule">
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441140000000">0114 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@ohmstead.example">hello@ohmstead.example</a>
          {" "}
          <a className="m-link-2" href="#contact">Book a visit</a>
        </div>
      </div>
      <p className="footer__small m-text-7">© 2026 Ohmstead Electrical Ltd. Registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
