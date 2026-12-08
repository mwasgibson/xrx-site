import { Link } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { BUSINESS_HOURS, OFFICE_ADDRESS, saveTopic } from '../lib/utils';

export default function AboutPage() {
  return (
    <main id="main">
      <Seo
        title="About XRX Technologies"
        description="XRX Technologies is a Nairobi-based supplier of Xerox printers, document solutions and IT support."
        path="/about"
      />
      <PageHero
        title="About XRX Technologies"
        lead="Smart solutions and focused expertise for organisations that need reliable print, document and IT infrastructure."
      />
      <LazySection>
        <section>
          <div className="wrap about">
            <div>
              <h2>Who we are</h2>
              <p className="sub">
                XRX Technologies Limited supplies Xerox office equipment, genuine supplies, document management tools and related IT services from Centenary House, Westlands.
              </p>
              <p className="sub">
                We help teams choose the right devices, keep consumables stocked, and put practical workflows around scanning, signing and storage.
              </p>
              <div className="cta">
                <Link className="btn" to="/contact" onClick={() => saveTopic('Request a quote')}>
                  Request a quote
                </Link>
                <Link className="btn ghost" to="/careers">
                  Careers
                </Link>
              </div>
            </div>
            <ul className="facts">
              <li>
                <b>Office</b>
                {OFFICE_ADDRESS}
              </li>
              <li>
                <b>Hours</b>
                {BUSINESS_HOURS}
              </li>
              <li>
                <b>Focus</b>
                Xerox print, genuine supplies, document solutions, IT support
              </li>
              <li>
                <b>Approach</b>
                Quote-led catalogue, clear model guidance, local support
              </li>
            </ul>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
