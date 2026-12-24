'use client';
import { useEffect, useState } from 'react';
import { savedConsent, saveConsent, type Consent } from '@/lib/consent';

/** Asks once about analytics and advertising cookies. Any link with data-cookie-settings opens it again. */
export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    // The saved choice only exists in the browser, so the banner can't be decided during server rendering.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!savedConsent()) setOpen(true);
    document.addEventListener('click', e => {
      if (!(e.target as Element).closest?.('[data-cookie-settings]')) return;
      e.preventDefault();
      setOpen(true);
    }, { signal: ac.signal });
    return () => ac.abort();
  }, []);

  if (!open) return null;
  const choose = (v: Consent) => { saveConsent(v); setOpen(false); };

  return (
    <div className="cookie" role="region" aria-label="Cookie choice">
      <p>We’d like to use Google Analytics and Google Ads cookies to understand how this site is used and to measure our advertising. See our <a href="/privacy-policy#cookies">Privacy Policy</a>.</p>
      <div className="cookie-btns">
        <button type="button" onClick={() => choose('denied')}>Decline</button>
        <button type="button" onClick={() => choose('granted')}>Accept</button>
      </div>
    </div>
  );
}
