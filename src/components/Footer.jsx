import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/logo.svg" alt="Coatline Painting Co. crest" className="footer-logo" />
          <div>
            <div className="footer-brand-name">Coatline Painting Co.</div>
            <p className="footer-tag">Precision coats. Clean lines. Every time.</p>
          </div>
        </div>

        <div className="footer-col">
          <span className="eyebrow">Sitemap</span>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <span className="eyebrow">Contact</span>
          <ul>
            <li><a href="tel:+15551234567">(555) 123-4567</a></li>
            <li><a href="mailto:hello@coatlinepainting.com">hello@coatlinepainting.com</a></li>
            <li>Serving the Greater Metro Area</li>
          </ul>
        </div>

        <div className="footer-col">
          <span className="eyebrow">Hours</span>
          <ul>
            <li>Mon&ndash;Fri: 7am&ndash;6pm</li>
            <li>Saturday: 8am&ndash;2pm</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>&copy; {year} Coatline Painting Co. All rights reserved.</span>
          <span>Licensed &amp; Insured &middot; Free Estimates</span>
        </div>
      </div>
    </footer>
  );
}
