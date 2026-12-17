import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import LazySection from "../components/LazySection";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import { SlideToConfirm } from "../components/SlideToConfirm";
import {
  EMAIL,
  OFFICE_ADDRESS,
  saveTopic,
  submitEnquiry,
  whatsappUrl,
} from "../lib/utils";

const faqs = [
  {
    question: "How do I get a quote?",
    content: (
      <>
        Use the{" "}
        <Link to="/contact" onClick={() => saveTopic("Request a quote")}>
          enquiry form
        </Link>
        . Include the device or service, expected print volume and any model
        details you have.
      </>
    ),
  },
  {
    question: "What printers and office equipment does XRX supply?",
    content:
      "XRX supplies Xerox print, scan and photocopying devices, along with related supplies and finishing equipment. Contact us to confirm current models and availability.",
  },
  {
    question: "Do you supply genuine Xerox toner?",
    content:
      "Yes. Tell us your machine model and we will confirm the correct toner or drum.",
  },
  {
    question: "What should I include in a technical support request?",
    content:
      "Use the Support Request Form below and include your machine model, serial number if available, any error code, and a short description of the issue.",
  },
  {
    question: "Can you help move our paperwork online?",
    content:
      "Yes. Our document management and E-Signature services are built for exactly that.",
  },
  {
    question: "Does XRX provide IT support and managed services?",
    content:
      "Yes. XRX provides IT support and managed services for organisations. Use the enquiry form to describe your requirements.",
  },
  {
    question: "What warranty applies to my product?",
    content:
      "Warranty coverage depends on the product and its purchase terms. Contact XRX with the product model and purchase details so the applicable coverage can be confirmed.",
  },
  {
    question: "Where is XRX Technologies based?",
    content: `XRX is based at ${OFFICE_ADDRESS}. Business hours are Mon-Fri, 8:30 AM - 5:00 PM EAT (confirm before visiting).`,
  },
];

export default function SupportPage() {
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
        title="Customer Support"
        description="FAQs, technical support and warranty guidance from XRX Technologies in Nairobi."
        path="/support"
      />
      <PageHero
        title="Customer support"
        lead="Find answers to common questions, check warranty guidance, or submit a technical support request."
      />

      <LazySection>
        <div className="wrap contact">
          <div>
            <h2>Frequently asked questions</h2>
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
                Email support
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
                WhatsApp Support
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSupportSubmit}
            aria-label="Technical support request form"
          >
            <h2>Support request form</h2>
            <label>
              Your name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Phone / WhatsApp
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Machine model
              <input
                name="model"
                required
                placeholder="e.g. Xerox AltaLink B8145"
              />
            </label>
            <label>
              Serial number (optional)
              <input name="serial" />
            </label>
            <label>
              Describe the issue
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
                Sending your support request…
              </p>
            ) : (
              <div className="slide-submit">
                <SlideToConfirm
                  width={240}
                  fullWidth
                  actionLabel="send request"
                  slideLabel="Slide to send"
                  onConfirm={() => formRef.current?.requestSubmit()}
                />
              </div>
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
