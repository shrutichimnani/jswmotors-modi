import type { ReactNode } from 'react';

/** Shell for the Privacy Policy and Terms pages: plain header, the document, and a short footer. */
export default function LegalPage({ title, updated, footerLink, children }: { title: string; updated: string; footerLink?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="bgimg"></div>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="/" aria-label="JSW Motors home"><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></a>
        <a className="btn-pill" href="/#register">Register Interest</a>
      </header>

      <main>
        <h1>{title}</h1>
        <div className="rule"></div>
        <p className="meta">Last updated: {updated}</p>
        {children}
      </main>

      <footer>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="/"><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></a>
        {footerLink}
        <span>© 2026 JSW Motors · Brought closer to you by Gautam Modi Group · Owned by Modi Agencies Private Limited</span>
      </footer>
    </>
  );
}
