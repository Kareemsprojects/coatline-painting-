import { Link } from 'react-router-dom';
import MediaPlaceholder from '../components/MediaPlaceholder';
import './About.css';

const VALUES = [
  { title: 'Straight Lines', copy: 'Taping and cutting-in are where a paint job is won or lost. We slow down exactly there.' },
  { title: 'Honest Scoping', copy: 'If a surface needs two coats to look right, the quote says two coats \u2014 not one, with a hopeful smile.' },
  { title: 'Respect the Space', copy: 'Drop cloths down before anything opens. Daily cleanup, not a mess waiting for the last day.' },
  { title: 'Show Up When We Say', copy: 'If the schedule says Tuesday, we\u2019re there Tuesday. If something changes, you hear about it first.' },
];

export default function About() {
  return (
    <>
      <section className="section about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="eyebrow">Our Story</span>
            <h1 className="section-title">Built one careful coat at a time.</h1>
            <p className="section-lede">
              Coatline started as a two-person crew doing interior repaints on
              weekends and grew into a full residential and commercial
              painting company &mdash; without ever hiring a crew we wouldn&apos;t
              let into our own house.
            </p>
            <p className="about-body">
              Today we run dedicated interior, exterior, and cabinet crews,
              each specialized in the surfaces they work on most, backed by a
              two-year workmanship warranty on every job.
            </p>
          </div>
          <MediaPlaceholder label="Team or founder photo pending" ratio="4 / 5" />
        </div>
      </section>

      <section className="section-tight values-band">
        <div className="container values-grid">
          {VALUES.map((v) => (
            <div className="value-card" key={v.title}>
              <h3 className="value-title">{v.title}</h3>
              <p className="value-copy">{v.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-inner">
          <h2 className="section-title">Want to meet the crew?</h2>
          <p className="section-lede">
            Every estimate is done in person by someone who&apos;ll be on the
            job &mdash; not a salesperson passing it along.
          </p>
          <Link to="/contact" className="btn btn-solid">Schedule an Estimate</Link>
        </div>
      </section>
    </>
  );
}
