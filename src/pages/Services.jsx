import { Link } from 'react-router-dom';
import './Services.css';

const SERVICES = [
  {
    code: 'INT-04',
    color: '#EFE7D6',
    name: 'Interior Painting',
    desc: 'Walls, ceilings, and accent walls. Furniture and floors fully protected, minimal disruption to your week.',
    includes: ['Wall & ceiling repaint', 'Accent walls', 'Color consultation', 'Two-coat minimum'],
  },
  {
    code: 'EXT-11',
    color: '#2F6E63',
    name: 'Exterior Painting',
    desc: 'Siding, shutters, and trim painted with coatings rated for your climate, applied in the right weather window.',
    includes: ['Pressure washing', 'Scraping & caulking', 'Siding & trim', 'Weather-rated coatings'],
  },
  {
    code: 'CAB-02',
    color: '#B5502F',
    name: 'Cabinet Refinishing',
    desc: 'Spray-finished kitchen and bathroom cabinets for a factory-smooth result at a fraction of replacement cost.',
    includes: ['Degrease & sand', 'Spray-applied finish', 'New hardware option', 'Soft-close touch-up'],
  },
  {
    code: 'TRM-07',
    color: '#20221F',
    name: 'Trim, Doors & Millwork',
    desc: 'Baseboards, crown molding, doors, and built-ins finished with the sharp lines a detail-oriented eye can spot.',
    includes: ['Caulk & fill', 'Crisp edge lines', 'Door & frame refinish', 'Built-in cabinetry'],
  },
  {
    code: 'DRY-01',
    color: '#8C8471',
    name: 'Drywall & Patch Repair',
    desc: 'Holes, cracks, and water-stain patches repaired and blended in before a single coat of paint goes on.',
    includes: ['Hole & crack repair', 'Texture matching', 'Stain-blocking primer', 'Popcorn ceiling patch'],
  },
  {
    code: 'COM-09',
    color: '#4A4C46',
    name: 'Commercial Painting',
    desc: 'Offices, retail spaces, and multi-unit buildings painted on off-hours schedules to keep your business running.',
    includes: ['After-hours scheduling', 'Low-VOC coatings', 'Multi-unit turnover', 'Line striping'],
  },
];

export default function Services() {
  return (
    <>
      <section className="section services-hero">
        <div className="container">
          <span className="eyebrow">The Full Fan Deck</span>
          <h1 className="section-title">Services</h1>
          <p className="section-lede">
            Every card below is a real line of work we run crews on every week.
            Not sure which one fits your project? Send us a photo and we&apos;ll
            tell you straight.
          </p>
        </div>
      </section>

      <section className="section-tight services-grid-wrap">
        <div className="container services-grid">
          {SERVICES.map((s) => (
            <article className="service-card tape-edge" key={s.code}>
              <div className="service-card-head">
                <span className="service-swatch" style={{ background: s.color }} />
                <span className="service-code">{s.code}</span>
              </div>
              <h3 className="service-name">{s.name}</h3>
              <p className="service-desc">{s.desc}</p>
              <ul className="service-includes">
                {s.includes.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-inner">
          <h2 className="section-title">Not sure which coat you need?</h2>
          <p className="section-lede">
            Tell us what you&apos;re looking at and we&apos;ll recommend the
            right scope, no upsell.
          </p>
          <Link to="/contact" className="btn btn-solid">Ask a Question</Link>
        </div>
      </section>
    </>
  );
}
