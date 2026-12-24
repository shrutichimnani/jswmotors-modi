// Light or dark colours. Light is the default; dark shows only when the visitor switches to it.
// The choice lives on <html data-theme="dark"> (styles: app/styles/theme-dark.css) and is remembered in the browser.
export const THEME_KEY = 'theme';
const BAR = { light: '#ebeae6', dark: '#0b0d0e' };

/** Runs in <head> before the page paints, so a dark page never flashes light first. */
export const THEME_SCRIPT = `try{if(localStorage.getItem('${THEME_KEY}')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export const isDark = () => document.documentElement.dataset.theme === 'dark';

/** Matches the phone browser's own bar to the page. */
export function syncBrowserBar() {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[isDark() ? 'dark' : 'light']);
}

export function toggleTheme() {
  const apply = () => {
    if (isDark()) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = 'dark';
    syncBrowserBar();
  };
  const next = isDark() ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: applies to this page only */ }
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
  else apply();
}
