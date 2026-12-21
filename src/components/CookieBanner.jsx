import { useCopy } from '../lib/copy';

export default function CookieBanner({ consent, onUpdateConsent }) {
  const t = useCopy();
  if (consent) return null;
  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <p>{t("copy.cookie_banner.message", "We use essential cookies to run this site. Optional analytics cookies are only used if you accept.")}</p>
      <div className="cookie-actions">
        <button type="button" className="btn sm" onClick={() => onUpdateConsent('accepted')}>{t("copy.cookie_banner.accept", "Accept")}</button>
        <button type="button" className="btn sm ghost" onClick={() => onUpdateConsent('rejected')}>{t("copy.cookie_banner.reject_optional", "Reject optional")}</button>
      </div>
    </aside>
  );
}
