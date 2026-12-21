import { useContent } from '../context/ContentProvider';

/** Returns the CMS page record for a slug, or null when absent. */
export function useCmsPage(slug) {
  const { pages } = useContent();
  return pages?.[slug] || null;
}

/** CMS title/lead with hardcoded fallbacks. */
export function useCmsHero(slug, fallbackTitle, fallbackLead) {
  const page = useCmsPage(slug);
  return {
    title: page?.title || fallbackTitle,
    lead: page?.lead ?? fallbackLead,
  };
}

/**
 * Renders the CMS rich-text body for a page. Falls back to the hardcoded
 * JSX when the CMS has no body for the slug or is unavailable.
 */
export default function CmsBody({ slug, fallback = null, className = '' }) {
  const page = useCmsPage(slug);
  if (!page?.body) return fallback;
  return (
    <div
      className={`cms-body ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: page.body }}
    />
  );
}
