import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Carousel } from "../components/Carousel";
import LazySection from "../components/LazySection";
import { localBusinessLd } from "../lib/seo";
import Seo from "../components/Seo";
import { saveTopic, whatsappUrl } from "../lib/utils";
import { useContent } from '../context/ContentProvider';
import { useCmsHero } from "../components/CmsContent";
import { useCopy } from "../lib/copy";
import PartnerMarquee from "../components/PartnerMarquee";
import MarqueeControls from "../components/MarqueeControls";
import FloatingBubbles from "../components/FloatingBubbles";
import { withBase } from '../lib/base';

function HeroImage() {
  return (
    <div className="hero-art">
      <img
        src={withBase("/images/products/altalink-b8100-bg2.jpg")}
        alt="Xerox AltaLink multifunction printer in an office"
        width="720"
        height="610"
        fetchpriority="high"
      />
    </div>
  );
}

export default function HomePage() {
  const { testimonials } = useContent();
  const t = useCopy();
  const hero = useCmsHero(
    "home",
    "Xerox Printers & IT Support in Nairobi | XRX Technologies",
    "XRX Technologies supplies Xerox printers, genuine toners, document solutions and IT support from Westlands, Nairobi.",
  );
  return (
    <main id="main">
      <Seo
        title={hero.title}
        description={hero.lead}
        path="/"
        jsonLd={localBusinessLd}
      />

      <section className="hero">
        <FloatingBubbles />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <h1>
              {t("copy.home.hero_title", "Smart office solutions.")}{" "}
              <em>{t("copy.home.hero_title_accent", "Focused expertise.")}</em>
            </h1>
            <br />
            <div className="cta">
              <Link
                className="btn"
                to="/contact"
                onClick={() => saveTopic("Request a quote")}
              >
                {t("copy.home.hero_request_quote_btn", "Request a quote")}
              </Link>
              <a
                className="btn ghost"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("copy.home.hero_whatsapp_btn", "WhatsApp us")}
              </a>
            </div>
          </div>
          <HeroImage />
        </div>
      </section>

      <LazySection as="div">
        <section className="pre-band-fade">
          <div className="wrap">
            <h2>{t("copy.home.products_heading", "Products & services")}</h2>
            <p className="sub">
              {t(
                "copy.home.products_sub",
                "From office printers and genuine Xerox toner to document workflows and managed IT — one partner for the full stack.",
              )}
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
            <h2>{t("copy.home.local_heading", "Local presence. Vendor depth.")}</h2>
            <p className="lead">
              {t(
                "copy.home.local_lead",
                "Based in Westlands with direct access to Xerox channels and a practical approach to quotes, installs and ongoing support.",
              )}
            </p>
            <div className="cta" style={{ marginTop: 28 }}>
              <Link className="btn" to="/about">
                {t("copy.home.local_about_btn", "About XRX")}{" "}
                <ArrowRight size={18} />
              </Link>
              <Link className="btn ghost" to="/support">
                {t("copy.home.local_support_btn", "Customer support")}
              </Link>
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="post-band-fade">
          <div className="wrap">
            <h2>{t("copy.home.tech_heading", "Technology we work with")}</h2>
            <p className="sub">
              {t(
                "copy.home.tech_sub",
                "Representative partner marks — final logo set pending confirmation.",
              )}
            </p>
            <PartnerMarquee />
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section>
          <div className="wrap">
            <h2>{t("copy.home.testimonials_heading", "Testimonials")}</h2>
            <p className="sub">
              {t(
                "copy.home.testimonials_sub",
                "Placeholder quotes until XRX supplies approved client feedback.",
              )}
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
              <h2>
                {t(
                  "copy.home.quote_cta_heading",
                  "Need pricing or a device recommendation?",
                )}
              </h2>
              <p>
                {t(
                  "copy.home.quote_cta_body",
                  "Share your print volume, machine model or document workflow challenge and our team will prepare a tailored quote.",
                )}
              </p>
            </div>
            <Link
              className="btn"
              to="/contact"
              onClick={() => saveTopic("Request a quote")}
            >
              {t("copy.home.quote_cta_btn", "Request a quote")}{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
