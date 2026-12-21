import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import CmsBody, { useCmsHero } from '../components/CmsContent';
import { useCopy } from '../lib/copy';

export default function CookiesPage({ consent, onUpdateConsent }) {
  const t = useCopy();
  const { title, lead } = useCmsHero(
    'cookies',
    'Cookie Policy',
    'We use limited storage to remember cookie preference and improve the site experience.',
  );
  return (
    <main id="main">
      <Seo title={title} description={lead} path="/cookies" />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <CmsBody
            slug="cookies"
            fallback={
              <p className="sub">
                Essential storage remembers whether you accepted or declined non-essential cookies. Analytics or marketing cookies are only used if you opt in and they are later configured.
              </p>
            }
          />
          <p className="sub">
            {t('copy.cookies.current_preference_label', 'Current preference: ')}<strong>{consent || t('copy.cookies.preference_not_set', 'not set')}</strong>
          </p>
          <div className="cta">
            <button type="button" className="btn" onClick={() => onUpdateConsent?.('accepted')}>
              {t('copy.cookies.cta_accept', 'Accept')}
            </button>
            <button type="button" className="btn ghost" onClick={() => onUpdateConsent?.('declined')}>
              {t('copy.cookies.cta_decline', 'Decline non-essential')}
            </button>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
