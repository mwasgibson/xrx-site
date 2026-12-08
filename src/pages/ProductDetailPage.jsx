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
      <Seo title={item.name} description={item.summary} path={`/products/${category}/${slug}`} />
      <PageHero title={item.name} lead={item.summary} />
      <LazySection>
        <div className="wrap about">
          <div>
            <img
              src={item.image}
              alt={item.imageAlt || item.name}
              width="640"
              height="480"
              style={{ width: '100%', borderRadius: 14, objectFit: 'cover', background: 'var(--bg2)' }}
            />
          </div>
          <div>
            <p className="sub">{item.partNumber}</p>
            <ul className="facts">
              {(item.specs || []).map(([label, value]) => (
                <li key={label}>
                  <b>{label}</b>
                  {value}
                </li>
              ))}
            </ul>
            <div className="cta" style={{ marginTop: 24 }}>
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
