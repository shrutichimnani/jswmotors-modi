'use client';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { trackLead } from '@/lib/analytics';
import { createCaptcha, type Captcha } from '@/lib/captcha';
import { SHOWROOMS } from '@/lib/locations';
import { d } from '@/lib/reveal';
import { ArrowLong } from './icons';
import s from './LeadForm.module.css';

type Field = 'fname' | 'fphone' | 'fcity' | 'femail' | 'fshowroom';
const RULES: Record<Field, (v: string) => boolean> = {
  fname: v => v.trim().length > 1,
  fphone: v => { const n = v.replace(/\D/g, ''); return n.length === 10 || (n.length === 12 && n.startsWith('91')); },
  fcity: v => v.trim().length > 1,
  femail: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  fshowroom: v => SHOWROOMS.some(s => s.value === v),
};
const NO_ERRORS = { fname: false, fphone: false, fcity: false, femail: false, fshowroom: false, consent: false };
const NAMES: Record<Field, string> = { fname: 'name', fphone: 'mobile', fcity: 'city', femail: 'email', fshowroom: 'showroom' };

type Props = {
  /** Sent to the server so leads can be told apart. */
  source: 'home-page' | 'combat-page' | 'contact-us-page';
  /** The last question. Every form also asks for name, mobile and email (optional). */
  ask?: 'city' | 'showroom';
  submitLabel: string;
  success: { title: string; text: string };
  /** Reveal delay for the form itself (omit when the whole box reveals instead). */
  formDelay?: number;
  /** Reveal delay for the whole box. */
  boxDelay?: number;
  /** Heading and intro shown above the form, inside the box. */
  children?: ReactNode;
};

/** The Book a Test Drive form: validation, Turnstile and submission to /api/submit. */
export default function LeadForm({ source, ask = 'city', submitLabel, success, formDelay, boxDelay, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const turnstile = useRef<HTMLDivElement>(null);
  const captcha = useRef<Captcha | null>(null);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  // The security check opens over a blurred form once the form is submitted.
  const [checking, setChecking] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const submitBtn = useRef<HTMLButtonElement>(null);

  // Toggled directly: the reveal script adds a "show" class to this box that React must not wipe.
  useEffect(() => { box.current?.classList.toggle('done', done); }, [done]);

  const refocus = useRef(false);
  useEffect(() => {
    if (checking) card.current?.focus();
    // The form is inert while the check is open, so focus can only go back once it has closed.
    else if (refocus.current) { refocus.current = false; submitBtn.current?.focus(); }
  }, [checking]);

  useEffect(() => {
    const c = createCaptcha(turnstile.current!);
    captcha.current = c;
    return () => { c.destroy(); captcha.current = null; };
  }, []);

  const asked: Field[] = ['fname', 'fphone', 'femail', ask === 'showroom' ? 'fshowroom' : 'fcity'];
  const field = (id: Field) => form.current!.elements.namedItem(NAMES[id]) as HTMLInputElement | HTMLSelectElement;
  const setErr = (k: keyof typeof NO_ERRORS, v: boolean) => setErrors(e => (e[k] === v ? e : { ...e, [k]: v }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = { ...NO_ERRORS };
    asked.forEach(id => { next[id] = !RULES[id](field(id).value); });
    next.consent = !(form.current!.querySelector('#fconsent') as HTMLInputElement).checked;
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    const formData = {
      fullName: field('fname').value.trim(),
      mobileNumber: field('fphone').value.replace(/[^0-9]/g, '').slice(-10),
      email: field('femail').value.trim(),
      ...(ask === 'showroom' ? { showroom: field('fshowroom').value } : { city: field('fcity').value.trim() }),
      formSource: source,
    };
    setFormError('');
    setBusy(true);
    let token: string;
    setChecking(true);
    try {
      token = await captcha.current!.token();
      // Leave Cloudflare's tick in view for a moment before the overlay closes.
      await new Promise(r => setTimeout(r, 450));
    } catch (err) {
      setChecking(false);
      setBusy(false);
      refocus.current = true;
      if ((err as Error).message === 'captcha-cancelled') return;
      console.error(err);
      setFormError('Please complete the security check and try again.');
      return;
    }
    setChecking(false);
    try {
      // The server checks the Turnstile token, then sends the lead to Google Sheets and n8n.
      const res = await fetch('/api/submit', { method: 'POST', body: JSON.stringify({ ...formData, token }), headers: { 'Content-Type': 'application/json' } });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || 'Submission was not accepted');
    } catch (err) {
      console.error(err);
      captcha.current?.reset();
      const msg = (err as Error).message;
      setFormError(msg && /check|security|details|Too many/.test(msg) ? msg : 'Something went wrong, please try again.');
      setBusy(false);
      return;
    }
    trackLead(source);
    captcha.current?.reset();
    setBusy(false);
    form.current!.reset();
    setErrors(NO_ERRORS);
    setDone(true);
  }

  const closeCheck = () => captcha.current?.cancel();

  const input = (id: Field) => ({
    id,
    placeholder: ' ',
    required: id !== 'femail',
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => setErr(id, !RULES[id](e.currentTarget.value)),
    onInput: (e: React.FormEvent<HTMLInputElement>) => {
      if (id === 'fphone') e.currentTarget.value = e.currentTarget.value.replace(/[^\d+\s-]/g, '');
      setErr(id, false);
    },
  });
  const f = (id: Field) => (errors[id] ? 'f err' : 'f');

  return (
    <div className="box" id="box" ref={box} {...(boxDelay !== undefined && { 'data-r': '', style: d(boxDelay) })}>
      {children}
      <div className={s.wrap}>
      <form id="form" ref={form} noValidate onSubmit={onSubmit} inert={checking} {...(formDelay !== undefined && { 'data-r': '', style: d(formDelay) })}>
        <div className={f('fname')}><input {...input('fname')} name="name" autoComplete="name" /><label htmlFor="fname">Full Name</label><small>Please enter your name</small></div>
        <div className={f('fphone')}><input {...input('fphone')} name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} /><label htmlFor="fphone">Mobile Number</label><small>Enter a valid 10-digit mobile number</small></div>
        <div className={f('femail')}><input {...input('femail')} name="email" type="email" autoComplete="email" maxLength={120} /><label htmlFor="femail">Email (optional)</label><small>Enter a valid email address or leave it empty</small></div>
        {ask === 'city'
          ? <div className={f('fcity')}><input {...input('fcity')} name="city" autoComplete="address-level2" /><label htmlFor="fcity">City</label><small>Please enter your city</small></div>
          : <div className={f('fshowroom')}>
            <select id="fshowroom" name="showroom" required defaultValue="" onBlur={e => setErr('fshowroom', !e.currentTarget.value)} onChange={() => setErr('fshowroom', false)}>
              <option value="" disabled hidden></option>
              {SHOWROOMS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <label htmlFor="fshowroom">Location</label>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            <small>Please choose a showroom</small>
          </div>}
        <button className="submit" type="submit" ref={submitBtn} disabled={busy}>{submitLabel} <ArrowLong /></button>
        <label className={errors.consent ? 'consent err' : 'consent'} id="consent">
          <input type="checkbox" id="fconsent" onChange={() => setErr('consent', false)} />
          <span>I agree to Gautam Modi Group contacting me about my test drive and JSW Motors launches, reservations and offers by phone, SMS, WhatsApp or email. See our <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
        </label>
        <p className="formerr" id="formError" role="alert" hidden={!formError}>{formError}</p>
      </form>
      <div className={s.overlay} data-open={checking || undefined} aria-hidden={!checking}
        onKeyDown={e => { if (e.key === 'Escape') closeCheck(); }}
        onClick={e => { if (e.target === e.currentTarget) closeCheck(); }}>
        <div className={s.card} ref={card} role="dialog" aria-modal="true" aria-labelledby={`${source}-check`} tabIndex={-1}>
          <p className={s.title} id={`${source}-check`}>Quick security check</p>
          <p className={s.text}>This only takes a moment.</p>
          <div className={s.widget} ref={turnstile}></div>
          <button type="button" className={s.cancel} onClick={closeCheck}>Cancel</button>
        </div>
      </div>
      </div>
      <div className="ok" role="status"><h3>{success.title}</h3><p>{success.text}</p></div>
    </div>
  );
}
