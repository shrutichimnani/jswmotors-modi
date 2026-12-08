// Cloudflare Turnstile for the lead forms (client side; was public/assets/captcha.js).
// Renders into the given box in "interaction-only" mode: invisible for most people,
// a small check appears only when Cloudflare needs one.

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile; __tsLoad?: () => void }
}

export type Captcha = { token: () => Promise<string>; reset: () => void; destroy: () => void };

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsLoad';
let scriptReady: Promise<void> | null = null;
function loadScript() {
  if (!scriptReady) {
    scriptReady = new Promise(resolve => {
      // Not just `window.turnstile`: the form's <div id="turnstile"> also shows up under that name.
      if (typeof window.turnstile?.render === 'function') return resolve();
      window.__tsLoad = () => resolve();
      const s = document.createElement('script');
      s.src = SCRIPT; s.async = true; s.defer = true;
      document.head.appendChild(s);
    });
  }
  return scriptReady;
}

export function createCaptcha(box: HTMLElement): Captcha {
  let id: string | null = null, token = '', failed: Error | null = null, destroyed = false;
  let waiters: { res: (t: string) => void; rej: (e: Error) => void }[] = [];
  const settle = (t: string | null, err?: Error) =>
    waiters.splice(0).forEach(w => (err ? w.rej(err) : w.res(t as string)));

  fetch('/api/config').then(r => r.json()).then(async ({ turnstileSiteKey }: { turnstileSiteKey?: string }) => {
    if (!turnstileSiteKey) throw new Error('Turnstile site key is not set');
    box.dataset.sitekey = turnstileSiteKey;
    await loadScript();
    if (destroyed) return;
    id = window.turnstile!.render(box, {
      sitekey: turnstileSiteKey,
      appearance: 'interaction-only',
      theme: 'light',
      callback: (t: string) => { token = t; failed = null; settle(t); },
      'expired-callback': () => { token = ''; },
      'error-callback': () => { token = ''; failed = new Error('captcha-error'); settle(null, failed); return true; },
    });
  }).catch((err: Error) => { failed = err; console.error(err); settle(null, err); });

  return {
    // Resolves with a fresh token, waiting (up to 2 min) if the check is still running or needs the visitor.
    token() {
      if (token) return Promise.resolve(token);
      if (failed && id !== null) { failed = null; window.turnstile!.reset(id); }
      else if (failed) return Promise.reject(failed);
      return new Promise<string>((res, rej) => {
        const w = { res, rej };
        waiters.push(w);
        setTimeout(() => {
          const i = waiters.indexOf(w);
          if (i > -1) { waiters.splice(i, 1); rej(new Error('captcha-timeout')); }
        }, 120000);
      });
    },
    // Tokens are single use: call after every submit attempt.
    reset() { token = ''; if (id !== null) window.turnstile!.reset(id); },
    destroy() {
      destroyed = true; waiters = [];
      if (id !== null) { try { window.turnstile!.remove(id); } catch {} id = null; }
    },
  };
}
