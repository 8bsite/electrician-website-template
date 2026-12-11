'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#rooms', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#landlords', label: 'Landlords' },
  { href: '#team', label: 'About' }
];
const MENU_LINKS = [...BAR_LINKS, { href: '#contact', label: 'Contact' }];

/** The navigation: hides and floats on scroll, marks the section in view, and runs the phone menu overlay. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState<Record<string, boolean>>({});
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const change = useRef(false);

  const setMenu = (next: boolean) => {
    if (next) change.current = true;
    else {
      // Synchronous, as the original: a menu link's hash navigation then moves focus on afterwards.
      window.motionKit?.wheel?.start();
      openButton.current?.focus({ preventScroll: true });
    }
    setOpen(next);
  };

  // Wheel scrolling and focus follow the menu, as the original does when it opens or closes.
  useEffect(() => {
    if (change.current) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    }
    change.current = false;
  }, [open]);

  // Hide on scroll down, float once the page has moved.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (Math.abs(delta) < 4) return;
      setFloating(y > 60);
      setHidden(delta > 0 && y > 160);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Mark the link of the section in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = BAR_LINKS.map(link => document.querySelector(link.href)).filter((el): el is Element => Boolean(el));
    if (!targets.length) return;
    const spy = new IntersectionObserver(entries => {
      setCurrent(prev => {
        const next = { ...prev };
        entries.forEach(entry => { next['#' + entry.target.id] = entry.isIntersecting; });
        return next;
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(target => spy.observe(target));
    return () => spy.disconnect();
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-floating={floating ? '' : undefined} data-hidden={hidden ? '' : undefined} data-menu-open={open ? '' : undefined}>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Ohmstead, back to the top">
          {" "}
          <svg className="nav__mark" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M0 6Q0 0 6 0H10Q13 0 13 3V8Q13 11 16 11H21Q24 11 24 14V18Q24 24 18 24H6Q0 24 0 18Z" />
          </svg>
          {" "}
          <span className="nav__word">Ohmstead</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <ul>
            {BAR_LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link" href={link.href} aria-current={current[link.href] ? 'true' : undefined}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__end">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a visit</span>
          </a>
        </div>
        {" "}
        <button className="m-icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setMenu(true)}>
          <span className="m-icon-btn__label">Menu</span>
          <span className="m-icon-btn__lines" aria-hidden="true" />
        </button>
      </div>
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setMenu(false); }}>
        <div className="menu__top">
          <span className="m-text-4">Ohmstead</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-expanded="true" aria-controls="menu" ref={closeButton} onClick={() => setMenu(false)}>
            <span className="m-icon-btn__label">Close</span>
            <span className="m-icon-btn__lines" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="menu__links">
            {MENU_LINKS.map(link => (
              <li key={link.href}>
                <a className="m-text-3" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__end">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a visit</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
        </div>
      </div>
    </header>
  );
}
