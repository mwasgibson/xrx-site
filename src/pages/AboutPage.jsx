import { Link } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { BUSINESS_HOURS, OFFICE_ADDRESS, saveTopic } from '../lib/utils';
import { milestones, partners, teamMembers } from '../data/catalog';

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
      <LazySection as="div">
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
              <li><b>Office</b>{OFFICE_ADDRESS}</li>
              <li><b>Hours</b>{BUSINESS_HOURS}</li>
              <li><b>Focus</b>Xerox print, genuine supplies, document solutions, IT support</li>
              <li><b>Approach</b>Quote-led catalogue, clear model guidance, local support</li>
            </ul>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>Our journey & focus areas</h2>
            <p className="sub">Current focus areas are listed below. Historical milestones will be confirmed with XRX.</p>
            <div className="story-list">
              {milestones.map(([title, text]) => (
                <article className="story-row" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>Our team</h2>
            <p className="sub">Team roles and profiles are placeholders pending approved details from XRX.</p>
            <div className="story-list">
              {teamMembers.map(([role, bio]) => (
                <article className="story-row" key={role}>
                  <h3>{role}</h3>
                  <p>{bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>Certifications & partnerships</h2>
            <p className="sub">Partner roles and certification details are pending confirmation from XRX.</p>
            <ul className="partner-text-list">
              {partners.map(([name, role]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
