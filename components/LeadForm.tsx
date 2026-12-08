'use client';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createCaptcha, type Captcha } from '@/lib/captcha';
import { d } from '@/lib/reveal';
import { ArrowLong } from './icons';
import s from './LeadForm.module.css';

type Field = 'fname' | 'fphone' | 'fcity';
const RULES: Record<Field, (v: string) => boolean> = {
  fname: v => v.trim().length > 1,
  fphone: v => { const n = v.replace(/\D/g, ''); return n.length === 10 || (n.length === 12 && n.startsWith('91')); },
  fcity: v => v.trim().length > 1,
};
const NO_ERRORS = { fname: false, fphone: false, fcity: false, consent: false };

type Props = {
  /** Sent to the server so leads can be told apart. */
  source: 'home-page' | 'combat-page' | 'contact-us-page';
  submitLabel: string;
  success: { title: string; text: string };
  /** Reveal delay for the form itself (omit when the whole box reveals instead). */
  formDelay?: number;
  /** Reveal delay for the whole box. */
  boxDelay?: number;
  /** Heading and intro shown above the form, inside the box. */
  children?: ReactNode;
};

/** The Register Interest form: validation, Turnstile and submission to /api/submit. */
export default function LeadForm({ source, submitLabel, success, formDelay, boxDelay, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const turnstile = useRef<HTMLDivElement>(null);
  const captcha = useRef<Captcha | null>(null);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  // The security check opens over a blurred form once Register Interest is clicked.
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

  const field = (id: Field) => form.current!.elements.namedItem(id === 'fname' ? 'name' : id === 'fphone' ? 'mobile' : 'city') as HTMLInputElement;
  const setErr = (k: keyof typeof NO_ERRORS, v: boolean) => setErrors(e => (e[k] === v ? e : { ...e, [k]: v }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = { ...NO_ERRORS };
    (Object.keys(RULES) as Field[]).forEach(id => { next[id] = !RULES[id](field(id).value); });
    next.consent = !(form.current!.querySelector('#fconsent') as HTMLInputElement).checked;
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    const formData = {
      fullName: field('fname').value.trim(),
      mobileNumber: field('fphone').value.replace(/[^0-9]/g, '').slice(-10),
      city: field('fcity').value.trim(),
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
    required: true,
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => setErr(id, !RULES[id](e.currentTarget.value)),
    onInput: (e: React.FormEvent<HTMLInputElement>) => {
      if (id === 'fphone') e.currentTarget.value = e.currentTarget.value.replace(/[^\d+\s-]/g, '');
      setErr(id, false);
    },
  });
  const f = (id: Field, extra = '') => ['f', extra, errors[id] && 'err'].filter(Boolean).join(' ');

  return (
    <div className="box" id="box" ref={box} {...(boxDelay !== undefined && { 'data-r': '', style: d(boxDelay) })}>
      {children}
      <div className={s.wrap}>
      <form id="form" ref={form} noValidate onSubmit={onSubmit} inert={checking} {...(formDelay !== undefined && { 'data-r': '', style: d(formDelay) })}>
        <div className={f('fname')}><input {...input('fname')} name="name" autoComplete="name" /><label htmlFor="fname">Full Name</label><small>Please enter your name</small></div>
        <div className={f('fphone')}><input {...input('fphone')} name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} /><label htmlFor="fphone">Mobile Number</label><small>Enter a valid 10-digit mobile number</small></div>
        <div className={f('fcity', 'full')}><input {...input('fcity')} name="city" autoComplete="address-level2" /><label htmlFor="fcity">City</label><small>Please enter your city</small></div>
        <button className="submit" type="submit" ref={submitBtn} disabled={busy}>{submitLabel} <ArrowLong /></button>
        <label className={errors.consent ? 'consent err' : 'consent'} id="consent">
          <input type="checkbox" id="fconsent" onChange={() => setErr('consent', false)} />
          <span>I agree to Gautam Modi Group contacting me about JSW Motors launches, reservations and offers by phone, SMS, WhatsApp or email. See our <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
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
