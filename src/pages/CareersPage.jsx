import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { EMAIL } from "../lib/utils";

export default function CareersPage() {
  const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent("Careers at XRX Technologies")}&body=${encodeURIComponent("Hello XRX Technologies,\n\nI would like to enquire about career opportunities at XRX Technologies.\n\n")}`;

  return (
    <main id="main">
      <Seo
        title="Careers"
        description="Ready to help change the way business are run? Join XRX Technologies' team of over 50 professionals across Kenya."
        path="/careers"
      />
      <PageHero
        title="Careers"
        lead="Ready to Help Change the Way Business are Run?"
      />
      <LazySection as="div">
        <section>
          <div className="wrap prose">
            <h2>Ready to Help Change the Way Business are Run?</h2>
            <p>
              XRX Technologies has built a strong professional team of over 50
              employees deployed across the country. We have created a favorable
              work environment with able mentors who ensure talent is developed.
            </p>
            <div className="cta" style={{ marginTop: 28 }}>
              <a className="btn" href={mailtoUrl}>
                Email Us
              </a>
            </div>
          </div>
        </section>
      </LazySection>
    </main>
  );
}
