import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { EMAIL } from '../lib/utils';
import CmsBody, { useCmsHero } from '../components/CmsContent';

export default function TermsPage() {
  const { title, lead } = useCmsHero(
    'terms',
    'Terms & Conditions',
    'Basic terms for use of this website and online enquiries.',
  );
  return (
    <main id="main">
      <Seo title={title} description={lead} path="/terms" />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <CmsBody
            slug="terms"
            fallback={
              <>
                <p className="sub">
                  Content on this site is provided for general information. Product details, pricing and availability are confirmed only after a formal quote.
                </p>
                <p className="sub">
                  Submitting an enquiry does not create a contract. Quotes, warranties and service terms are agreed separately in writing.
                </p>
                <p className="sub">
                  For questions, contact <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Full commercial terms pending XRX legal review.
                </p>
              </>
            }
          />
        </div>
      </LazySection>
    </main>
  );
}
