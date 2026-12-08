import type { ReactNode } from 'react';
import { SOCIAL } from './icons';

/** The closing section of the main pages: a short sign-off, then the footer. */
export default function CloseSection({ brandHref = '/', className, children }: { brandHref?: string; className?: string; children: ReactNode }) {
  return (
    <section id="close" className={className}>
      <div className="c">{children}</div>
      <footer>
        {/* eslint-disable-next-line @next/next/no-img-element -- small logo, recoloured by CSS */}
        <a href={brandHref}><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></a>
        <div className="mid"><a href="/privacy-policy">Privacy Policy</a><a href="/terms-and-conditions">T&amp;C</a></div>
        <div className="soc"><span>Follow us</span>
          {SOCIAL.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>{s.icon}</a>)}
        </div>
        <div className="copy">© 2026 JSW Motors · Brought closer to you by Gautam Modi Group</div>
        <div className="copy owner">Owned by Modi Agencies Private Limited</div>
      </footer>
    </section>
  );
}
