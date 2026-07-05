export default function MediaPlaceholder({ label = 'Photo pending', ratio = '4 / 3', className = '' }) {
  return (
    <div
      className={`media-placeholder ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {label}
    </div>
  );
}
