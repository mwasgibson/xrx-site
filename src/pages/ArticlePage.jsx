import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import NotFoundPage from "./NotFoundPage";
import { useContent } from '../context/ContentProvider';
import { useCopy } from "../lib/copy";
import { withBase } from '../lib/base';

const SITE = "https://www.xrxtechnologies.co.ke";

export default function ArticlePage() {
  const { newsArticles } = useContent();
  const { year, month, day, slug } = useParams();
  const t = useCopy();
  const article = newsArticles.find(
    (a) => a.slug === slug && a.date === `${year}-${month}-${day}`,
  );

  if (!article) return <NotFoundPage />;

  // a -copy export of another article points its canonical at the original
  const original = article.canonicalOf
    ? newsArticles.find((a) => a.slug === article.canonicalOf)
    : null;
  const canonicalPath = original
    ? `/${original.date.replaceAll("-", "/")}/${original.slug}`
    : undefined;

  return (
    <main id="main">
      <Seo
        title={article.seoTitle || article.title}
        plainTitle
        ogType="article"
        description={article.summary}
        path={`/${year}/${month}/${day}/${slug}`}
        canonicalPath={canonicalPath}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          mainEntityOfPage: `${SITE}/${year}/${month}/${day}/${slug}/`,
          headline: article.title,
          description: article.summary,
          datePublished: article.date,
          dateModified: article.date,
          image: `${SITE}${article.image}`,
          author: { "@type": "Organization", name: "XRX Technologies" },
          publisher: {
            "@type": "Organization",
            name: "XRX Technologies",
            logo: {
              "@type": "ImageObject",
              url: `${SITE}/images/xrx-logo.png`,
            },
          },
        }}
      />
      <PageHero title={article.title} lead={article.category} />
      <LazySection>
        <div className="wrap">
          <article className="news-row">
            <div className="news-image">
              <img
                src={withBase(article.image)}
                alt={article.title}
                width="480"
                height="420"
                decoding="async"
              />
            </div>
            <div className="news-copy">
              <p className="news-category">{article.category}</p>
              <p>{article.summary}</p>
              <div className="news-meta">
                <time dateTime={article.date}>
                  {new Date(`${article.date}T00:00:00`).toLocaleDateString(
                    "en-KE",
                    { day: "numeric", month: "long", year: "numeric" },
                  )}
                </time>
                <Link to="/news">
                  {t('copy.article.back_to_news', 'Back to news')}{" "}
                  <ArrowLeft size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </LazySection>
    </main>
  );
}
