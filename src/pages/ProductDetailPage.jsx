import { Link, useParams } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { useContent } from '../context/ContentProvider';
import { useCopy } from '../lib/copy';
import { saveTopic } from '../lib/utils';
import { withBase } from '../lib/base';

export default function ProductDetailPage() {
  const { productCategories } = useContent();
  const { category, slug } = useParams();
  const t = useCopy();
  const cat = productCategories[category];
  const item = cat?.items?.find((p) => p.slug === slug);

  if (!item) {
    return (
      <main id="main">
        <PageHero
          title={t('copy.product_detail.not_found_title', 'Product not found')}
          lead={t(
            'copy.product_detail.not_found_lead',
            'This product entry is not available.',
          )}
        />
        <LazySection>
          <div className="wrap">
            <Link className="btn" to="/products">
              {t('copy.product_detail.back_to_products', 'Back to products')}
            </Link>
          </div>
        </LazySection>
      </main>
    );
  }

  return (
    <main id="main">
      <Seo title={item.name} description={item.summary} path={`/products/${category}/${slug}`} noIndex={/sample|placeholder/i.test(`${item.name} ${item.partNumber || ''}`)} />
      <PageHero title={item.name}  />
      <LazySection>
        <div className="wrap product-detail-row news-row">
          <div className="news-image product-detail-media">
            <img
              className="product-detail-image"
              src={withBase(item.image)}
              alt={item.imageAlt || item.name}
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="news-copy">
            <p className="news-category">{item.partNumber}</p>
            <h2>{t('copy.product_detail.specifications_heading', 'Specifications')}</h2>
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
                {t('copy.product_detail.request_a_quote', 'Request a quote')}
              </Link>
              <Link className="btn ghost" to={`/products/${category}`}>
                {t('copy.product_detail.back_to_category', 'Back to category')}
              </Link>
            </div>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
