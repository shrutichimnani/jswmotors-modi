'use client';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import s from './Pickers.module.css';

export type FieldProps = {
  /** Id of the button. The field's label must have the id `${id}-label` and its error `${id}-error`. */
  id: string;
  /** Name the value is sent under. */
  name: string;
  invalid?: boolean;
  onPick: () => void;
  /** Called with the current value when the visitor moves on from the field. */
  onLeave: (value: string) => void;
};

/** Opens a panel above its field when there isn't room below, and brings it into view. */
export function placePanel(panel: HTMLElement, field: HTMLElement) {
  const box = field.getBoundingClientRect();
  const below = innerHeight - box.bottom, above = box.top - 80; // 80: the fixed header
  if (below < panel.offsetHeight + 12 && above > below) panel.dataset.up = '';
  panel.scrollIntoView({ block: 'nearest' });
}

/** The button, the value sent with the form, and a panel that opens below it (or above, where there is more room). */
function Picker({ id, name, invalid, value, text, icon, open, setOpen, onLeave, button, kind, onKeyDown, active, children }: Omit<FieldProps, 'onPick'> & {
  value: string; text: string; icon: ReactNode; open: boolean; setOpen: (v: boolean) => void;
  button: RefObject<HTMLButtonElement | null>; kind: 'listbox' | 'dialog'; onKeyDown?: (e: KeyboardEvent) => void; active?: string; children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    placePanel(panel.current!, button.current!);
    const outside = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) setOpen(false); };
    addEventListener('pointerdown', outside);
    return () => removeEventListener('pointerdown', outside);
  }, [open, setOpen, button]);

  return (
    <div ref={root} className={s.root} data-open={open || undefined}
      onKeyDown={e => {
        if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); /* only the panel closes, not a pop-up around it */ button.current!.focus(); }
        else onKeyDown?.(e);
      }}
      onBlur={e => { if (!root.current!.contains(e.relatedTarget)) { setOpen(false); onLeave(value); } }}>
      <input type="hidden" name={name} value={value} />
      <button ref={button} type="button" id={id} className={s.button} data-picker="" data-filled={value ? '' : undefined}
        role={kind === 'listbox' ? 'combobox' : undefined} aria-haspopup={kind} aria-expanded={open} aria-controls={open ? `${id}-panel` : undefined}
        aria-activedescendant={active} aria-labelledby={`${id}-label ${id}-value`} aria-describedby={invalid ? `${id}-error` : undefined}
        data-invalid={invalid || undefined} onClick={() => setOpen(!open)}>
        <span id={`${id}-value`}>{text}</span>{icon}
      </button>
      {/* pressing inside the panel must not take focus away from the field */}
      {open && <div ref={panel} className={`${s.panel} ${kind === 'dialog' ? s.calendar : ''}`} onMouseDown={e => e.preventDefault()}>{children}</div>}
    </div>
  );
}

/** Dropdown list. Arrow keys move, Enter or Space picks. */
export function SelectField({ options, onPick, ...field }: FieldProps & { options: readonly { value: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [at, setAt] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const picked = options.findIndex(o => o.value === value);

  const show = (v: boolean) => { if (v) setAt(Math.max(picked, 0)); setOpen(v); };
  const pick = (i: number) => { setValue(options[i].value); setOpen(false); button.current!.focus(); onPick(); };
  const onKeyDown = (e: KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(true); }
      return;
    }
    const to = { ArrowDown: Math.min(at + 1, last), ArrowUp: Math.max(at - 1, 0), Home: 0, End: last }[e.key]
      ?? (/^[a-z]$/i.test(e.key) ? options.findIndex(o => o.label.toLowerCase().startsWith(e.key.toLowerCase())) : -1);
    if (to >= 0) { e.preventDefault(); setAt(to); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(at); }
  };

  return (
    <Picker {...field} value={value} text={options[picked]?.label ?? ''} open={open} setOpen={show} button={button} kind="listbox" onKeyDown={onKeyDown}
      active={open ? `${field.id}-${at}` : undefined} icon={<svg className={s.chevron} viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>}>
      <ul id={`${field.id}-panel`} role="listbox" aria-labelledby={`${field.id}-label`} className={s.list}>
        {options.map((o, i) => (
          <li key={o.value} id={`${field.id}-${i}`} role="option" aria-selected={o.value === value} data-at={i === at || undefined}
            onPointerMove={() => setAt(i)} onClick={() => pick(i)}>
            {o.label}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </li>
        ))}
      </ul>
    </Picker>
  );
}

// Dates are plain YYYY-MM-DD text, worked out in UTC so the visitor's time zone can never shift them.
const iso = (y: number, m: number, day: number) => new Date(Date.UTC(y, m, day)).toISOString().slice(0, 10);
const parts = (v: string) => v.split('-').map(Number) as [number, number, number];
const addDays = (v: string, n: number) => { const [y, m, day] = parts(v); return iso(y, m - 1, day + n); };
const addMonths = (v: string, n: number) => {
  const [y, m, day] = parts(v);
  const length = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return iso(y, m - 1 + n, Math.min(day, length));
};
const say = (v: string, o: Intl.DateTimeFormatOptions) => new Date(v).toLocaleDateString('en-IN', { ...o, timeZone: 'UTC' });
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Calendar. Arrow keys move by day and week, Page Up and Page Down by month, Enter or Space picks. */
export function DateField({ first, onPick, ...field }: FieldProps & { /** Earliest date on offer. */ first: () => string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const button = useRef<HTMLButtonElement>(null);
  const pick = (v: string) => { setValue(v); setOpen(false); button.current!.focus(); onPick(); };
  return (
    <Picker {...field} value={value} text={value && say(value, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} open={open} setOpen={setOpen} button={button} kind="dialog"
      onKeyDown={e => { if (!open && e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }}
      icon={<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14v14H5zM5 10.5h14M9 3.5V8M15 3.5V8" /></svg>}>
      <Calendar id={field.id} value={value} min={first()} pick={pick} />
    </Picker>
  );
}

function Calendar({ id, value, min, pick }: { id: string; value: string; min: string; pick: (v: string) => void }) {
  const [at, setAt] = useState(value || min);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => { grid.current!.focus({ preventScroll: true }); }, []);

  const go = (v: string) => setAt(v < min ? min : v);
  const [y, m] = parts(at);
  const lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells = Array.from({ length: Math.ceil((lead + length) / 7) * 7 }, (_, i) => (i < lead || i >= lead + length ? null : iso(y, m - 1, i - lead + 1)));
  const atStart = at.slice(0, 7) <= min.slice(0, 7);

  const onKeyDown = (e: KeyboardEvent) => {
    const weekday = new Date(at).getUTCDay();
    const to = {
      ArrowLeft: () => addDays(at, -1), ArrowRight: () => addDays(at, 1), ArrowUp: () => addDays(at, -7), ArrowDown: () => addDays(at, 7),
      Home: () => addDays(at, -weekday), End: () => addDays(at, 6 - weekday), PageUp: () => addMonths(at, -1), PageDown: () => addMonths(at, 1),
    }[e.key];
    if (to) { e.preventDefault(); go(to()); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(at); }
  };

  return (
    <div id={`${id}-panel`} role="dialog" aria-labelledby={`${id}-label`}>
      <div className={s.head}>
        <p id={`${id}-month`} aria-live="polite">{say(at, { month: 'long', year: 'numeric' })}</p>
        <button type="button" aria-label="Previous month" aria-disabled={atStart} onClick={() => { if (!atStart) go(addMonths(at, -1)); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" /></svg></button>
        <button type="button" aria-label="Next month" onClick={() => go(addMonths(at, 1))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg></button>
      </div>
      <div ref={grid} role="grid" tabIndex={0} className={s.grid} aria-labelledby={`${id}-month`} aria-activedescendant={`${id}-${at}`} onKeyDown={onKeyDown}>
        <div role="row">{WEEKDAYS.map(w => <span key={w} role="columnheader" aria-label={w}>{w.slice(0, 2)}</span>)}</div>
        {Array.from({ length: cells.length / 7 }, (_, w) => (
          <div role="row" key={w}>
            {cells.slice(w * 7, w * 7 + 7).map((v, i) => (v === null ? <span key={i} role="gridcell"></span> : (
              <span key={i} id={`${id}-${v}`} role="gridcell" className={s.day} aria-label={say(v, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                aria-selected={v === value} aria-disabled={v < min || undefined} data-at={v === at || undefined}
                onClick={() => { if (v >= min) pick(v); }}>{Number(v.slice(8))}</span>
            )))}
          </div>
        ))}
      </div>
    </div>
  );
}
