import { getContact } from './liveContent';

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

/** Static defaults (prerender / first paint). Prefer getContact() after CMS hydrate. */
export const BUSINESS_HOURS = 'Mon–Fri, 8:00 AM – 5:00 PM EAT';
export const OFFICE_ADDRESS =
  'Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi';
export const PHONE_PRIMARY = '+254 204 211 000';
export const PHONE_MOBILE = '+254 768 638 806';
export const PHONE_MOBILE_E164 = '254768638806';
export const EMAIL = 'info@xrxtechnologies.co.ke';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/XRX+Technologies+Limited+%28Xerox+Kenya%29/@-1.2667001,36.8015556,17z/data=!3m1!4b1!4m6!3m5!1s0x182f1715590d5607:0xf78e33581b17c7ed!8m2!3d-1.2667001!4d36.8015556!16s%2Fg%2F1tcwzlmk?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';
export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=-1.2667001,36.8015556&z=17&output=embed';

export function whatsappUrl(
  message = "Hello XRX Technologies, I'd like to enquire.",
) {
  const { PHONE_MOBILE_E164: e164 } = getContact();
  return `https://wa.me/${e164}?text=${encodeURIComponent(message)}`;
}

/**
 * Submit contact/support form.
 * Set VITE_FORM_ENDPOINT in .env to a Formspree (or compatible) URL.
 */
export async function submitEnquiry(payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  const { EMAIL: email } = getContact();
  if (!endpoint || endpoint === 'null') {
    return {
      ok: false,
      reason: 'not_configured',
      message: `Form endpoint is not configured yet. Please email ${email} or use WhatsApp.`,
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
        _subject:
          payload.subject || `Website enquiry: ${payload.topic || 'General'}`,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        reason: 'server',
        message:
          'We could not send your message right now. Please try WhatsApp or email.',
      };
    }

    return {
      ok: true,
      message:
        'Thank you. Your message has been sent. We will respond shortly.',
    };
  } catch {
    return {
      ok: false,
      reason: 'network',
      message:
        'Network error. Please try again, or reach us on WhatsApp or email.',
    };
  }
}
