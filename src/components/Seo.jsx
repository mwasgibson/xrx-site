import { useEffect } from 'react';

const SITE = 'XRX Technologies';
const ORIGIN = 'https://www.xrxtechnologies.co.ke';
const DEFAULT_IMAGE = `${ORIGIN}/images/xrx-logo.png`;
const DEFAULT_DESCRIPTION =
  'Xerox printers, genuine toners, document management, E-Signature and IT support from Westlands, Nairobi.';

export function canonicalUrl(path = '') {
  if (!path) return '';
  return path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path.replace(/\/+$/, '')}/`;
}

/**
 * Per-route SEO. Works in two places:
 *  - at build time (scripts/prerender.mjs): the head values are captured and written into each page's static HTML
 *  - in the browser: the document head is updated on client-side navigation
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  noIndex = false,
  jsonLd = null,
}) {
  const fullTitle = title ? (title.includes('XRX') ? title : `${title} | ${SITE}`) : `${SITE} | Smart Solutions. Focused Expertise.`;
  const url = canonicalUrl(path);

  if (typeof document === 'undefined') {
    globalThis.__XRX_HEAD__ = { title: fullTitle, description, url, path, noIndex, jsonLd, image: DEFAULT_IMAGE };
  }

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE);
    setMeta('property', 'og:locale', 'en_KE');
    setMeta('property', 'og:image', DEFAULT_IMAGE);
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow');

    if (url) {
      setMeta('property', 'og:url', url);
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
    }

    let ld = document.head.querySelector('script[data-xrx-jsonld]');
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.setAttribute('data-xrx-jsonld', '');
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) {
      ld.remove();
    }
  }, [fullTitle, description, url, noIndex, jsonLd]);

  return null;
}
