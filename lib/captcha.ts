// Cloudflare Turnstile for the lead forms (client side).
// The widget is rendered up front but stays hidden and idle ("execute" mode). It only runs,
// and only becomes visible, when the form calls token() after the form is submitted.

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (id: string) => void;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile; __tsLoad?: () => void }
}

export type Captcha = {
  /** Runs the check and resolves with a fresh token. */
  token: () => Promise<string>;
  /** Stops a check in progress (the visitor closed the overlay). */
  cancel: () => void;
  /** Tokens are single use: call after every submit attempt. */
  reset: () => void;
  destroy: () => void;
};

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsLoad';
let scriptReady: Promise<void> | null = null;
function loadScript() {
  if (!scriptReady) {
    scriptReady = new Promise(resolve => {
      // Not just `window.turnstile`: an element with id="turnstile" would also show up under that name.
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
  let destroyed = false;
  let pending: { res: (t: string) => void; rej: (e: Error) => void; timer: ReturnType<typeof setTimeout> } | null = null;
  let stale = false; // the widget has run (or failed) and must be reset before it can run again

  const settle = (t: string | null, err?: Error) => {
    const p = pending; pending = null;
    if (!p) return;
    clearTimeout(p.timer);
    if (err) p.rej(err); else p.res(t as string);
  };

  const ready: Promise<string> = fetch('/api/config')
    .then(r => r.json())
    .then(async ({ turnstileSiteKey }: { turnstileSiteKey?: string }) => {
      if (!turnstileSiteKey) throw new Error('Turnstile site key is not set');
      await loadScript();
      if (destroyed) throw new Error('captcha-destroyed');
      return window.turnstile!.render(box, {
        sitekey: turnstileSiteKey,
        appearance: 'execute',
        execution: 'execute',
        theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
        callback: (t: string) => settle(t),
        'expired-callback': () => { stale = true; },
        'error-callback': () => { stale = true; settle(null, new Error('captcha-error')); return true; },
      });
    });
  ready.catch((err: Error) => { if (!destroyed) console.error(err); });

  return {
    async token() {
      settle(null, new Error('captcha-superseded'));
      const id = await ready;
      return new Promise<string>((res, rej) => {
        // Give up after 2 minutes so the form never hangs.
        const timer = setTimeout(() => settle(null, new Error('captcha-timeout')), 120000);
        pending = { res, rej, timer };
        if (stale) window.turnstile!.reset(id);
        stale = true;
        window.turnstile!.execute(id);
      });
    },
    cancel() {
      settle(null, new Error('captcha-cancelled'));
      ready.then(id => { window.turnstile!.reset(id); stale = false; }, () => {});
    },
    reset() {
      ready.then(id => { window.turnstile!.reset(id); stale = false; }, () => {});
    },
    destroy() {
      destroyed = true;
      settle(null, new Error('captcha-destroyed'));
      ready.then(id => { try { window.turnstile!.remove(id); } catch {} }, () => {});
    },
  };
}
