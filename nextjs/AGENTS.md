# AGENTS.md: electrician website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a home electrician with fixed prices, landlord reports and an emergency line. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, line spans in `data-8b-split` headings, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className. Headings with the lines effect are cut into lines by the kit, so keep them as plain text.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `#navigation` `#menu` `.nav__menu` `.menu__close` `.nav__links` (the CSS reads `data-floating`, `data-hidden`, `data-menu-open` on the header)
  - `components/ui/ContactForm.tsx`: `.contact__form` `.contact__status`
  - `lib/motion/scenes.js`: `.charge__panel` `.charge__sheet` `.charge__tab` (charge), `.team__grid` (team), `.night__grid` `.night__phone` `data-tone` (night)
- `style={{ '--len': '8' }}` on the footer wordmark = characters in it: `Ohmstead` is 8. Update it when you rename the business.
- The rooms are fixed at six rows and six photos in the frame (`data-8b-fixed="6"`): the CSS gives each row its own scroll timeline by `:nth-of-type` and opens the photo in the same position, so keep six rooms with one photo each, in the same order.
- The step numbers in the opening come from a CSS counter, and the Due and Passed badges in the landlord rows are both in the markup (CSS decides which shows): keep both badges in every row.
- The cells of the night grid are created by the motion kit from the stage size: do not add cells by hand.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f8f6f1 (cream), `--color-2` #212320 (near-black ink), `--color-3` #575953 (grey for secondary text on cream), `--color-4` #e0dcd3 (stone rules and borders), `--color-5` #a4e6f4 (aqua accent), `--color-6` #10231a (dark green ground), `--color-7` #a6b8ac (sage text on green), `--color-8` #1c3428 (deep green panels). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a visit buttons (navigation bar and menu overlay in `components/ui/NavBar.tsx`, opening, footer): now `#contact`; keep them on the visit form or point them to a booking calendar.
- See fixed prices link in the opening: now `#prices`; change it if you rename or remove the price list.
- Get a charger quote button (`Charge.tsx`) and Book a landlord check button (`Landlords.tsx`): now `#contact`; keep them on the form or point them to a dedicated page.
- Phone links (navigation, menu, FAQ, contact, footer) and the out-of-hours link in the night section: tel: links to two placeholder numbers; put in the office phone and the out-of-hours phone (+44...).
- Email links in the contact details and the footer: a placeholder mailto: address; put in the office email.
- The visit form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `postcode`, `job`, `message`) checks name and phone, shows a thank-you line and clears itself, and sends nothing: post `new FormData(form)` to the owner's service (Formspree or a CRM form) in `submit()` before `setSent(true)`, or delete the form.
- The name Ohmstead (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash: rooms 6, tidy 2, charge 1, team 4, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Company and place: Ohmstead Electrical Ltd, Sheffield and the villages around it out to Hathersage, Stocksbridge and Dronfield; the address, postcode, phones and email are placeholders (contact, footer, FAQ).
- Process promises: free visit of about forty minutes, itemised quote within two working days, no day rates, certificate emailed before leaving (opening, FAQ).
- Prices: all eight rows of the price list and "include parts, testing, the certificate and VAT" (prices, charge).
- Charger claims: a 7 kW charger, up to ten metres of cable, load balancing, off-peak set-up, solar and battery readiness (charge, prices).
- Landlord claims: a report every five years, same-day report to landlord and agent, booking around tenants (landlords).
- Compliance claims: building control notification, certificates with every job, public liability cover of five million pounds (FAQ). Never invent registrations or insurance.
- Team: nine electricians, all employed, none subcontracted; four named people with specialities; the portraits are stock photos (team).
- Emergency service: out-of-hours line answered by an electrician, most callouts reached within the hour, emergency callout £95 with the first hour included (night).
- Reviews: eight named reviews with districts of Sheffield and jobs, "kept short and unedited" (reviews). Replace with real, permitted reviews.
- Response times and hours: reply and call back "within two working hours", Monday to Friday 7:30 to 18:00 and Saturday 8:00 to 13:00 (contact).
- Gallery captions ("A rewire, day seven", "Most asked: ..." photo tabs in rooms and tidy) and the footer line "© 2026 Ohmstead Electrical Ltd. Registered in England.": the legal name and company number.

## Known limits
- Without JavaScript the Menu button on narrow screens cannot open the overlay (wide screens show the links), and the night grid stays empty because its cells are made by script.
- The visit form sends nothing until you connect a service. Its native `action="#"` and `method="post"` remain.
- With the scroll motion on, the night section is 230vh tall; the rooms frame is sticky in every case. Check both on short laptop screens, where the rooms frame can crowd the list.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, nothing moves on load or scroll and the wheel scrolls natively: the rooms frame keeps the first photo, every landlord row shows Passed, the reviews stay two wrapped grids and the night stage shows only the number on its dark ground. The navigation bar still hides on scroll and the button hovers still run.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Ohmstead left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f8f6f1, `primary` #212320, `secondary` #575953, `surface-stone` #e0dcd3, `accent-aqua` #a4e6f4, `ground-green` #10231a, `sage` #a6b8ac, `ground-deep` #1c3428. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Charge.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__arrow`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__lines`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
