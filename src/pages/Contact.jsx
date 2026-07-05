import { useState } from 'react';
import './Contact.css';

const PROJECT_TYPES = ['Interior', 'Exterior', 'Cabinets', 'Trim & Doors', 'Drywall Repair', 'Commercial'];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // NOTE: form is UI-only right now — wire this up to Formspree or a
    // Cloudflare Pages Function before going live. See the setup notes
    // shared alongside this project.
    setSubmitted(true);
  }

  return (
    <section className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">Get In Touch</span>
          <h1 className="section-title">Let&apos;s talk<br />about your walls.</h1>
          <p className="section-lede">
            Send a few details and we&apos;ll get back to you within one
            business day with next steps or a time to walk the space.
          </p>

          <ul className="contact-details">
            <li>
              <span className="eyebrow">Phone</span>
              <a href="tel:+15551234567">(555) 123-4567</a>
            </li>
            <li>
              <span className="eyebrow">Email</span>
              <a href="mailto:hello@coatlinepainting.com">hello@coatlinepainting.com</a>
            </li>
            <li>
              <span className="eyebrow">Service Area</span>
              <span>Greater Metro Area &amp; surrounding counties</span>
            </li>
            <li>
              <span className="eyebrow">Hours</span>
              <span>Mon&ndash;Fri 7am&ndash;6pm &middot; Sat 8am&ndash;2pm</span>
            </li>
          </ul>
        </div>

        <div className="contact-form-wrap tape-edge">
          {submitted ? (
            <div className="contact-success">
              <h3>Request received.</h3>
              <p>Thanks &mdash; we&apos;ll follow up within one business day.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" required placeholder="Your name" />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" required placeholder="(555) 000-0000" />
                </label>
              </div>

              <label>
                Email
                <input type="email" name="email" required placeholder="you@email.com" />
              </label>

              <label>
                Project Type
                <select name="projectType" defaultValue="">
                  <option value="" disabled>Select one</option>
                  {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>

              <label>
                Project Details
                <textarea
                  name="details"
                  rows={5}
                  placeholder="Tell us about the space, rough square footage, and timeline."
                />
              </label>

              <button type="submit" className="btn btn-accent contact-submit">
                Request My Estimate
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
