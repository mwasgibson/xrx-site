import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { useContent } from '../context/ContentProvider';
import { useCmsHero } from "../components/CmsContent";
import { useCopy } from "../lib/copy";
import { withBase } from '../lib/base';

const PAGE_SIZE = 3;

export default function NewsPage() {
  const { newsArticles } = useContent();
  const t = useCopy();
  const hero = useCmsHero(
    "news",
    "News & Insights",
    "Updates and practical guidance on print, document management and IT from XRX Technologies.",
  );
  const [searchParams] = useSearchParams();
  const pageCount = Math.max(1, Math.ceil(newsArticles.length / PAGE_SIZE));
  const requestedPage = Number(searchParams.get("page")) || 1;
  const page = Math.min(pageCount, Math.max(1, Math.floor(requestedPage)));
  const pageArticles = newsArticles.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <main id="main">
      <Seo
        title={hero.title}
        description={hero.lead}
        path="/news"
      />
      <PageHero title={hero.title} lead={hero.lead} />
      <LazySection>
        <div className="wrap">
          <div className="news-list">
            {pageArticles.map((article) => (
              <article className="news-row" key={article.slug}>
                <a
                  className="news-image"
                  href={articleUrl(article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${article.title}`}
                >
                  <img
                    src={withBase(article.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="480"
                    height="420"
                  />
                </a>
                <div className="news-copy">
                  <p className="news-category">{article.category}</p>
                  <h2>
                    <a
                      href={articleUrl(article)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p>{article.summary}</p>
                  <div className="news-meta">
                    <time dateTime={article.date}>
                      {new Date(`${article.date}T00:00:00`).toLocaleDateString(
                        "en-KE",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </time>
                    <a
                      href={articleUrl(article)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("copy.news.read_article", "Read article")}{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <nav className="news-pagination" aria-label="News pages">
            {Array.from({ length: pageCount }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <Link
                  key={pageNumber}
                  className={pageNumber === page ? "current" : ""}
                  to={pageNumber === 1 ? "/news" : `/news?page=${pageNumber}`}
                  aria-current={pageNumber === page ? "page" : undefined}
                >
                  {pageNumber}
                </Link>
              );
            })}
            {page < pageCount ? (
              <Link className="next" to={`/news?page=${page + 1}`}>
                {t("copy.news.next", "Next")}{" "}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </div>
      </LazySection>
    </main>
  );
}

function articleUrl(article) {
  const [year, month, day] = article.date.split("-");
  return `https://www.xrxtechnologies.co.ke/${year}/${month}/${day}/${article.slug}/`;
}
