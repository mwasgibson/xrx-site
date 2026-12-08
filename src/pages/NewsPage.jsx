import { Link } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { newsArticles } from '../data/articles';

export default function NewsPage() {
  return (
    <main id="main">
      <Seo
        title="News & Insights"
        description="Updates and practical guidance on print, document management and IT from XRX Technologies."
        path="/news"
      />
      <PageHero title="News & insights" lead="Articles and practical notes for teams running office print and document systems." />
      <LazySection>
        <div className="wrap">
          <div className="news-list">
            {(newsArticles || []).map((article) => (
              <article className="news-row" key={article.slug}>
                <a className="news-image" href={`#${article.slug}`}>
                  <img src={article.image} alt="" loading="lazy" width="480" height="420" />
                </a>
                <div className="news-copy">
                  <p className="news-category">{article.category}</p>
                  <h2 id={article.slug}>
                    <span>{article.title}</span>
                  </h2>
                  <p>{article.summary}</p>
                  <div className="news-meta">
                    <time dateTime={article.date}>{article.date}</time>
                    <Link to="/contact">Talk to XRX</Link>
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
