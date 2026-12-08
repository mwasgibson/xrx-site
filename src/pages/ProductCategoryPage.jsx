import { Link, useParams } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { productCategories } from '../data/catalog';
import { saveTopic } from '../lib/utils';

export default function ProductCategoryPage() {
  const { category } = useParams();
  const data = productCategories[category];

  if (!data) {
    return (
      <main id="main">
        <PageHero title="Category not found" lead="That product category is not available yet." />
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
      <Seo title={data.title} description={data.lead} path={`/products/${category}`} />
      <PageHero title={data.title} lead={data.lead} />
      <LazySection>
        <div className="wrap">
          <div className="grid">
            {data.items.map((item) => (
              <article className="card" key={item.slug}>
                <h3 className="card-title">{item.name}</h3>
                <p>{item.summary}</p>
                <Link className="go" to={`/products/${category}/${item.slug}`}>
                  View details
                </Link>
              </article>
            ))}
          </div>
          <div className="cta" style={{ marginTop: 32 }}>
            <Link className="btn" to="/contact" onClick={() => saveTopic(data.topic)}>
              Request a quote
            </Link>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
