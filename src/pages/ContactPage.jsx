import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { SlideToConfirm } from '../components/SlideToConfirm';
import {
  BUSINESS_HOURS,
  EMAIL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  OFFICE_ADDRESS,
  PHONE_MOBILE,
  PHONE_PRIMARY,
  readTopic,
  submitEnquiry,
  whatsappUrl,
} from '../lib/utils';

const OPTIONS = [
  'Request a quote',
  'Xerox printers and multifunction machines',
  'Genuine Xerox toners',
  'Printing equipment and accessories',
  'Document management / E-Signature',
  'IT support and managed services',
  'Technical support',
  'Other',
];

export default function ContactPage() {
  const formRef = useRef(null);
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const saved = readTopic();
    if (saved) setTopic(saved);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return;

    setSending(true);
    setStatus({ type: '', message: '' });

    const result = await submitEnquiry({
      name: data.get('name'),
      email: data.get('email'),
      phone: data.get('phone') || '',
      organisation: data.get('organisation') || '',
      topic: data.get('topic'),
      message: data.get('message'),
      source: 'contact-page',
      subject: `Website enquiry: ${data.get('topic')}`,
    });

    setSending(false);
    setStatus({
      type: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) form.reset();
  }

  return (
    <main id="main">
      <Seo
        title="Contact XRX Technologies"
        description="Request a quote, ask about Xerox printers and supplies, or reach XRX support in Westlands, Nairobi."
        path="/contact"
      />
      <PageHero
        title="Contact"
        lead="Tell us what you need — a quote, a model recommendation, or technical help. We respond during business hours."
      />

      <LazySection>
        <div className="wrap contact">
          <div>
            <h2>How to reach us</h2>
            <ul className="facts">
              <li>
                <b>Visit</b>
                {OFFICE_ADDRESS}
              </li>
              <li>
                <b>Phone</b>
                <a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}>{PHONE_PRIMARY}</a>
                <br />
                <a href={`tel:${PHONE_MOBILE.replace(/\s/g, '')}`}>{PHONE_MOBILE}</a>
              </li>
              <li>
                <b>Email</b>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <b>Hours</b>
                {BUSINESS_HOURS}
              </li>
            </ul>
            <div className="cta contact-actions" style={{ marginTop: 22 }}>
              <a className="btn contact-action contact-action-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="contact-action-icon" size={18} aria-hidden="true" />
                <span>WhatsApp</span>
                <ArrowUpRight className="contact-action-arrow" size={16} aria-hidden="true" />
              </a>
              <a className="btn ghost contact-action contact-action-email" href={`mailto:${EMAIL}`}>
                <Mail className="contact-action-icon" size={18} aria-hidden="true" />
                <span>Email</span>
                <ArrowUpRight className="contact-action-arrow" size={16} aria-hidden="true" />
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
            <a className="map-open-link" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
              Open location in Google Maps
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} aria-label="Enquiry form">
            <h2>Enquiry form</h2>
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
              Organisation
              <input name="organisation" autoComplete="organization" />
            </label>
            <label>
              Topic
              <select name="topic" required value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="" disabled>
                  Select a topic
                </option>
                {OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea name="message" required rows={5} placeholder="Include model names, volumes or any deadlines if relevant." />
            </label>
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {sending ? (
              <p className="form-pending" role="status">Sending your enquiry…</p>
            ) : (
              <div className="slide-submit">
                <SlideToConfirm
                  width={240}
                  fullWidth
                  actionLabel="send enquiry"
                  slideLabel="Slide to send"
                  onConfirm={() => formRef.current?.requestSubmit()}
                />
              </div>
            )}
            {status.message ? (
              <p className={status.type === 'success' ? 'form-success' : 'form-error'} role="status">
                {status.message}
              </p>
            ) : null}
          </form>
        </div>
      </LazySection>
    </main>
  );
}
