import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { saveTopic } from '../lib/utils';
import { useContent } from '../context/ContentProvider';
import { useCmsHero } from '../components/CmsContent';
import { useCopy } from '../lib/copy';
import { withBase } from '../lib/base';

const PAGE_SIZE = 3;

export default function CollectionPage({ kind }) {
  const { productCategories, serviceMeta } = useContent();
  const [searchParams] = useSearchParams();
  const product = kind === 'products';
  const area = product ? 'products' : 'services';
  const t = useCopy();
  const hero = useCmsHero(
    product ? 'products' : 'services',
    product ? 'Products' : 'Services',
    product
      ? 'Xerox printers, genuine toners and printing equipment for offices of every size.'
      : 'Practical services that support how your office works every day.',
  );
  const title = hero.title;
  const lead = hero.lead;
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
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const requestedPage = Number(searchParams.get("page")) || 1;
  const page = Math.min(pageCount, Math.max(1, Math.floor(requestedPage)));
  const pageItems = items.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const basePath = product ? '/products' : '/services';

  return (
    <main id="main">
      <Seo title={title} description={lead} path={basePath} />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap">
          <div className="news-list collection-list">
            {pageItems.map((item) => (
              <article className="news-row" key={item.to}>
                <Link className="news-image" to={item.to} aria-label={`Explore ${item.title}`}>
                  <img src={withBase(item.image)} alt={item.imageAlt} width="640" height="480" loading="lazy" decoding="async" />
                </Link>
                <div className="news-copy">
                  <p className="news-category">{t(`copy.${area}.category_label`, product ? 'Product range' : 'XRX service')}</p>
                  <h2><Link to={item.to}>{item.title}</Link></h2>
                  <p>{item.text}</p>
                  <div className="news-meta">
                    <span>{t(`copy.${area}.meta_label`, product ? 'Products' : 'Services')}</span>
                    <div className="row-actions">
                      <Link to={item.to}>{t(`copy.${area}.explore`, 'Explore')} <ArrowRight size={14} aria-hidden="true" /></Link>
                      <Link to="/contact" onClick={() => saveTopic(item.contactTopic)}>
                        {t(`copy.${area}.request_quote`, product ? 'Request a quote' : 'Ask about this service')}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {pageCount > 1 ? (
            <nav className="news-pagination" aria-label={`${title} pages`}>
              {Array.from({ length: pageCount }, (_, index) => {
                const pageNumber = index + 1;
                return (
                  <Link
                    key={pageNumber}
                    className={pageNumber === page ? 'current' : ''}
                    to={pageNumber === 1 ? basePath : `${basePath}?page=${pageNumber}`}
                    aria-current={pageNumber === page ? 'page' : undefined}
                  >
                    {pageNumber}
                  </Link>
                );
              })}
              {page < pageCount ? (
                <Link className="next" to={`${basePath}?page=${page + 1}`}>
                  {t(`copy.${area}.next`, 'Next')} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </LazySection>
    </main>
  );
}
