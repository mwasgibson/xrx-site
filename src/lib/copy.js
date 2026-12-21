import { useContent } from '../context/ContentProvider';

/**
 * Editable site copy helper.
 *
 * Every hardcoded user-facing string on the site is read through this hook:
 * `t('copy.<area>.<slot>', 'Original text')`.
 *
 * Resolution order:
 *  1. The `<area>` Page record's `blocks` field (edited in the CMS Pages
 *     section) — page copy such as headings, sub-texts and buttons.
 *  2. Site settings with the full key (edited in the CMS Site Settings
 *     section, group `copy`) — global UI chrome: header, footer, cookie
 *     banner, chat widget and edge-page strings.
 *  3. The hardcoded fallback, so the site renders identically without the CMS.
 */
export function useCopy() {
  const { settings, pages } = useContent();
  return (key, fallback) => {
    const [, area, slot] = key.split('.');
    const fromPage = pages?.[area]?.blocks?.[slot];
    if (fromPage !== undefined && fromPage !== null && fromPage !== '') return fromPage;

    const fromSettings = settings?.[key];
    if (fromSettings !== undefined && fromSettings !== null && fromSettings !== '') return fromSettings;

    return fallback;
  };
}
