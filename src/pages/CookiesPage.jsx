import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';

export default function CookiesPage({ consent, onUpdateConsent }) {
  return (
    <main id="main">
      <Seo title="Cookie Policy" description="How cookies and similar storage are used on the XRX Technologies website." path="/cookies" />
      <PageHero title="Cookie Policy" lead="We use limited storage to remember cookie preference and improve the site experience." />
      <LazySection>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <p className="sub">
            Essential storage remembers whether you accepted or declined non-essential cookies. Analytics or marketing cookies are only used if you opt in and they are later configured.
          </p>
          <p className="sub">
            Current preference: <strong>{consent || 'not set'}</strong>
          </p>
          <div className="cta">
            <button type="button" className="btn" onClick={() => onUpdateConsent?.('accepted')}>
              Accept
            </button>
            <button type="button" className="btn ghost" onClick={() => onUpdateConsent?.('declined')}>
              Decline non-essential
            </button>
          </div>
        </div>
      </LazySection>
    </main>
  );
}
