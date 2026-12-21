import { Link } from "react-router-dom";
import LazySection from "./LazySection";
import FloatingBubbles from "./FloatingBubbles";
import { useContent } from '../context/ContentProvider';
import { useCopy } from '../lib/copy';
import { getContact } from '../lib/liveContent';
import { withBase } from '../lib/base';

export default function Footer() {
  useContent();
  const t = useCopy();
  const { OFFICE_ADDRESS, PHONE_PRIMARY, PHONE_MOBILE, EMAIL } = getContact();
  return (
    <footer>
      <FloatingBubbles seed={2.4} />
      <LazySection as="div" className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo footer-logo" style={{ marginBottom: 12 }}>
              <img
                src={withBase("/images/xrx-logo-dark.png")}
                alt="XRX Technologies — Smart Solutions. Focused Expertise."
                loading="lazy"
                decoding="async"
                width="180"
                height="58"
              />
            </div>
            <p>{t("copy.footer.tagline", "Smart Solutions. Focused Expertise.")}</p>
            <p style={{ marginTop: 10 }}>
              {t(
                "copy.footer.intro",
                "Xerox printers, genuine supplies, document solutions and IT support from Westlands, Nairobi.",
              )}
            </p>
          </div>
          <div>
            <h4>{t("copy.footer.quick_links_heading", "Quick links")}</h4>
            <Link to="/">{t("copy.footer.link_home", "Home")}</Link>
            <Link to="/about">{t("copy.footer.link_about", "About XRX")}</Link>
            <Link to="/careers">{t("copy.footer.link_careers", "Careers")}</Link>
            <Link to="/support">{t("copy.footer.link_support", "Support")}</Link>
            <Link to="/news">{t("copy.footer.link_news", "News & insights")}</Link>
            <Link to="/contact">{t("copy.footer.link_contact", "Contact")}</Link>
          </div>
          <div>
            <h4>{t("copy.footer.products_heading", "Products")}</h4>
            <Link to="/products/printers">{t("copy.footer.link_printers", "Printers & MFPs")}</Link>
            <Link to="/products/toners">{t("copy.footer.link_toners", "Genuine toners")}</Link>
            <Link to="/products/equipment">{t("copy.footer.link_equipment", "Equipment & accessories")}</Link>
            <Link to="/contact">{t("copy.footer.link_quote", "Request a quote")}</Link>
          </div>
          <div>
            <h4>{t("copy.footer.services_heading", "Services")}</h4>
            <Link to="/services/e-signature">{t("copy.footer.link_e_signature", "E-Signature")}</Link>
            <Link to="/services/docushare-go">{t("copy.footer.link_docushare_go", "DocuShare Go")}</Link>
            <Link to="/services/it-support">{t("copy.footer.link_it_support", "IT support")}</Link>
            <Link to="/services/unibind">{t("copy.footer.link_unibind", "UniBind")}</Link>
            <Link to="/services/retail">{t("copy.footer.link_retail", "Retail services")}</Link>
          </div>
          <div>
            <h4>{t("copy.footer.contact_heading", "Contact")}</h4>
            <p>
              {OFFICE_ADDRESS.split(", ").slice(0, 2).join(", ")}
              <br />
              {t("copy.footer.contact_city", "Westlands, Nairobi")}
            </p>
            <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, "")}`}>
              {PHONE_PRIMARY}
            </a>
            <a href={`tel:${PHONE_MOBILE.replace(/\s/g, "")}`}>
              {PHONE_MOBILE}
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="social-links" aria-label="Social media">
            <a
              href="https://www.facebook.com/xrxtechnologies"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <span className="social-glyph social-facebook" aria-hidden="true">
                f
              </span>
            </a>
            <a
              href="https://www.instagram.com/xrxtechnologiesltd?igsi=MTZvem5oNDhkb2N6Yw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg
                className="social-instagram"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="18"
                  cy="6"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/xrx-technologies/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <span className="social-glyph social-linkedin" aria-hidden="true">
                in
              </span>
            </a>
            <a
              href="https://www.tiktok.com/@xrxtechnology?_r=1&_t=ZS-99E8hsvIlLr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.28 6.34 6.34 0 0 0 9.34 21.6a6.34 6.34 0 0 0 6.34-6.34V8.72a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-.85-.15Z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>{t("copy.footer.copyright", "© 2026 XRX Technologies Limited. All rights reserved.")}</span>
          <span className="foot-legal">
            <Link to="/privacy">{t("copy.footer.link_privacy", "Privacy Policy")}</Link>
            <Link to="/terms">{t("copy.footer.link_terms", "Terms & Conditions")}</Link>
            <Link to="/cookies">{t("copy.footer.link_cookies", "Cookie Policy")}</Link>
          </span>
        </div>
      </LazySection>
    </footer>
  );
}
