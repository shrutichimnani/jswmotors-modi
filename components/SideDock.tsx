'use client';
import { useEffect, useState } from 'react';
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from './icons';
import { PHONE, WHATSAPP } from '@/lib/locations';
import { TEST_DRIVE } from '@/lib/nav';

/** Quick contact panel on the right edge. Starts open where there is margin for it, tucked away on smaller screens. */
export default function SideDock() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Depends on the screen, so it can only be decided in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(innerWidth >= 1024);
  }, []);

  return (
    <aside className="dock" data-open={open || undefined} aria-label="Quick contact">
      <button type="button" className="dock-tab" aria-expanded={open} aria-controls="dock-items"
        aria-label={open ? 'Hide contact options' : 'Show contact options'} onClick={() => setOpen(o => !o)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <div className="dock-items" id="dock-items" inert={!open}>
        <a {...TEST_DRIVE} data-test-drive="side-panel-popup"><CalendarIcon /><span>Book a{' '}<br />Test Drive</span></a>
        <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>WhatsApp</span></a>
        <a href={PHONE.href}><PhoneIcon /><span>Call Now</span></a>
      </div>
    </aside>
  );
}
