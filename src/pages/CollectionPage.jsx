import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { productCategories } from '../data/catalog';
import { serviceMeta } from '../data/services';
import { saveTopic } from '../lib/utils';

export default function CollectionPage({ kind }) {
  const product = kind === 'products';
  const title = product ? 'Products' : 'Services';
  const lead = product
    ? 'Xerox printers, genuine toners and printing equipment for offices of every size.'
    : 'Practical services that support how your office works every day.';
  const items = product
    ? Object.entries(productCategories).map(([slug, category]) => ({
        title: category.title,
        text: category.lead,
        image: category.items[0]?.image,
        imageAlt: category.items[0]?.imageAlt || category.title,
        to: `/products/${slug}`,
        contactTopic: category.topic,
      }))
    : Object.entries(serviceMeta).map(([slug, service]) => ({
        title: service.title,
        text: service.description,
        image: service.image,
        imageAlt: service.imageAlt || service.title,
        to: `/services/${slug}`,
        contactTopic: service.topic,
      }));

  return (
    <main id="main">
      <Seo title={title} description={lead} path={product ? '/products' : '/services'} />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap">
          <div className="news-list collection-list">
            {items.map((item) => (
              <article className="news-row" key={item.to}>
                <Link className="news-image" to={item.to} aria-label={`Explore ${item.title}`}>
                  <img src={item.image} alt={item.imageAlt} width="640" height="480" loading="lazy" decoding="async" />
                </Link>
                <div className="news-copy">
                  <p className="news-category">{product ? 'Product range' : 'XRX service'}</p>
                  <h2><Link to={item.to}>{item.title}</Link></h2>
                  <p>{item.text}</p>
                  <div className="news-meta">
                    <span>{product ? 'Products' : 'Services'}</span>
                    <div className="row-actions">
                      <Link to={item.to}>Explore <ArrowRight size={14} aria-hidden="true" /></Link>
                      <Link to="/contact" onClick={() => saveTopic(item.contactTopic)}>
                        {product ? 'Request a quote' : 'Ask about this service'}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </LazySection>
    </main>
  );
}
