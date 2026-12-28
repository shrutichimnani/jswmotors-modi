'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { COUNTRIES, HOME, splitCode, type Country } from '@/lib/phone';
import { placePanel, type FieldProps } from './Pickers';
import p from './Pickers.module.css';
import s from './PhoneField.module.css';

const names = new Intl.DisplayNames('en', { type: 'region' });
const nameOf = (c: Country) => names.of(c.iso) ?? c.iso;
// Other things people type when they look for these countries.
const ALSO: Record<string, string> = { US: 'usa america', GB: 'uk britain england scotland wales', AE: 'uae dubai abu dhabi', KR: 'korea', CZ: 'czech republic', TR: 'turkey', NL: 'holland' };
/** "uk" means the United Kingdom before Ukraine. */
const isExact = (c: Country, q: string) => c.iso.toLowerCase() === q || (ALSO[c.iso] ?? '').split(' ').includes(q);
const flag = (c: Country) => `/assets/flags/${c.iso.toLowerCase()}.svg`;

/** Phone number with a country picker (flag and code). Goes inside a form field, just before its label.
    Sends "+code number"; a number pasted or filled in with its own country code sets the country. */
export default function PhoneField({ id, name, invalid, onPick, onLeave }: FieldProps) {
  const [at, setAt] = useState(HOME);
  const [number, setNumber] = useState('');
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const value = (n: string, c: Country) => (!n.trim() ? '' : /^\s*(\+|00)/.test(n) ? n : `+${c.code} ${n}`);
  const inField = (t: EventTarget | null) => button.current!.parentElement!.contains(t as Node | null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      const to = e.type === 'focusin' || e.type === 'pointerdown' ? e.target : null;
      if (!button.current!.parentElement!.contains(to as Node | null)) setOpen(false);
    };
    addEventListener('pointerdown', outside);
    addEventListener('focusin', outside);
    return () => { removeEventListener('pointerdown', outside); removeEventListener('focusin', outside); };
  }, [open]);

  const type = (v: string) => {
    const typed = v.replace(/[^\d+\s().-]/g, '');
    const split = splitCode(typed, at);
    if (split) setAt(split.country);
    setNumber(split ? split.digits : typed);
    onPick();
  };
  const pick = (c: Country) => { setAt(c); setOpen(false); onPick(); input.current!.focus(); };

  return (
    <>
      <button ref={button} type="button" className={s.country} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? `${id}-countries` : undefined}
        aria-label={`Country code: ${nameOf(at)} +${at.code}`} onClick={() => setOpen(!open)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny flag */}
        <img src={flag(at)} alt="" width="21" height="14" /><span>+{at.code}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && <Countries id={`${id}-countries`} current={at} field={button} pick={pick} close={() => { setOpen(false); button.current!.focus(); }} />}
      <input type="hidden" name={name} value={value(number, at)} />
      <input ref={input} id={id} className={s.number} value={number} placeholder=" " required type="tel" inputMode="tel" autoComplete="tel" maxLength={24}
        aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined}
        onChange={e => type(e.target.value)} onBlur={e => { if (!inField(e.relatedTarget)) onLeave(value(number, at)); }} />
    </>
  );
}

function Countries({ id, current, field, pick, close }: { id: string; current: Country; field: React.RefObject<HTMLButtonElement | null>; pick: (c: Country) => void; close: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(current.iso);
  const panel = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  // India first, then A to Z
  const [all] = useState(() => [HOME, ...COUNTRIES.filter(c => c !== HOME).sort((a, b) => nameOf(a).localeCompare(nameOf(b)))]);

  const q = query.trim().toLowerCase();
  const digits = q.replace(/^(\+|00)/, '');
  const shown = !q ? all : /^\d+$/.test(digits)
    ? all.filter(c => c.code.startsWith(digits))
    : all.filter(c => [nameOf(c), ALSO[c.iso] ?? ''].some(t => t.toLowerCase().split(/[\s-]+/).some((_, i, w) => w.slice(i).join(' ').startsWith(q))) || c.iso.toLowerCase() === q)
      .sort((a, b) => Number(isExact(b, q)) - Number(isExact(a, q)));
  const index = Math.max(shown.findIndex(c => c.iso === active), 0);

  useEffect(() => {
    placePanel(panel.current!, field.current!);
    // On touch screens the keyboard would cover the list, so it only opens when the search is tapped.
    if (matchMedia('(pointer:fine)').matches) search.current!.focus({ preventScroll: true });
  }, [field]);
  // keep the highlighted country in view inside the list, without moving the page
  useEffect(() => {
    const row = panel.current!.querySelector<HTMLElement>('[data-at]'), list = row?.parentElement;
    if (!row || !list) return;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop - 6;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight + 6;
  }, [index, query]);

  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowDown: index + 1, ArrowUp: index - 1, PageDown: index + 6, PageUp: index - 6 }[e.key];
    if (to !== undefined) { e.preventDefault(); if (shown.length) setActive(shown[Math.min(Math.max(to, 0), shown.length - 1)].iso); }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown.length) pick(shown[index]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  };

  return (
    // the page's smooth scrolling listens for the wheel on the window
    <div ref={panel} id={id} className={`${p.vars} ${p.panel} ${s.panel}`} role="dialog" aria-label="Choose a country" onKeyDown={onKeyDown} onWheel={e => e.stopPropagation()}>
      <input ref={search} className={s.search} type="text" value={query} placeholder="Search country or code" autoComplete="off" autoCorrect="off" spellCheck={false}
        role="combobox" aria-label="Search country or code" aria-expanded="true" aria-controls={`${id}-list`} aria-activedescendant={shown.length ? `${id}-${shown[index].iso}` : undefined}
        onChange={e => { setQuery(e.target.value); setActive(''); }} />
      <ul id={`${id}-list`} role="listbox" aria-label="Countries" className={`${p.list} ${s.list}`}>
        {shown.map((c, i) => (
          <li key={c.iso} id={`${id}-${c.iso}`} role="option" aria-selected={c.iso === current.iso} data-at={i === index || undefined}
            onMouseDown={e => e.preventDefault()} onClick={() => pick(c)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny flag, loaded only when its row is near */}
            <img src={flag(c)} alt="" width="21" height="14" loading="lazy" /><span className={s.name}>{nameOf(c)}</span><span className={s.code}>+{c.code}</span>
          </li>
        ))}
      </ul>
      {!shown.length && <p className={s.none} role="status">No country found</p>}
    </div>
  );
}
