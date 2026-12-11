'use client';

import { useState, type FormEvent } from 'react';

/**
 * The visit form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive requests, post `new FormData(form)` to your endpoint (Formspree, your CRM) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__input" type="tel" name="phone" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Postcode</span>
        <input className="m-field__input" name="postcode" autoComplete="postal-code" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What needs doing</span>
        <select className="m-field__input" name="job">
          <option>Sockets or lighting</option>
          <option>Fuse board upgrade</option>
          <option>Full or partial rewire</option>
          <option>Car charger or solar</option>
          <option>Landlord report</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Request a visit</span>
        <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
      </button>
      {" "}
      <p className="m-text-6 contact__wide contact__status" role="status" hidden={!sent}>Thanks. We will call you back within two working hours.</p>
    </form>
  );
}
