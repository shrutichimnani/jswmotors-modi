import type { ReactNode } from 'react';
import { LANDING, TEST_DRIVE } from '@/lib/nav';
import ContactNumbers from './ContactNumbers';
import ThemeToggle from './ThemeToggle';

/** Shell for the Privacy Policy and Terms pages: plain header, the document, and a short footer. */
export default function LegalPage({ title, updated, footerLink, children }: { title: string; updated: string; footerLink?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="bgimg"></div>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href={LANDING.href} aria-label="JSW Motors home"><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></a>
        <div className="head-acts">
          <ThemeToggle />
          <a className="btn-pill" {...TEST_DRIVE}><span className="long">Book a </span>Test Drive</a>
        </div>
      </header>

      <main>
        <h1>{title}</h1>
        <div className="rule"></div>
        <p className="meta">Last updated: {updated}</p>
        {children}
      </main>

      <footer>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href={LANDING.href}><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></a>
        {footerLink}
        <a href="/privacy-policy#cookies" data-cookie-settings="" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>Cookie Settings</a>
        <ContactNumbers />
        <span>© 2026 JSW Motors · Brought closer to you by Gautam Modi Group · Owned by Modi Agencies Private Limited</span>
      </footer>
    </>
  );
}
