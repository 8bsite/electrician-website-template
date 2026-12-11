import ContactForm from '@/components/ui/ContactForm';

/** contact: a visit form and contact details on a sheet over an aerial photo of terraced houses */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__panel">
        <img className="contact__view" src="https://images.unsplash.com/photo-1597117393249-ffa2374d54de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVycmFjZWQlMjBob3VzZXMlMjBmcm9tJTIwYWJvdmV8ZW58MXwwfHx8MTc5MTQxMzQ1NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1800&q=60" alt="Rows of terraced houses and their roofs seen from above" width="1800" height="1200" loading="lazy" />
        {" "}
        <div className="contact__sheet m-surface">
          <div className="contact__head">
            <h2 className="m-text-2" id="contact-title" data-8b-motion="lines" data-8b-split="lines">Book a visit</h2>
            <p className="m-text-6">Tell us what needs doing and when suits you. We reply within two working hours with a time for the free visit.</p>
          </div>
          <ContactForm />
          <div className="contact__details m-rule" data-8b-motion="rule">
            <h3 className="m-text-4">Call or write</h3>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@ohmstead.example">hello@ohmstead.example</a>
            {" "}
            <p className="m-text-6">Monday to Friday 7:30–18:00, Saturday 8:00–13:00. Out of hours: 0114 000 0001.</p>
            <p className="m-text-6">1 Example Street, Sheffield S3 0ZZ</p>
          </div>
        </div>
      </div>
    </section>
  );
}
