import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Carousel } from '../components/Carousel';
import LazySection from '../components/LazySection';
import Seo from '../components/Seo';
import { saveTopic, whatsappUrl } from '../lib/utils';
import { partnerLogos, testimonials } from '../data/catalog';

function HeroImage() {
  return (
    <div className="hero-art">
      <img
        src="/images/products/altalink-b8100-bg2.jpg"
        alt="Xerox AltaLink multifunction printer in an office"
        width="720"
        height="610"
        fetchPriority="high"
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
        <div className="wrap hero-layout">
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

      <LazySection as="div">
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">What we supply</p>
            <h2>Products & services</h2>
            <p className="sub">
              From office printers and genuine Xerox toner to document workflows and managed IT — one partner for the full stack.
            </p>
            <div className="home-carousel">
              <Carousel
                responsive
                label="Featured XRX products and services"
              />
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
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
              <Link className="btn ghost" to="/support">
                Customer support
              </Link>
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">Partners</p>
            <h2>Technology we work with</h2>
            <p className="sub">Representative partner marks — final logo set pending confirmation.</p>
            <div className="marquee partner-marquee" aria-label="Technology partner logos">
              <div className="marquee-track">
                {[false, true].map((duplicate) => (
                  <ul className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                    {partnerLogos.map(([name, src]) => (
                      <li className="partner-logo" key={name}>
                        <img
                          src={src}
                          alt={duplicate ? '' : name}
                          loading="lazy"
                          decoding="async"
                          width="160"
                          height="72"
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section>
          <div className="wrap">
            <p className="eyebrow section-eyebrow">What clients say</p>
            <h2>Testimonials</h2>
            <p className="sub">Placeholder quotes until XRX supplies approved client feedback.</p>
            <div className="marquee testimonial-marquee" aria-label="Client testimonials">
              <div className="marquee-track">
                {[false, true].map((duplicate) => (
                  <div className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                    {testimonials.slice(0, 3).map((testimonial) => (
                      <blockquote key={testimonial.who} className="testimonial-item">
                        <p>“{testimonial.quote}”</p>
                        <div className="who">{testimonial.who}</div>
                      </blockquote>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="band quote-cta-band">
          <div className="wrap band-layout">
            <div>
              <h2>Need pricing or a device recommendation?</h2>
              <p>
                Share your print volume, machine model or document workflow challenge and our team will prepare a tailored quote.
              </p>
            </div>
            <Link className="btn" to="/contact" onClick={() => saveTopic('Request a quote')}>
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
