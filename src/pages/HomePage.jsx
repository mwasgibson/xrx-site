import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LazySection from '../components/LazySection';
import Seo from '../components/Seo';
import Card from '../components/Card';
import { saveTopic, whatsappUrl } from '../lib/utils';
import { partnerLogos, testimonials } from '../data/catalog';

function HeroImage() {
  return (
    <div className="hero-art" aria-hidden="true">
      <img
        src="/images/products/xerox-cq-8900.jpg"
        alt=""
        width="720"
        height="610"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="main">
      <Seo
        title="Xerox Printers, Supplies & IT Support in Nairobi"
        description="XRX Technologies supplies Xerox printers, genuine toners, document solutions and IT support from Westlands, Nairobi."
        path="/"
      />

      <section className="hero">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 'clamp(28px,4vw,56px)', alignItems: 'center', padding: '72px 0 64px' }}>
          <div className="hero-copy">
            <p className="eyebrow">
              <span>XRX Technologies</span> · Westlands, Nairobi
            </p>
            <h1>
              Smart office solutions. <em>Focused expertise.</em>
            </h1>
            <p className="lead">
              Xerox printers and multifunction devices, genuine supplies, document management and IT support for organisations across Kenya.
            </p>
            <div className="cta">
              <Link className="btn" to="/contact" onClick={() => saveTopic('Request a quote')}>
                Request a quote
              </Link>
              <a className="btn ghost" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </div>
          </div>
          <HeroImage />
        </div>
      </section>

      <LazySection>
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">What we supply</p>
            <h2>Products & services</h2>
            <p className="sub">
              From office printers and genuine Xerox toner to document workflows and managed IT — one partner for the full stack.
            </p>
            <div className="grid feature-grid">
              <Card
                title="Xerox printers & MFPs"
                text="Colour and mono multifunction devices for workgroups and departments. Model list and photography pending final client pack."
                to="/products/printers"
                link="Browse printers"
              />
              <Card
                title="Genuine toners & supplies"
                text="Original Xerox consumables matched to your machine model, with guidance on correct part numbers."
                to="/products/toners"
                link="Toner & supplies"
              />
              <Card
                title="Document solutions"
                text="DocuShare Go, e-signature and scanning workflows that reduce paper and speed approvals."
                to="/services"
                link="View services"
              />
              <Card
                title="IT support"
                text="Managed support for the systems that keep your office running — from print queues to endpoints."
                to="/services/it-support"
                link="IT services"
              />
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection>
        <section className="band">
          <div className="wrap">
            <p className="eyebrow section-eyebrow" style={{ color: '#c8ced1' }}>
              <span style={{ color: 'var(--or)' }}>Why XRX</span>
            </p>
            <h2>Local presence. Vendor depth.</h2>
            <p className="lead">
              Based in Westlands with direct access to Xerox channels and a practical approach to quotes, installs and ongoing support.
            </p>
            <div className="cta" style={{ marginTop: 28 }}>
              <Link className="btn" to="/about">
                About XRX <ArrowRight size={18} />
              </Link>
              <Link className="btn ghost" to="/support" style={{ color: 'var(--on-dk)', borderColor: '#777' }}>
                Customer support
              </Link>
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection>
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">Partners</p>
            <h2>Technology we work with</h2>
            <p className="sub">Representative partner marks — final logo set pending confirmation.</p>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 16 }}>
              {(partnerLogos || []).slice(0, 8).map(([name]) => (
                <div key={name} className="partner-badge" style={{ padding: 16, textAlign: 'center' }}>
                  <b>{name}</b>
                </div>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection>
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">What clients say</p>
            <h2>Testimonials</h2>
            <p className="sub">Placeholder quotes until XRX supplies approved client feedback.</p>
            <div className="grid">
              {(testimonials || []).slice(0, 3).map((t) => (
                <blockquote key={t.who} className="quote-card">
                  <p>“{t.quote}”</p>
                  <div className="who">{t.who}</div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
