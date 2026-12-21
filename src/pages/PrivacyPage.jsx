import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { EMAIL, OFFICE_ADDRESS } from '../lib/utils';
import CmsBody, { useCmsHero } from '../components/CmsContent';

export default function PrivacyPage() {
  const { title, lead } = useCmsHero(
    'privacy',
    'Privacy Policy',
    'Summary of how we handle enquiry and support data collected on this site.',
  );
  return (
    <main id="main">
      <Seo title={title} description={lead} path="/privacy" />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <CmsBody
            slug="privacy"
            fallback={
              <>
                <p className="sub">
                  XRX Technologies Limited ({OFFICE_ADDRESS}) collects the information you provide through enquiry and support forms so we can respond to your request.
                </p>
                <p className="sub">
                  We do not sell personal data. Messages may be processed by our form provider when a form endpoint is configured. For questions about this policy, email{' '}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
                <p className="sub">This page is a concise placeholder pending a full legal review by XRX.</p>
              </>
            }
          />
        </div>
      </LazySection>
    </main>
  );
}
