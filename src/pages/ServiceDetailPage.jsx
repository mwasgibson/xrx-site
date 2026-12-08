import { Link, useParams, Navigate } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { serviceDetails, serviceMeta } from '../data/services';
import { saveTopic } from '../lib/utils';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const paragraphs = serviceDetails[slug];
  const meta = serviceMeta[slug];
  if (!paragraphs || !meta) {
    return <Navigate to="/services" replace />;
  }
  return (
    <main id="main">
      <Seo title={meta.title} description={meta.description} path={`/services/${slug}`} />
      <PageHero title={meta.title} lead="Practical services for your workplace." />
      <LazySection>
        <div className="wrap prose">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p style={{ marginTop: 28 }}>
            <Link className="btn" to="/contact" onClick={() => saveTopic(meta.topic)}>
              Ask about {meta.title}
            </Link>
          </p>
        </div>
      </LazySection>
    </main>
  );
}
