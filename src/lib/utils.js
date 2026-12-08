export function saveTopic(topic) {
  try {
    sessionStorage.setItem('xrx-topic', topic || '');
  } catch {
    // Storage may be unavailable in private mode.
  }
}

export function readTopic() {
  try {
    const value = sessionStorage.getItem('xrx-topic') || '';
    sessionStorage.removeItem('xrx-topic');
    return value;
  } catch {
    return '';
  }
}

export const BUSINESS_HOURS = 'Mon–Fri, 8:30 AM – 5:00 PM EAT';
export const OFFICE_ADDRESS = 'Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi';
export const PHONE_PRIMARY = '+254 (20) 4211 000';
export const PHONE_MOBILE = '+254 768 608 806';
export const PHONE_MOBILE_E164 = '254768608806';
export const EMAIL = 'info@xrxtechnologies.co.ke';

export const SOCIAL = {
  // Replace with confirmed profile URLs when XRX provides them
  facebook: 'https://www.facebook.com/',
  x: 'https://x.com/',
  instagram: 'https://www.instagram.com/',
  linkedin: 'https://www.linkedin.com/',
};

export function whatsappUrl(message = "Hello XRX Technologies, I'd like to enquire.") {
  return `https://wa.me/${PHONE_MOBILE_E164}?text=${encodeURIComponent(message)}`;
}

/**
 * Submit contact/support form.
 * Set VITE_FORM_ENDPOINT in .env to a Formspree (or compatible) URL, e.g.
 * VITE_FORM_ENDPOINT=https://formspree.io/f/yourid
 */
export async function submitEnquiry(payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (!endpoint) {
    return {
      ok: false,
      reason: 'not_configured',
      message: 'Form endpoint is not configured yet. Please email info@xrxtechnologies.co.ke or use WhatsApp.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        _subject: payload.subject || `Website enquiry: ${payload.topic || 'General'}`,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        reason: 'server',
        message: 'We could not send your message right now. Please try WhatsApp or email.',
      };
    }

    return {
      ok: true,
      message: 'Thank you. Your message has been sent. We will respond shortly.',
    };
  } catch {
    return {
      ok: false,
      reason: 'network',
      message: 'Network error. Please try again, or reach us on WhatsApp or email.',
    };
  }
}
