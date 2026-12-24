'use client';
import { useEffect } from 'react';
import { syncBrowserBar, toggleTheme } from '@/lib/theme';

/** Light/dark switch in the header. CSS picks the icon, so it is right before any script runs. */
export default function ThemeToggle() {
  useEffect(syncBrowserBar, []);
  return (
    <button type="button" className="theme-btn" aria-label="Switch between light and dark mode" title="Light / dark mode" onClick={toggleTheme}>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
    </button>
  );
}
