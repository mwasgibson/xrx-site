import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { GOOGLE_MAPS_EMBED_URL, GOOGLE_MAPS_URL, readTopic, submitEnquiry, whatsappUrl } from "../lib/utils";
import { useContent } from "../context/ContentProvider";
import { getContact } from "../lib/liveContent";
import { useCmsHero } from "../components/CmsContent";
import { useCopy } from "../lib/copy";

const OPTIONS = [
  "Request a quote",
  "Xerox printers and multifunction machines",
  "Genuine Xerox toners",
  "Printing equipment and accessories",
  "Document management / E-Signature",
  "IT support and managed services",
  "Technical support",
  "Other",
];

const OPTION_KEYS = {
  "Request a quote": "copy.contact.topic_request_a_quote",
  "Xerox printers and multifunction machines":
    "copy.contact.topic_xerox_printers_and_multifunction_machines",
  "Genuine Xerox toners": "copy.contact.topic_genuine_xerox_toners",
  "Printing equipment and accessories":
    "copy.contact.topic_printing_equipment_and_accessories",
  "Document management / E-Signature":
    "copy.contact.topic_document_management_e_signature",
  "IT support and managed services":
    "copy.contact.topic_it_support_and_managed_services",
  "Technical support": "copy.contact.topic_technical_support",
  Other: "copy.contact.topic_other",
};

export default function ContactPage() {
  const hero = useCmsHero(
    "contact",
    "Contact",
    "Request a quote, ask about Xerox printers and supplies, or reach XRX support in Westlands, Nairobi.",
  );
  useContent();
  const t = useCopy();
  const contact = getContact();
  const OFFICE_ADDRESS = contact.OFFICE_ADDRESS;
  const BUSINESS_HOURS = contact.BUSINESS_HOURS;
  const PHONE_PRIMARY = contact.PHONE_PRIMARY;
  const PHONE_MOBILE = contact.PHONE_MOBILE;
  const EMAIL = contact.EMAIL;
  const formRef = useRef(null);
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const saved = readTopic();
    if (saved) setTopic(saved);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;

    setSending(true);
    setStatus({ type: "", message: "" });

    const result = await submitEnquiry({
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone") || "",
      organisation: data.get("organisation") || "",
      topic: data.get("topic"),
      message: data.get("message"),
      source: "contact-page",
      subject: `Website enquiry: ${data.get("topic")}`,
    });

    setSending(false);
    setStatus({
      type: result.ok ? "success" : "error",
      message: result.message,
    });
    if (result.ok) form.reset();
  }

  return (
    <main id="main">
      <Seo
        title={hero.title}
        description={hero.lead}
        path="/contact"
      />
      <PageHero title={hero.title} lead={hero.lead} />

      <LazySection>
        <div className="wrap contact">
          <div>
            <h2>{t("copy.contact.reach_heading", "How to reach us")}</h2>
            <ul className="facts">
              <li>
                <b>{t("copy.contact.fact_visit_label", "Visit")}</b>
                {OFFICE_ADDRESS}
              </li>
              <li>
                <b>{t("copy.contact.fact_phone_label", "Phone")}</b>
                <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, "")}`}>
                  {PHONE_PRIMARY}
                </a>
                <br />
                <a href={`tel:${PHONE_MOBILE.replace(/\s/g, "")}`}>
                  {PHONE_MOBILE}
                </a>
              </li>
              <li>
                <b>{t("copy.contact.fact_email_label", "Email")}</b>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <b>{t("copy.contact.fact_hours_label", "Hours")}</b>
                {BUSINESS_HOURS}
              </li>
            </ul>
            <div className="cta contact-actions" style={{ marginTop: 22 }}>
              <a
                className="btn contact-action contact-action-whatsapp"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="contact-action-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.45 18.3h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.76.99 1-3.66-.23-.38a9.88 9.88 0 0 1-1.52-5.23c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.12 1.03 6.99 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.87 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>{t("copy.contact.action_whatsapp", "WhatsApp")}</span>
                <ArrowUpRight
                  className="contact-action-arrow"
                  size={16}
                  aria-hidden="true"
                />
              </a>
              <a
                className="btn ghost contact-action contact-action-email"
                href={`mailto:${EMAIL}`}
              >
                <Mail
                  className="contact-action-icon"
                  size={18}
                  aria-hidden="true"
                />
                <span>{t("copy.contact.action_email", "Email")}</span>
                <ArrowUpRight
                  className="contact-action-arrow"
                  size={16}
                  aria-hidden="true"
                />
              </a>
            </div>
            <div className="map-embed">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="Map showing XRX Technologies in Westlands, Nairobi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              className="map-open-link"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("copy.contact.map_open_link", "Open location in Google Maps")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} aria-label="Enquiry form">
            <h2>{t("copy.contact.form_heading", "Enquiry form")}</h2>
            <label>
              {t("copy.contact.form_name_label", "Your name")}
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              {t("copy.contact.form_email_label", "Email")}
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              {t("copy.contact.form_phone_label", "Phone / WhatsApp")}
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              {t("copy.contact.form_organisation_label", "Organisation")}
              <input name="organisation" autoComplete="organization" />
            </label>
            <label>
              {t("copy.contact.form_topic_label", "Topic")}
              <select
                name="topic"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="" disabled>
                  {t("copy.contact.form_topic_placeholder", "Select a topic")}
                </option>
                {OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(OPTION_KEYS[opt], opt)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("copy.contact.form_message_label", "Message")}
              <textarea
                name="message"
                required
                rows={5}
                placeholder={t(
                  "copy.contact.form_message_placeholder",
                  "Include model names, volumes or any deadlines if relevant.",
                )}
              />
            </label>
            <input
              className="hp"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            {sending ? (
              <p className="form-pending" role="status">
                {t("copy.contact.form_sending", "Sending your enquiry…")}
              </p>
            ) : (
              <button className="btn" type="submit">
                {t("copy.contact.form_submit", "Send enquiry")}
              </button>
            )}
            {status.message ? (
              <p
                className={
                  status.type === "success" ? "form-success" : "form-error"
                }
                role="status"
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </div>
      </LazySection>
    </main>
  );
}
