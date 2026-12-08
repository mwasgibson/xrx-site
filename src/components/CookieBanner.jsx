export default function CookieBanner({ consent, onUpdateConsent }) {
  if (consent) return null;
  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <p>We use essential cookies to run this site. Optional analytics cookies are only used if you accept.</p>
      <div className="cookie-actions">
        <button type="button" className="btn sm" onClick={() => onUpdateConsent('accepted')}>Accept</button>
        <button type="button" className="btn sm ghost" onClick={() => onUpdateConsent('rejected')}>Reject optional</button>
      </div>
    </aside>
  );
}
