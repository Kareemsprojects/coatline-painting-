import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="section notfound-section">
      <div className="container notfound-inner">
        <span className="eyebrow">Wrong Door</span>
        <h1 className="section-title">This wall hasn&apos;t been painted yet.</h1>
        <p className="section-lede">
          The page you&apos;re looking for doesn&apos;t exist. Head back home
          or check out our services.
        </p>
        <Link to="/" className="btn btn-solid">Back to Home</Link>
      </div>
    </section>
  );
}
