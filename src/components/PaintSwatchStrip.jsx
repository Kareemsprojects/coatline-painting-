import './PaintSwatchStrip.css';

// The signature visual motif: a strip of paint sample chips, each one
// standing in for a service line. Real paint stores hand you a fan deck
// of these — here they double as in-page navigation.
const DEFAULT_SWATCHES = [
  { name: 'Interior', code: 'INT-04', color: '#EFE7D6' },
  { name: 'Exterior', code: 'EXT-11', color: '#2F6E63' },
  { name: 'Cabinets', code: 'CAB-02', color: '#B5502F' },
  { name: 'Trim & Doors', code: 'TRM-07', color: '#20221F' },
  { name: 'Drywall Repair', code: 'DRY-01', color: '#8C8471' },
  { name: 'Commercial', code: 'COM-09', color: '#4A4C46' },
];

export default function PaintSwatchStrip({ swatches = DEFAULT_SWATCHES }) {
  return (
    <ul className="swatch-strip">
      {swatches.map((s) => (
        <li key={s.code} className="swatch-chip">
          <span className="swatch-color" style={{ background: s.color }} />
          <span className="swatch-label">
            <strong>{s.name}</strong>
            <small>{s.code}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}
