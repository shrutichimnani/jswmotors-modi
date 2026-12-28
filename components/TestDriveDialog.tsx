'use client';
import { useEffect, useRef, useState } from 'react';
import { rememberOrigin } from '@/lib/origin';
import LeadForm from './LeadForm';
import s from './TestDriveDialog.module.css';

/** The test drive form as a pop-up. Any link with data-test-drive opens it; without JavaScript the link still goes to the form on the Combat page. */
export default function TestDriveDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [form, setForm] = useState(0); // 0: not opened yet, so nothing is loaded for it
  const [source, setSource] = useState<'nav-popup' | 'side-panel-popup'>('nav-popup');
  const pressedOutside = useRef(false);

  useEffect(rememberOrigin, []);

  useEffect(() => {
    const ac = new AbortController();
    document.addEventListener('click', e => {
      const link = (e.target as Element).closest?.<HTMLElement>('[data-test-drive]');
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      setSource(link.dataset.testDrive === 'side-panel-popup' ? 'side-panel-popup' : 'nav-popup');
      // What was typed is kept if the pop-up is closed and reopened; after a request is sent it starts afresh.
      const sent = dialog.current!.querySelector('.done');
      setForm(n => (n === 0 || sent ? n + 1 : n));
      dialog.current!.showModal();
      title.current!.focus();
    }, { signal: ac.signal });
    return () => ac.abort();
  }, []);

  const close = () => dialog.current!.close();

  return (
    <dialog ref={dialog} className={s.dialog} aria-labelledby="test-drive-title"
      // the page's smooth scrolling listens for the wheel on the window
      onWheel={e => e.stopPropagation()}
      onPointerDown={e => { pressedOutside.current = e.target === e.currentTarget && !e.currentTarget.querySelector('[aria-expanded=true]'); }}
      onClick={e => { if (pressedOutside.current && e.target === e.currentTarget) close(); }}>
      <div className={s.sheet}>
        <h2 ref={title} id="test-drive-title" className="wide" tabIndex={-1}>Book a Test Drive.</h2>
        <button type="button" className={s.close} aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        {form > 0 && <LeadForm key={form} source={source} purposes={['test-drive']} />}
      </div>
    </dialog>
  );
}
