import { useState } from 'react';
import MediaPlaceholder from '../components/MediaPlaceholder';
import './Gallery.css';

const CATEGORIES = ['All', 'Interior', 'Exterior', 'Cabinets', 'Commercial'];

// Real job photos go here as they come in. Each needs a src, category,
// and a short alt description for accessibility/SEO.
const REAL_PHOTOS = [
  {
    id: 'trim-prep-01',
    src: '/gallery/interior-trim-prep-01.jpg',
    category: 'Interior',
    alt: 'Interior room mid-prep with door and window sash removed for painting',
  },
  {
    id: 'spray-finish-02',
    src: '/gallery/interior-spray-finish-02.jpg',
    category: 'Interior',
    alt: 'Painter spraying trim and ceiling edge in a masked-off room',
  },
  {
    id: 'wall-spray-03',
    src: '/gallery/wall-spray-application-03.jpg',
    category: 'Interior',
    alt: 'Painter spray-applying coating to an interior wall near a window',
  },
  {
    id: 'commercial-crew-04',
    src: '/gallery/commercial-spray-crew-04.jpg',
    category: 'Commercial',
    alt: 'Crew member on stilts spray-finishing a commercial space',
  },
  {
    id: 'ladder-ceiling-05',
    src: '/gallery/ladder-ceiling-work-05.jpg',
    category: 'Interior',
    alt: 'Painter on a ladder finishing a ceiling and upper wall',
  },
];

// Remaining placeholder slots until more real photos come in, tagged by
// the categories still light on real coverage.
const PLACEHOLDER_CATEGORIES = ['Exterior', 'Cabinets', 'Exterior', 'Cabinets', 'Commercial', 'Interior', 'Exterior'];
const PLACEHOLDER_PHOTOS = PLACEHOLDER_CATEGORIES.map((category, i) => ({
  id: `placeholder-${i}`,
  category,
}));

const PHOTOS = [...REAL_PHOTOS, ...PLACEHOLDER_PHOTOS];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? PHOTOS : PHOTOS.filter((p) => p.category === active);

  return (
    <>
      <section className="section gallery-hero">
        <div className="container">
          <span className="eyebrow">Recent Work</span>
          <h1 className="section-title">Gallery</h1>
          <p className="section-lede">
            A running record of finished jobs. Photos go up here as soon as a
            project wraps &mdash; filter by the kind of work you&apos;re
            planning.
          </p>

          <div className="gallery-filters">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`filter-btn ${active === c ? 'is-active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="gallery-grid">
            {visible.map((p) =>
              p.src ? (
                <img key={p.id} src={p.src} alt={p.alt} className="gallery-photo" loading="lazy" />
              ) : (
                <MediaPlaceholder
                  key={p.id}
                  label={`${p.category} photo pending`}
                  ratio="4 / 3"
                />
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
