'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

export type NavSection = { id: string; label: string };

/** Section menu on the right edge: a slim pill whose dot follows the scroll, opening into the list of sections on hover, tap or keyboard. */
export default function SectionNav({ sections }: { sections: NavSection[] }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(sections[0].id);
  const [onDark, setOnDark] = useState(true); // the page opens on the dark hero photo
  const nav = useRef<HTMLElement>(null);
  const dot = useRef<HTMLElement>(null);

  useEffect(() => {
    const ac = new AbortController();
    const els = sections.map(s => document.getElementById(s.id)).filter(el => el !== null);
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      dot.current!.style.transform = `translateY(${max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) * 100 : 0}%)`;
      // the current section is the last one whose top has passed 40% of the screen
      const at = els.filter(el => el.getBoundingClientRect().top <= innerHeight * .4).at(-1) ?? els[0];
      setCurrent(at.id);
      setOnDark(els[0].getBoundingClientRect().bottom > innerHeight / 2);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', queue, { passive: true, signal: ac.signal });
    addEventListener('resize', queue, { signal: ac.signal });
    queue();
    return () => { ac.abort(); cancelAnimationFrame(raf); };
  }, [sections]);

  // close on Escape or a tap elsewhere
  useEffect(() => {
    if (!open) return;
    const ac = new AbortController();
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); }, { signal: ac.signal });
    addEventListener('pointerdown', e => { if (!nav.current!.contains(e.target as Node)) setOpen(false); }, { signal: ac.signal });
    return () => ac.abort();
  }, [open]);

  return (
    <nav ref={nav} className="secnav" data-open={open || undefined} data-dark={onDark || undefined} aria-label="Sections on this page"
      style={{ '--n': sections.length } as CSSProperties}
      onPointerLeave={e => { if (e.pointerType === 'mouse') setOpen(false); }}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" className="secnav-pill" aria-expanded={open} aria-controls="secnav-list" aria-label="Show page sections"
        onPointerEnter={e => { if (e.pointerType === 'mouse') setOpen(true); }} onClick={() => setOpen(true)}>
        <span className="line"><i ref={dot}></i></span>
      </button>
      <ol id="secnav-list" className="secnav-list wide" inert={!open} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
        {sections.map((s, i) => (
          <li key={s.id} style={{ '--i': i } as CSSProperties}>
            <a href={`#${s.id}`} aria-current={s.id === current ? 'location' : undefined} onClick={() => setOpen(false)}>{s.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
