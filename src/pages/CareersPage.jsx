import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { EMAIL } from "../lib/utils";
import { useCopy } from "../lib/copy";
import CmsBody, { useCmsHero } from "../components/CmsContent";

export default function CareersPage() {
  const t = useCopy();
  const { title, lead } = useCmsHero("careers", "Careers", "Opportunities at XRX Technologies.");
  const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent("Careers at XRX Technologies")}&body=${encodeURIComponent("Hello XRX Technologies,\n\nI would like to enquire about career opportunities at XRX Technologies.\n\n")}`;

  return (
    <main id="main">
      <Seo
        title={title}
        description={lead}
        path="/careers"
      />
      <PageHero title={title} lead={lead} />
      <LazySection as="div">
        <section>
          <div className="wrap prose">
            <h2>{t('copy.careers.heading', 'Ready to Help Change the Way Business are Run?')}</h2>
            <CmsBody
              slug="careers"
              fallback={
                <p>
                  XRX Technologies has built a strong professional team of over 50
                  employees deployed across the country. We have created a favorable
                  work environment with able mentors who ensure talent is developed.
                </p>
              }
            />
            <div className="cta" style={{ marginTop: 28 }}>
              <a className="btn" href={mailtoUrl}>
                {t('copy.careers.cta_email_us', 'Email Us')}
              </a>
            </div>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
