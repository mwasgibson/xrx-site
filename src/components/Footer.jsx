import { Link } from 'react-router-dom';
import LazySection from './LazySection';
import { EMAIL, OFFICE_ADDRESS, PHONE_MOBILE, PHONE_PRIMARY, SOCIAL } from '../lib/utils';

export default function Footer() {
  return (
    <footer>
      <LazySection as="div" className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo footer-logo" style={{ marginBottom: 12 }}>
              <img
                src="/images/xrx-logo-dark.png"
                alt="XRX Technologies — Smart Solutions. Focused Expertise."
                loading="lazy"
                decoding="async"
                width="180"
                height="58"
              />
            </div>
            <p>Smart Solutions. Focused Expertise.</p>
            <p style={{ marginTop: 10 }}>
              Xerox printers, genuine supplies, document solutions and IT support from Westlands, Nairobi.
            </p>
          </div>
          <div>
            <h4>Quick links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About XRX</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/support">Support</Link>
            <Link to="/news">News &amp; insights</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Products</h4>
            <Link to="/products/printers">Printers &amp; MFPs</Link>
            <Link to="/products/toners">Genuine toners</Link>
            <Link to="/products/equipment">Equipment &amp; accessories</Link>
            <Link to="/contact">Request a quote</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link to="/services/e-signature">E-Signature</Link>
            <Link to="/services/docushare-go">DocuShare Go</Link>
            <Link to="/services/it-support">IT support</Link>
            <Link to="/services/unibind">UniBind</Link>
            <Link to="/services/retail">Retail services</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{OFFICE_ADDRESS.split(', ').slice(0, 2).join(', ')}<br />Westlands, Nairobi</p>
            <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}>{PHONE_PRIMARY}</a>
            <a href={`tel:${PHONE_MOBILE.replace(/\s/g, '')}`}>{PHONE_MOBILE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <nav className="social-links" aria-label="XRX social networks">
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on Facebook" title="Facebook">
                <span className="social-glyph social-facebook" aria-hidden="true">f</span>
              </a>
              <a href={SOCIAL.x} target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on X" title="X">
                <span className="social-x-mark" aria-hidden="true">X</span>
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on Instagram" title="Instagram">
                <svg className="social-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on LinkedIn" title="LinkedIn">
                <span className="social-glyph social-linkedin" aria-hidden="true">in</span>
              </a>
            </nav>
            <p className="note" style={{ marginTop: 8 }}>Social profile links pending XRX confirmation</p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 XRX Technologies Limited. All rights reserved.</span>
          <span className="foot-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </span>
        </div>
      </LazySection>
    </footer>
  );
}
