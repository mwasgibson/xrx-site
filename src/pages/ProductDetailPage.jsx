import { Link, useParams } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { productCategories } from '../data/catalog';
import { saveTopic } from '../lib/utils';

export default function ProductDetailPage() {
  const { category, slug } = useParams();
  const cat = productCategories[category];
  const item = cat?.items?.find((p) => p.slug === slug);

  if (!item) {
    return (
      <main id="main">
        <PageHero title="Product not found" lead="This product entry is not available." />
        <LazySection>
          <div className="wrap">
            <Link className="btn" to="/products">
              Back to products
            </Link>
          </div>
        </LazySection>
      </main>
    );
  }

  return (
    <main id="main">
      <Seo title={item.name} description={item.summary} path={`/products/${category}/${slug}`} noIndex={/sample|placeholder/i.test(`${item.name} ${item.partNumber || ''}`)} />
      <PageHero title={item.name} lead={item.summary} />
      <LazySection>
        <div className="wrap product-detail-row news-row">
          <div className="news-image product-detail-media">
            <img
              className="product-detail-image"
              src={item.image}
              alt={item.imageAlt || item.name}
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="news-copy">
            <p className="news-category">{item.partNumber}</p>
            <h2>Specifications</h2>
            <ul className="facts">
              {(item.specs || []).map(([label, value]) => (
                <li key={label}>
                  <b>{label}</b>
                  {value}
                </li>
              ))}
            </ul>
            <div className="cta product-detail-actions">
              <Link className="btn" to="/contact" onClick={() => saveTopic(cat.topic)}>
                Request a quote
              </Link>
              <Link className="btn ghost" to={`/products/${category}`}>
                Back to category
              </Link>
            </div>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
