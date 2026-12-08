import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X } from 'lucide-react';
import { SlideToConfirm } from './SlideToConfirm';
import { EMAIL, PHONE_MOBILE, whatsappUrl } from '../lib/utils';

const REPLIES = [
  {
    test: /(quote|price|cost)/i,
    answer: 'Use the contact form and include the device or service you need. We respond with a formal quote — this site does not list live prices.',
  },
  {
    test: /(toner|drum|supply|supplies)/i,
    answer: 'We supply genuine Xerox toner and drums. Share your machine model on the contact or support form and we will confirm the correct part.',
  },
  {
    test: /(support|error|fault|broken|repair)/i,
    answer: 'Open the Support page and submit a technical request with model, serial (if known) and a short description of the issue.',
  },
  {
    test: /(hours|open|location|address|where)/i,
    answer: 'We are at Centenary House, Westlands, Nairobi. Business hours are Mon–Fri, 8:30 AM – 5:00 PM EAT.',
  },
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [footerVisible, setFooterVisible] = useState(false);
  const [log, setLog] = useState([
    { role: 'bot', text: 'Hi — ask about quotes, toners, support or our Westlands office. For live help use WhatsApp.' },
  ]);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const quick = useMemo(
    () => [
      'How do I get a quote?',
      'Do you stock genuine toner?',
      'Where is your office?',
    ],
    [],
  );

  function respond(text) {
    const match = REPLIES.find((r) => r.test.test(text));
    const answer =
      match?.answer ||
      `I can help with common questions. For anything specific, email ${EMAIL} or WhatsApp ${PHONE_MOBILE}.`;
    setLog((prev) => [...prev, { role: 'user', text }, { role: 'bot', text: answer }]);
  }

  function onSubmit(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    respond(text);
  }

  if (!open && footerVisible) return null;

  return (
    <div style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 40 }}>
      {open ? (
        <div
          style={{
            width: 320,
            maxWidth: 'calc(100vw - 32px)',
            background: '#111',
            color: '#F0F4F5',
            borderRadius: 14,
            border: '1px solid #333',
            boxShadow: '0 16px 40px rgba(0,0,0,.35)',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderBottom: '1px solid #2a2a2a' }}>
            <strong style={{ fontSize: 14 }}>XRX assistant</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" style={{ background: 'transparent', border: 0, color: 'inherit', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
          <div style={{ maxHeight: 260, overflow: 'auto', padding: 12, display: 'grid', gap: 8 }}>
            {log.map((entry, index) => (
              <p
                key={`${entry.role}-${index}`}
                style={{
                  margin: 0,
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: entry.role === 'bot' ? '#1c1c1c' : 'rgba(244,123,32,0.18)',
                  fontSize: 13,
                  lineHeight: 1.45,
                }}
              >
                {entry.text}
              </p>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '0 12px 10px' }}>
            {quick.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => respond(q)}
                style={{
                  border: '1px solid #3a3a3a',
                  background: '#171717',
                  color: '#F0F4F5',
                  borderRadius: 999,
                  padding: '6px 10px',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {q}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8, padding: 12, borderTop: '1px solid #2a2a2a' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question"
              style={{ flex: 1, minHeight: 40, borderRadius: 8, border: '1px solid #3a3a3a', background: '#171717', color: '#fff', padding: '0 10px' }}
            />
            <button className="btn" type="submit" style={{ minHeight: 40, padding: '0 12px' }}>
              Send
            </button>
          </form>
          <div className="chat-actions">
            <SlideToConfirm
              width={260}
              actionLabel="WhatsApp"
              slideLabel="Slide to WhatsApp"
              onConfirm={() => window.open(whatsappUrl(), '_blank', 'noopener,noreferrer')}
            />
            <Link to="/contact" style={{ color: 'var(--or)' }} onClick={() => setOpen(false)}>
              Contact form
            </Link>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="btn"
          onClick={() => setOpen(true)}
          aria-label="Open chat assistant"
          style={{ borderRadius: 999, boxShadow: '0 10px 28px rgba(0,0,0,.25)' }}
        >
          <MessageCircle size={18} /> Chat
        </button>
      )}
    </div>
  );
}
