import { useEffect } from 'react';

const SITE = 'XRX Technologies';
const DEFAULT_DESCRIPTION =
  'Xerox printers, genuine toners, document management, E-Signature and IT support from Westlands, Nairobi.';

/**
 * Lightweight per-route SEO for the SPA (document title + meta description + og tags).
 * For stronger SEO later, add prerender/SSG for critical routes.
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  noIndex = false,
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Smart Solutions. Focused Expertise.`;
    document.title = fullTitle;

    const ensureMeta = (selector, attr, key, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    ensureMeta('meta[name="description"]', 'name', 'description', description);
    ensureMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    ensureMeta('meta[property="og:description"]', 'property', 'og:description', description);
    ensureMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    ensureMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');

    if (path) {
      const url = `https://www.xrxtechnologies.co.ke${path}`;
      ensureMeta('meta[property="og:url"]', 'property', 'og:url', url);
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
    }

    if (noIndex) {
      ensureMeta('meta[name="robots"]', 'name', 'robots', 'noindex,nofollow');
    } else {
      const robots = document.querySelector('meta[name="robots"]');
      if (robots) robots.setAttribute('content', 'index,follow');
    }
  }, [title, description, path, noIndex]);

  return null;
}
