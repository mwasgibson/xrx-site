import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { productCategories } from "../data/catalog";
import { saveTopic } from "../lib/utils";

export default function ProductCategoryPage() {
  const { category } = useParams();
  const data = productCategories[category];

  if (!data) {
    return (
      <main id="main">
        <PageHero
          title="Category not found"
          lead="That product category is not available yet."
        />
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
      <Seo
        title={data.title}
        description={data.lead}
        path={`/products/${category}`}
      />
      <PageHero title={data.title} />
      <LazySection>
        <div className="wrap">
          <div className="news-list collection-list">
            {data.items.map((item) => (
              <article className="news-row" key={item.slug}>
                <Link
                  className="news-image"
                  to={`/products/${category}/${item.slug}`}
                  aria-label={`View specifications for ${item.name}`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    width="640"
                    height="480"
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <div className="news-copy">
                  <p className="news-category">{data.title}</p>
                  <h2>
                    <Link to={`/products/${category}/${item.slug}`}>
                      {item.name}
                    </Link>
                  </h2>
                  <p>{item.summary}</p>
                  <div className="news-meta">
                    <span>{item.partNumber}</span>
                    <div className="row-actions">
                      <Link to={`/products/${category}/${item.slug}`}>
                        View specs <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      <Link to="/contact" onClick={() => saveTopic(data.topic)}>
                        Request a quote
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="cta" style={{ marginTop: 32 }}>
            <Link
              className="btn"
              to="/contact"
              onClick={() => saveTopic(data.topic)}
            >
              Request a quote
            </Link>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
