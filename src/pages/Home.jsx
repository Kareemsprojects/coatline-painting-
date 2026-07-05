import { Link } from 'react-router-dom';
import PaintSwatchStrip from '../components/PaintSwatchStrip';
import BrushDivider from '../components/BrushDivider';
import './Home.css';

const STATS = [
  { value: '9+', label: 'Years in Business' },
  { value: '450+', label: 'Homes Painted' },
  { value: '4.9', label: 'Average Rating' },
  { value: '2 yr', label: 'Workmanship Warranty' },
];

const PROCESS = [
  { step: '01', title: 'Walkthrough & Estimate', copy: 'We look at every surface in person and send a written quote within 24 hours \u2014 no surprise line items later.' },
  { step: '02', title: 'Prep & Protect', copy: 'Furniture covered, edges taped, surfaces sanded and patched. Prep is most of the job \u2014 we don\u2019t rush it.' },
  { step: '03', title: 'Paint', copy: 'Premium coatings applied in the number of coats it actually takes for even coverage, not the number that\u2019s fastest for us.' },
  { step: '04', title: 'Walkthrough & Reveal', copy: 'We walk the space with you before we call it done, and touch up anything you point out on the spot.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Residential &amp; Commercial Painting</span>
            <h1 className="hero-title">
              A finish that<br />
              holds its line.
            </h1>
            <p className="hero-sub">
              Coatline is a full-service painting crew covering interiors, exteriors,
              cabinetry, and commercial spaces. Sharp edges, even coats, and a
              cleanup that leaves your place better than we found it.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-accent">Get a Free Estimate</Link>
              <Link to="/gallery" className="btn">See Our Work</Link>
            </div>
          </div>
          <div className="hero-media">
            <video
              className="hero-video"
              src="/video/hero-loop.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Painter applying a fresh coat on an interior wall"
            />
          </div>
        </div>
      </section>

      <section className="section-tight stats-band">
        <div className="container stats-grid">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">The Fan Deck</span>
          <h2 className="section-title">Every job we take on</h2>
          <p className="section-lede">
            Tap a swatch to see it in the full lineup, or head straight to the
            services page for pricing ranges and what&apos;s included.
          </p>
          <div className="swatch-wrap">
            <Link to="/services" style={{ display: 'block' }}>
              <PaintSwatchStrip />
            </Link>
          </div>
        </div>
      </section>

      <BrushDivider color="var(--tape)" />

      <section className="section section-dark">
        <div className="container process-grid">
          <div className="process-intro">
            <span className="eyebrow" style={{ color: 'var(--tape)' }}>How a Project Goes</span>
            <h2 className="section-title light">Four steps.<br />No shortcuts.</h2>
          </div>
          <ol className="process-list">
            {PROCESS.map((p) => (
              <li className="process-item" key={p.step}>
                <span className="process-step">{p.step}</span>
                <div>
                  <h3 className="process-title">{p.title}</h3>
                  <p className="process-copy">{p.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-preview">
          <div className="gallery-preview-head">
            <div>
              <span className="eyebrow">Recent Work</span>
              <h2 className="section-title">Before it was our job,<br />it was someone&apos;s home.</h2>
            </div>
            <Link to="/gallery" className="btn">View Full Gallery</Link>
          </div>
          <div className="gallery-preview-grid">
            <img src="/gallery/interior-trim-prep-01.jpg" alt="Interior room mid-prep for painting" className="gallery-preview-photo" loading="lazy" />
            <img src="/gallery/interior-spray-finish-02.jpg" alt="Painter spraying trim and ceiling edge" className="gallery-preview-photo" loading="lazy" />
            <img src="/gallery/wall-spray-application-03.jpg" alt="Painter spray-applying coating to a wall" className="gallery-preview-photo" loading="lazy" />
            <img src="/gallery/ladder-ceiling-work-05.jpg" alt="Painter on a ladder finishing a ceiling" className="gallery-preview-photo" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section-tight testimonial-band">
        <div className="container testimonial-inner">
          <p className="testimonial-quote">
            &ldquo;They taped off like it was their own kitchen. Two coats, dead
            straight lines on the ceiling, and they were gone before dinner.
            Wish every contractor worked like this.&rdquo;
          </p>
          <span className="testimonial-name">&mdash; Homeowner, Interior Repaint</span>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-inner">
          <h2 className="section-title">Ready for a fresh coat?</h2>
          <p className="section-lede">
            Estimates are free and take about 20 minutes. We&apos;ll walk the
            space, answer questions, and send pricing the same day.
          </p>
          <Link to="/contact" className="btn btn-solid">Request Your Estimate</Link>
        </div>
      </section>
    </>
  );
}
