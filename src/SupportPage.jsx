import { useState } from 'react';
import { Link } from 'react-router-dom';
import LazySection from './components/LazySection';

const faqs = [
  {
    question: 'How do I get a quote?',
    content: (
      <>
        Use the <Link to="/contact" onClick={() => saveTopic('Request a quote')}>enquiry form</Link>. Include the device or service, expected print volume and any model details you have.
      </>
    ),
  },
  {
    question: 'What printers and office equipment does XRX supply?',
    content: 'XRX supplies Xerox print, scan and photocopying devices, along with related supplies and finishing equipment. Contact us to confirm current models and availability.',
  },
  {
    question: 'Do you supply genuine Xerox toner?',
    content: 'Yes. Tell us your machine model and we’ll confirm the correct toner or drum.',
  },
  {
    question: 'What should I include in a technical support request?',
    content: 'Use the Support Request Form below and include your machine model, serial number if available, any error code, and a short description of the issue.',
  },
  {
    question: 'Can you help move our paperwork online?',
    content: 'Yes. Our document management and E-Signature services are built for exactly that.',
  },
  {
    question: 'Does XRX provide IT support and managed services?',
    content: 'Yes. XRX provides IT support and managed services for organisations. Use the enquiry form to describe your requirements.',
  },
  {
    question: 'What warranty applies to my product?',
    content: 'Warranty coverage depends on the product and its purchase terms. Contact XRX with the product model and purchase details so the applicable coverage can be confirmed.',
  },
  {
    question: 'Where is XRX Technologies based?',
    content: 'XRX is based at Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi. Please contact the team to confirm current office hours before visiting.',
  },
];

function saveTopic(topic) {
  try {
    sessionStorage.setItem('xrx-topic', topic);
  } catch {
    // Storage can be unavailable in privacy-restricted contexts.
  }
}

export default function SupportPage() {
  const [supportMailto, setSupportMailto] = useState('');

  function handleSupportSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('website')) return;
    const body = `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nPhone: ${form.get('phone')}\nMachine model: ${form.get('model')}\nSerial / Part No: ${form.get('serial')}\n\nIssue description:\n${form.get('issue')}`;
    setSupportMailto(`mailto:info@xrxtechnologies.co.ke?subject=${encodeURIComponent('Technical support request: ' + form.get('model'))}&body=${encodeURIComponent(body)}`);
  }

  return (
    <main id="main">
      <div className="page-hero">
        <div className="wrap">
          <h1>Customer support</h1>
          <p className="lead">Find answers to common questions, check warranty guidance, or submit a technical support request.</p>
        </div>
      </div>

      <LazySection>
        <div className="wrap contact">
          <div>
            <h2>Frequently asked questions</h2>
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.content}</p>
              </details>
            ))}

            <div className="cta" style={{ marginTop: 28 }}>
              <a className="btn ghost" style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }} href="mailto:info@xrxtechnologies.co.ke">Email support directly</a>
              <a className="btn ghost" style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }} href="https://wa.me/254768608806?text=Hello%20XRX%20Support%2C%20I%20need%20technical%20assistance." rel="noopener">WhatsApp Support</a>
            </div>
          </div>

          <form onSubmit={handleSupportSubmit} aria-label="Technical support request form">
            <h2>Support request form</h2>
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Printer / device model<input name="model" required placeholder="e.g. Xerox VersaLink C405" /></label>
            <label>Serial or part number (optional)<input name="serial" placeholder="If available" /></label>
            <label>Issue description<textarea name="issue" rows="3" required placeholder="Error code, print quality issue, or service needed" /></label>
            <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            {supportMailto ? (
              <a className="btn" href={supportMailto}>Open email to send</a>
            ) : (
              <button className="btn" type="submit">Submit support request</button>
            )}
          </form>
        </div>
      </LazySection>
    </main>
  );
}
