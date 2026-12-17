import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { serviceDetails, serviceMeta } from "../data/services";
import { EMAIL, saveTopic } from "../lib/utils";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const paragraphs = serviceDetails[slug];
  const meta = serviceMeta[slug];
  if (!paragraphs || !meta) {
    return <Navigate to="/services" replace />;
  }
  return (
    <main id="main">
      <Seo
        title={meta.title}
        description={meta.description}
        path={`/services/${slug}`}
      />
      <PageHero
        title={meta.title}
        lead="Practical services for your workplace."
      />
      <LazySection>
        <div className="wrap">
          <article className="news-row service-detail-row">
            <div className="news-image product-detail-media">
              <img
                src={meta.image}
                alt={meta.imageAlt || meta.title}
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="news-copy">
              <p className="news-category">XRX service</p>
              <h2>{meta.title}</h2>
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <div className="news-meta">
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${meta.title}`)}&body=${encodeURIComponent(`Hello XRX Technologies Team,\n\nI would like to ask about ${meta.title}.\n\n`)}`}
                >
                  Talk to our team
                </a>
                <Link to="/contact" onClick={() => saveTopic(meta.topic)}>
                  Ask about {meta.title}{" "}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </LazySection>
    </main>
  );
}
