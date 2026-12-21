import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import {
  EMAIL,
  OFFICE_ADDRESS,
  saveTopic,
  submitEnquiry,
  whatsappUrl,
} from "../lib/utils";
import { useCmsHero } from "../components/CmsContent";
import { useContent } from "../context/ContentProvider";
import { useCopy } from "../lib/copy";

function buildStaticFaqs(t) {
  return [
    {
      question: t("copy.support.faq_quote_question", "How do I get a quote?"),
      content: (
        <>
          {t("copy.support.faq_quote_before", "Use the")}{" "}
          <Link to="/contact" onClick={() => saveTopic("Request a quote")}>
            {t("copy.support.faq_quote_link", "enquiry form")}
          </Link>
          {t(
            "copy.support.faq_quote_after",
            ". Include the device or service, expected print volume and any model details you have.",
          )}
        </>
      ),
    },
    {
      question: t(
        "copy.support.faq_supply_question",
        "What printers and office equipment does XRX supply?",
      ),
      content: t(
        "copy.support.faq_supply_answer",
        "XRX supplies Xerox print, scan and photocopying devices, along with related supplies and finishing equipment. Contact us to confirm current models and availability.",
      ),
    },
    {
      question: t(
        "copy.support.faq_toner_question",
        "Do you supply genuine Xerox toner?",
      ),
      content: t(
        "copy.support.faq_toner_answer",
        "Yes. Tell us your machine model and we will confirm the correct toner or drum.",
      ),
    },
    {
      question: t(
        "copy.support.faq_support_request_question",
        "What should I include in a technical support request?",
      ),
      content: t(
        "copy.support.faq_support_request_answer",
        "Use the Support Request Form below and include your machine model, serial number if available, any error code, and a short description of the issue.",
      ),
    },
    {
      question: t(
        "copy.support.faq_paperless_question",
        "Can you help move our paperwork online?",
      ),
      content: t(
        "copy.support.faq_paperless_answer",
        "Yes. Our document management and E-Signature services are built for exactly that.",
      ),
    },
    {
      question: t(
        "copy.support.faq_it_support_question",
        "Does XRX provide IT support and managed services?",
      ),
      content: t(
        "copy.support.faq_it_support_answer",
        "Yes. XRX provides IT support and managed services for organisations. Use the enquiry form to describe your requirements.",
      ),
    },
    {
      question: t(
        "copy.support.faq_warranty_question",
        "What warranty applies to my product?",
      ),
      content: t(
        "copy.support.faq_warranty_answer",
        "Warranty coverage depends on the product and its purchase terms. Contact XRX with the product model and purchase details so the applicable coverage can be confirmed.",
      ),
    },
    {
      question: t(
        "copy.support.faq_location_question",
        "Where is XRX Technologies based?",
      ),
      content: `${t(
        "copy.support.faq_location_before",
        "XRX is based at",
      )} ${OFFICE_ADDRESS}. ${t(
        "copy.support.faq_location_after",
        "Business hours are Mon-Fri, 8:30 AM - 5:00 PM EAT (confirm before visiting).",
      )}`,
    },
  ];
}

export default function SupportPage() {
  const hero = useCmsHero(
    "support",
    "Customer support",
    "FAQs, technical support and warranty guidance from XRX Technologies in Nairobi.",
  );
  const { faqs: cmsFaqs } = useContent();
  const t = useCopy();
  const staticFaqs = buildStaticFaqs(t);
  const faqs = (cmsFaqs && cmsFaqs.length
    ? cmsFaqs.map((f) => ({ question: f.question, content: f.answer }))
    : staticFaqs);
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  async function handleSupportSubmit(event) {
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
      topic: "Technical support request",
      model: data.get("model"),
      serial: data.get("serial") || "",
      message: data.get("issue"),
      source: "support-page",
      subject: `Technical support request: ${data.get("model")}`,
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
        path="/support"
      />
      <PageHero title={hero.title} lead={hero.lead} />

      <LazySection>
        <div className="wrap contact">
          <div>
            <h2>{t("copy.support.faqs_heading", "Frequently asked questions")}</h2>
            {faqs.map((faq, index) => (
              <details
                className="faq-item"
                key={faq.question}
                open={index === 0}
              >
                <summary>{faq.question}</summary>
                <p>{faq.content}</p>
              </details>
            ))}

            <div className="cta" style={{ marginTop: 28 }}>
              <a
                className="btn ghost"
                style={{ color: "var(--ink)", borderColor: "var(--ink)" }}
                href={`mailto:${EMAIL}`}
              >
                {t("copy.support.email_support_btn", "Email support")}
              </a>
              <a
                className="btn ghost"
                style={{ color: "var(--ink)", borderColor: "var(--ink)" }}
                href={whatsappUrl(
                  "Hello XRX Support, I need technical assistance.",
                )}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t("copy.support.whatsapp_support_btn", "WhatsApp Support")}
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSupportSubmit}
            aria-label="Technical support request form"
          >
            <h2>{t("copy.support.form_heading", "Support request form")}</h2>
            <label>
              {t("copy.support.form_name_label", "Your name")}
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              {t("copy.support.form_email_label", "Email")}
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              {t("copy.support.form_phone_label", "Phone / WhatsApp")}
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              {t("copy.support.form_model_label", "Machine model")}
              <input
                name="model"
                required
                placeholder={t(
                  "copy.support.form_model_placeholder",
                  "e.g. Xerox AltaLink B8145",
                )}
              />
            </label>
            <label>
              {t("copy.support.form_serial_label", "Serial number (optional)")}
              <input name="serial" />
            </label>
            <label>
              {t("copy.support.form_issue_label", "Describe the issue")}
              <textarea name="issue" required rows={5} />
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
                {t(
                  "copy.support.form_sending",
                  "Sending your support request…",
                )}
              </p>
            ) : (
              <button className="btn" type="submit">
                {t("copy.support.form_submit", "Send request")}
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
