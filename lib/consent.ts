// Cookie choice, shared by the Google tag (app/layout.tsx) and the cookie banner.
export const CONSENT_KEY = 'cookie-consent';
export type Consent = 'granted' | 'denied';

export const consentState = (v: Consent) => ({
  ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v,
});

export function savedConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch { return null; }
}

/** Remembers the choice and tells the Google tag straight away. */
export function saveConsent(v: Consent) {
  try { localStorage.setItem(CONSENT_KEY, v); } catch { /* storage blocked: applies to this page only */ }
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('consent', 'update', consentState(v));
  if (v === 'denied') clearGoogleCookies();
}

/** Removes Google Analytics and Ads cookies left from an earlier "accept". */
function clearGoogleCookies() {
  const parts = location.hostname.split('.');
  // Google sets them on the widest domain it can, so try every parent domain as well as the host itself.
  const domains = ['', ...parts.map((_, i) => `; domain=${parts.slice(i).join('.')}`)];
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (/^_(ga|gid|gat|gcl|gac)/.test(name)) domains.forEach(d => { document.cookie = `${name}=; path=/; max-age=0${d}`; });
  }
}
