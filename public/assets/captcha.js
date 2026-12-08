/* Cloudflare Turnstile for the lead forms.
   Renders into #turnstile in "interaction-only" mode: invisible for most people,
   a small check appears only when Cloudflare needs one. Exposes window.Captcha. */
(() => {
  const box = document.getElementById('turnstile');
  if (!box) return;
  box.style.gridColumn = '1/-1';
  let id = null, token = '', failed = null, waiters = [];
  const settle = (t, err) => waiters.splice(0).forEach(w => (err ? w.rej(err) : w.res(t)));

  window.__tsLoad = () => {
    id = turnstile.render(box, {
      sitekey: box.dataset.sitekey,
      appearance: 'interaction-only',
      theme: 'light',
      callback: t => { token = t; failed = null; settle(t); },
      'expired-callback': () => { token = ''; },
      'error-callback': () => { token = ''; failed = new Error('captcha-error'); settle(null, failed); return true; },
    });
  };

  fetch('/api/config').then(r => r.json()).then(({ turnstileSiteKey }) => {
    if (!turnstileSiteKey) throw new Error('Turnstile site key is not set');
    box.dataset.sitekey = turnstileSiteKey;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsLoad';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }).catch(err => { failed = err; console.error(err); settle(null, err); });

  window.Captcha = {
    // Resolves with a fresh token, waiting (up to 2 min) if the check is still running or needs the visitor.
    token() {
      if (token) return Promise.resolve(token);
      if (failed && id !== null) { failed = null; turnstile.reset(id); }
      else if (failed) return Promise.reject(failed);
      return new Promise((res, rej) => {
        const w = { res, rej };
        waiters.push(w);
        setTimeout(() => { const i = waiters.indexOf(w); if (i > -1) { waiters.splice(i, 1); rej(new Error('captcha-timeout')); } }, 120000);
      });
    },
    // Tokens are single use: call after every submit attempt.
    reset() { token = ''; if (id !== null) turnstile.reset(id); },
  };
})();
