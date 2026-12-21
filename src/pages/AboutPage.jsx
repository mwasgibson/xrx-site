import { Link } from 'react-router-dom';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { BUSINESS_HOURS, OFFICE_ADDRESS, saveTopic } from '../lib/utils';
import { useContent } from '../context/ContentProvider';
import { useCopy } from '../lib/copy';
import PartnerMarquee from '../components/PartnerMarquee';
import CmsBody, { useCmsHero } from '../components/CmsContent';

export default function AboutPage() {
  const { milestones, teamMembers } = useContent();
  const t = useCopy();
  const { title, lead } = useCmsHero(
    'about',
    'About XRX Technologies',
    'XRX Technologies is a Nairobi-based supplier of Xerox printers, document solutions and IT support.',
  );
  return (
    <main id="main">
      <Seo
        title={title}
        description={lead}
        path="/about"
      />
      <PageHero
        title={title}
        lead={lead}
      />
      <LazySection as="div">
        <section>
          <div className="wrap about">
            <div>
              <h2>{t('copy.about.who_we_are_heading', 'Who we are')}</h2>
              <CmsBody
                slug="about"
                fallback={
                  <>
                    <p className="sub">
                      XRX Technologies Limited supplies Xerox office equipment, genuine supplies, document management tools and related IT services from Centenary House, Westlands.
                    </p>
                    <p className="sub">
                      We help teams choose the right devices, keep consumables stocked, and put practical workflows around scanning, signing and storage.
                    </p>
                  </>
                }
              />
              <div className="cta">
                <Link className="btn" to="/contact" onClick={() => saveTopic('Request a quote')}>
                  {t('copy.about.cta_request_quote', 'Request a quote')}
                </Link>
                <Link className="btn ghost" to="/careers">
                  {t('copy.about.cta_careers', 'Careers')}
                </Link>
              </div>
            </div>
            <ul className="facts">
              <li><b>{t('copy.about.fact_office_label', 'Office')}</b>{OFFICE_ADDRESS}</li>
              <li><b>{t('copy.about.fact_hours_label', 'Hours')}</b>{BUSINESS_HOURS}</li>
              <li><b>{t('copy.about.fact_focus_label', 'Focus')}</b>{t('copy.about.fact_focus_value', 'Xerox print, genuine supplies, document solutions, IT support')}</li>
              <li><b>{t('copy.about.fact_approach_label', 'Approach')}</b>{t('copy.about.fact_approach_value', 'Quote-led catalogue, clear model guidance, local support')}</li>
            </ul>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>{t('copy.about.journey_heading', 'Our journey & focus areas')}</h2>
            <p className="sub">{t('copy.about.journey_sub', 'Current focus areas are listed below. Historical milestones will be confirmed with XRX.')}</p>
            <div className="story-list">
              {milestones.map(([title, text]) => (
                <article className="story-row" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>{t('copy.about.team_heading', 'Our team')}</h2>
            <p className="sub">{t('copy.about.team_sub', 'Team roles and profiles are placeholders pending approved details from XRX.')}</p>
            <div className="story-list">
              {teamMembers.map(([role, bio]) => (
                <article className="story-row" key={role}>
                  <h3>{role}</h3>
                  <p>{bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      <LazySection as="div">
        <section className="about-section">
          <div className="wrap">
            <h2>{t('copy.about.certifications_heading', 'Certifications & partnerships')}</h2>
            <p className="sub">{t('copy.about.certifications_sub', 'Partner roles and certification details are pending confirmation from XRX.')}</p>
            <PartnerMarquee label="Certifications and partner logos" />
          </div>
        </section>
      </LazySection>
    </main>
  );
}
