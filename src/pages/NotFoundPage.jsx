import { Mail, MessageCircle, Phone } from "lucide-react";
import Seo from "../components/Seo";
import { EMAIL, PHONE_PRIMARY, whatsappUrl } from "../lib/utils";
import { useCopy } from "../lib/copy";

export default function NotFoundPage() {
  const t = useCopy();
  return (
    <main id="main">
      <Seo
        title="Page not found"
        description="The page you were looking for does not exist. Browse printers, toners, services and support from XRX Technologies."
        noIndex
      />
      <section className="nf-section">
        <div className="wrap nf">
          <div className="nf-heading">
            <p className="nf-code" aria-hidden="true">
              4<span className="nf-code-zero">0</span>4
            </p>
            <h1 className="nf-code-title">
              {t('copy.not_found.heading', 'Page not found')}
            </h1>
          </div>

          <div className="nf-help">
            <h2>{t('copy.not_found.still_stuck_heading', 'Still stuck?')}</h2>
            <p>
              {t(
                'copy.not_found.still_stuck_text',
                'Tell us what you were looking for and we will send you the right link — or the right quote.',
              )}
            </p>
            <div className="nf-help-links">
              <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, "")}`}>
                <Phone size={16} aria-hidden="true" /> {PHONE_PRIMARY}
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={16} aria-hidden="true" /> {EMAIL}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                <MessageCircle size={16} aria-hidden="true" />{" "}
                {t('copy.not_found.whatsapp_label', 'WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
