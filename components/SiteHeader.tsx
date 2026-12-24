'use client';
import { useEffect, useRef, useState } from 'react';
import type { PageName } from './PageMotion';
import ThemeToggle from './ThemeToggle';
import { LANDING, NAV } from '@/lib/nav';

// Sections with a dark photo behind them: the header keeps its dark style while it sits over one.
const DARK_ZONES = '#hero:has(.hero-video),#c-hero,#people';

type Props = {
  page: PageName;
  /** The form the header button goes to. */
  registerHref: string;
  /** Whether the page opens with the header over a dark photo (avoids a flash before the script runs). */
  startsOnDark: boolean;
  vignette?: boolean;
};

/** Scroll progress bar, page furniture, the fixed header and the phone/tablet menu. */
export default function SiteHeader({ page, registerHref, startsOnDark, vignette = true }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(startsOnDark);
  const bar = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);

  // progress bar, "scrolled" style, dark-zone detection
  useEffect(() => {
    const ac = new AbortController();
    const zones = [...document.querySelectorAll(DARK_ZONES)];
    const render = () => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.current!.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setScrolled(y > 40);
    };
    let t = 0;
    const upd = () => {
      t = 0;
      const h = header.current!.offsetHeight;
      setOnDark(zones.some(z => { const r = z.getBoundingClientRect(); return r.top <= h && r.bottom > h; }));
    };
    const opts = { passive: true, signal: ac.signal };
    addEventListener('scroll', render, opts);
    addEventListener('resize', render, { signal: ac.signal });
    addEventListener('load', render, { signal: ac.signal });
    addEventListener('scroll', () => { if (!t) t = requestAnimationFrame(upd); }, opts);
    addEventListener('resize', upd, { signal: ac.signal });
    render();
    upd();
    return () => { ac.abort(); cancelAnimationFrame(t); };
  }, []);

  // phone / tablet menu
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => {
    const ac = new AbortController();
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); }, { signal: ac.signal });
    addEventListener('resize', () => { if (innerWidth > 900) setOpen(false); }, { signal: ac.signal });
    return () => { ac.abort(); document.body.classList.remove('menu-open'); };
  }, []);
  const close = () => setOpen(false);

  const headerClass = [scrolled && 'scrolled', onDark && 'on-dark'].filter(Boolean).join(' ') || undefined;
  // On its own page a link glides back to the top instead of reloading (Contact has no #hero, so it reloads).
  const hrefFor = (n: (typeof NAV)[number]) => (n.page === page && page !== 'contact' ? '#hero' : n.href);
  const current = (n: (typeof NAV)[number]) => (n.page === page ? 'page' as const : undefined);

  return (
    <>
      <div className="progress" id="progress" ref={bar}></div>
      {vignette && <div className="vignette"></div>}
      <div className="grain"></div>

      <header id="top" ref={header} className={headerClass}>
        <a className="brand" href={hrefFor(LANDING)} onClick={close} aria-label="JSW Motors home">
          {/* eslint-disable-next-line @next/next/no-img-element -- small logo, sized and recoloured by CSS */}
          <img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" />
        </a>
        <nav className="links" aria-label="Primary">
          {NAV.map(n => <a key={n.page} href={hrefFor(n)} aria-current={current(n)}>{n.label}</a>)}
        </nav>
        <div className="hr">
          <ThemeToggle />
          <a className="btn-pill" href={registerHref}><span className="long">Book a </span>Test Drive</a>
          <button className="menu-btn" id="menuBtn" type="button" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(o => !o)}><i></i><i></i></button>
        </div>
      </header>

      <nav className="mnav" id="mnav" aria-label="Menu" aria-hidden={!open}>
        {NAV.map(n => <a key={n.page} className="l" href={hrefFor(n)} aria-current={current(n)} onClick={close}>{n.label}</a>)}
        <a className="reg" href={registerHref} onClick={close}>Book a Test Drive</a>
        <small>JSW Motors · Brought closer to you by Gautam Modi Group</small>
      </nav>
    </>
  );
}
