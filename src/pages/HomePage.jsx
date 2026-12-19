import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Carousel } from "../components/Carousel";
import LazySection from "../components/LazySection";
import { localBusinessLd } from "../lib/seo";
import Seo from "../components/Seo";
import { saveTopic, whatsappUrl } from "../lib/utils";
import { testimonials } from "../data/catalog";
import PartnerMarquee from "../components/PartnerMarquee";
import MarqueeControls from "../components/MarqueeControls";
import FloatingBubbles from "../components/FloatingBubbles";

function HeroImage() {
  return (
    <div className="hero-art">
      <img
        src="/images/products/altalink-b8100-bg2.jpg"
        alt="Xerox AltaLink multifunction printer in an office"
        width="720"
        height="610"
        fetchpriority="high"
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="main">
      <Seo
        title="Xerox Printers & IT Support in Nairobi | XRX Technologies"
        description="XRX Technologies supplies Xerox printers, genuine toners, document solutions and IT support from Westlands, Nairobi."
        path="/"
        jsonLd={localBusinessLd}
      />

      <section className="hero">
        <FloatingBubbles />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <h1>
              Smart office solutions. <em>Focused expertise.</em>
            </h1>
            <br />
            <div className="cta">
              <Link
                className="btn"
                to="/contact"
                onClick={() => saveTopic("Request a quote")}
              >
                Request a quote
              </Link>
              <a
                className="btn ghost"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
          </div>
          <HeroImage />
        </div>
      </section>

      <LazySection as="div">
        <section className="pre-band-fade">
          <div className="wrap">
            <h2>Products & services</h2>
            <p className="sub">
              From office printers and genuine Xerox toner to document workflows
              and managed IT — one partner for the full stack.
            </p>
            <div className="home-carousel">
              <Carousel responsive label="Featured XRX products and services" />
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="band band-blend">
          <div className="wrap">
            <h2>Local presence. Vendor depth.</h2>
            <p className="lead">
              Based in Westlands with direct access to Xerox channels and a
              practical approach to quotes, installs and ongoing support.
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
        <section className="post-band-fade">
          <div className="wrap">
            <h2>Technology we work with</h2>
            <p className="sub">
              Representative partner marks — final logo set pending
              confirmation.
            </p>
            <PartnerMarquee />
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section>
          <div className="wrap">
            <h2>Testimonials</h2>
            <p className="sub">
              Placeholder quotes until XRX supplies approved client feedback.
            </p>
            <MarqueeControls label="Client testimonials" period={92}>
              <div className="marquee testimonial-marquee">
                <div className="marquee-track">
                  {[false, true].map((duplicate) => (
                    <div
                      className="marquee-group"
                      key={String(duplicate)}
                      aria-hidden={duplicate || undefined}
                    >
                      {testimonials.slice(0, 3).map((testimonial) => (
                        <blockquote
                          key={testimonial.who}
                          className="testimonial-item"
                        >
                          <p>“{testimonial.quote}”</p>
                          <div className="who">{testimonial.who}</div>
                        </blockquote>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </MarqueeControls>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="band quote-cta-band">
          <div className="wrap band-layout">
            <div>
              <h2>Need pricing or a device recommendation?</h2>
              <p>
                Share your print volume, machine model or document workflow
                challenge and our team will prepare a tailored quote.
              </p>
            </div>
            <Link
              className="btn"
              to="/contact"
              onClick={() => saveTopic("Request a quote")}
            >
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
