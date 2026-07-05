export default function BrushDivider({ color = 'var(--tape)' }) {
  return (
    <svg
      className="brush-divider"
      viewBox="0 0 1200 22"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 11 C 150 3, 300 19, 450 10 C 600 2, 750 18, 900 9 C 1000 4, 1100 15, 1200 11"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
