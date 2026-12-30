'use client';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { trackLead } from '@/lib/analytics';
import { createCaptcha, type Captcha } from '@/lib/captcha';
import { FIELDS, MESSAGE_MAX, PURPOSES, RULES, firstDriveDate, type LeadField, type Purpose } from '@/lib/lead-fields';
import { SHOWROOMS } from '@/lib/locations';
import { leadOrigin } from '@/lib/origin';
import { phoneNumber } from '@/lib/phone';
import { d } from '@/lib/reveal';
import { ArrowLong } from './icons';
import PhoneField from './PhoneField';
import { DateField, SelectField } from './Pickers';
import s from './LeadForm.module.css';

type Errors = Partial<Record<LeadField | 'consent', boolean>>;

const COPY: Record<Purpose, { submit: string; success: string }> = {
  'test-drive': { submit: 'Book a Test Drive', success: 'We’ve received your request. Our team will call you to confirm your test drive.' },
  'pre-reservation': { submit: 'Pre-Reserve', success: 'We’ve received your pre-reservation request. Our team will call you with the next steps.' },
  contact: { submit: 'Send Message', success: 'We’ve received your details and our team will be in touch.' },
};

type Props = {
  /** Sent to the server so leads can be told apart. */
  source: 'vision-page' | 'combat-page' | 'combat-hero' | 'contact-us-page' | 'nav-popup' | 'side-panel-popup';
  /** The purposes offered, first one selected. With only one there are no tabs. */
  purposes?: Purpose[];
  /** "bar" is the wide card across the bottom of the Combat hero. */
  layout?: 'box' | 'bar';
  /** Reveal delay for the form itself (omit when the whole box reveals instead). */
  formDelay?: number;
  /** Reveal delay for the whole box. */
  boxDelay?: number;
  /** Heading and intro shown above the form, inside the box. */
  children?: ReactNode;
};

const dateError = () =>
  `Pick ${new Date(firstDriveDate()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })} or later`;

const ALL = PURPOSES.map(p => p.value);

/** The one enquiry form: the visitor picks a purpose (test drive, pre-reservation or contact) and the questions follow.
    Handles validation, Turnstile and submission to /api/submit. */
export default function LeadForm({ source, purposes = ALL, layout = 'box', formDelay, boxDelay, children }: Props) {
  const uid = useId(); // a page can hold more than one of these forms
  const [purpose, setPurpose] = useState<Purpose>(purposes[0]);
  const box = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const turnstile = useRef<HTMLDivElement>(null);
  const captcha = useRef<Captcha | null>(null);
  const [errors, setErrors] = useState<Errors>({});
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

  const setErr = (k: keyof Errors, v: boolean) => setErrors(e => (!!e[k] === v ? e : { ...e, [k]: v }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(form.current!);
    const value = (id: LeadField) => String(data.get(id) ?? '').trim();
    const asked = FIELDS[purpose];
    const next: Errors = { consent: !data.has('consent') };
    asked.forEach(id => { next[id] = !RULES[id](value(id)); });
    setErrors(next);
    const wrong = [...asked, 'consent' as const].find(id => next[id]);
    if (wrong) { document.getElementById(uid + wrong)!.focus(); return; }

    const formData = {
      purpose,
      ...Object.fromEntries(asked.map(id => [id, value(id)])),
      mobileNumber: phoneNumber(value('mobileNumber')),
      formSource: source,
      ...leadOrigin(),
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
    trackLead(source, purpose);
    captcha.current?.reset();
    setBusy(false);
    setErrors({});
    setDone(true);
  }

  const closeCheck = () => captcha.current?.cancel();

  type El = HTMLInputElement | HTMLTextAreaElement;
  const input = (id: LeadField) => ({
    id: uid + id,
    name: id,
    'aria-invalid': errors[id] || undefined,
    'aria-describedby': errors[id] ? `${uid}${id}-error` : undefined,
    onBlur: (e: React.FocusEvent<El>) => setErr(id, !RULES[id](e.currentTarget.value)),
    onInput: () => {
      setErr(id, false);
    },
  });
  const picker = (id: LeadField) => ({
    id: uid + id,
    name: id,
    invalid: errors[id],
    onPick: () => setErr(id, false),
    onLeave: (v: string) => setErr(id, !RULES[id](v)),
  });
  const f = (id: LeadField, extra = '') => `f ${extra} ${errors[id] ? 'err' : ''}`;
  const tail = (id: LeadField, label: string, error: string) => <><label id={`${uid}${id}-label`} htmlFor={uid + id}>{label}</label><small id={`${uid}${id}-error`}>{error}</small></>;

  return (
    <div className={`box ${layout === 'bar' ? s.bar : s.stack}`} ref={box} {...(boxDelay !== undefined && { 'data-r': '', style: d(boxDelay) })}>
      {children}
      <div className={s.wrap}>
      <form ref={form} data-form={layout} data-purpose={purpose} noValidate onSubmit={onSubmit} inert={checking} {...(formDelay !== undefined && { 'data-r': '', style: d(formDelay) })}>
        {purposes.length > 1 && <fieldset className={s.tabs} disabled={busy}>
          <legend className={s.legend}>What can we help you with?</legend>
          {PURPOSES.filter(p => purposes.includes(p.value)).map(p => (
            <label key={p.value}>
              <input type="radio" name="purpose" value={p.value} checked={p.value === purpose} onChange={() => { setPurpose(p.value); setErrors({}); setFormError(''); }} />
              <span>{p.label}</span>
            </label>
          ))}
        </fieldset>}
        <div className={s.fields}>
          <div className={f('fullName', s.name)}><input {...input('fullName')} placeholder=" " required autoComplete="name" maxLength={100} />{tail('fullName', 'Full Name', 'Please enter your name')}</div>
          <div className={f('mobileNumber')}><PhoneField {...picker('mobileNumber')} />{tail('mobileNumber', 'Phone Number', 'Enter a valid phone number')}</div>
          <div className={f('email')}><input {...input('email')} placeholder=" " type="email" autoComplete="email" maxLength={120} />{tail('email', 'Email (optional)', 'Enter a valid email')}</div>
          {purpose === 'test-drive' && <>
            <div className={f('showroom', s.in)}>
              <SelectField {...picker('showroom')} options={SHOWROOMS} />
              {tail('showroom', 'Location', 'Please choose a location')}
            </div>
            <div className={f('testDriveDate', s.in)}>
              <DateField {...picker('testDriveDate')} first={firstDriveDate} />
              {tail('testDriveDate', 'Test Drive Date', errors.testDriveDate ? dateError() : '')}
            </div>
          </>}
          {purpose === 'contact' && <div className={f('message', `${s.message} ${s.in}`)}>
            <textarea {...input('message')} placeholder=" " maxLength={MESSAGE_MAX} rows={1} />{tail('message', 'How can we help? (optional)', 'Please keep your message under 500 characters')}
          </div>}
          <label className={errors.consent ? 'consent err' : 'consent'}>
            <input type="checkbox" id={uid + 'consent'} name="consent" onChange={() => setErr('consent', false)} />
            <span>I agree to Gautam Modi Group contacting me about my request and JSW Motors launches, reservations and offers by phone, SMS, WhatsApp or email. See our <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
          </label>
          <button className="submit" type="submit" ref={submitBtn} disabled={busy}>{COPY[purpose].submit} <ArrowLong /></button>
          <p className="formerr" role="alert" hidden={!formError}>{formError}</p>
        </div>
      </form>
      <div className={s.overlay} data-open={checking || undefined} aria-hidden={!checking}
        onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); closeCheck(); } }}
        onClick={e => { if (e.target === e.currentTarget) closeCheck(); }}>
        <div className={s.card} ref={card} role="dialog" aria-modal="true" aria-labelledby={`${source}-check`} tabIndex={-1}>
          <p className={s.title} id={`${source}-check`}>Quick security check</p>
          <p className={s.text}>This only takes a moment.</p>
          <div className={s.widget} ref={turnstile}></div>
          <button type="button" className={s.cancel} onClick={closeCheck}>Cancel</button>
        </div>
      </div>
      </div>
      <div className="ok" role="status">{done && <><h3>Thank you.</h3><p>{COPY[purpose].success}</p></>}</div>
    </div>
  );
}
