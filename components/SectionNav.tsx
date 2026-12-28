'use client';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';

export type NavSection = { id: string; label: string };

/** Scroll scale on the right edge: one mark per section, stretching out around the current scroll position, with an arrow on to the next section.
    Point at the scale (or slide a finger along it) to see section names; click or let go to jump there. */
export default function SectionNav({ sections }: { sections: NavSection[] }) {
  const [current, setCurrent] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);
  const [onDark, setOnDark] = useState(true); // the page opens on the dark hero photo
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ac = new AbortController();
    const els = sections.map(s => document.getElementById(s.id)).filter(el => el !== null);
    const marks = [...list.current!.querySelectorAll<HTMLElement>('i')];
    let raf = 0;
    const update = () => {
      raf = 0;
      // the current section is the last one whose top has passed 40% of the screen; pos adds how far through it we are
      const line = innerHeight * .4;
      const tops = els.map(el => el.getBoundingClientRect().top);
      const at = Math.max(tops.findLastIndex(top => top <= line), 0);
      const next = tops[at + 1];
      const pos = at + (next === undefined ? 0 : Math.min(Math.max((line - tops[at]) / (next - tops[at]), 0), 1));
      marks.forEach((m, i) => { m.style.transform = `scaleX(${.4 + .6 * Math.max(0, 1 - Math.abs(i - pos) / 2.5)})`; });
      setCurrent(at);
      setOnDark(els[0].getBoundingClientRect().bottom > innerHeight * .6); // about the middle of the scale
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', queue, { passive: true, signal: ac.signal });
    addEventListener('resize', queue, { signal: ac.signal });
    queue();
    return () => { ac.abort(); cancelAnimationFrame(raf); };
  }, [sections]);

  const markAt = (e: PointerEvent) => {
    const box = list.current!.getBoundingClientRect();
    return Math.min(Math.max(Math.floor((e.clientY - box.top) / box.height * sections.length), 0), sections.length - 1);
  };
  const last = current === sections.length - 1;
  const next = sections[last ? 0 : current + 1];

  return (
    <nav className="secnav" data-dark={onDark || undefined} data-top={current === 0 || undefined} aria-label="Sections on this page">
      <span className="secnav-word" aria-hidden="true">Scroll</span>
      <ol ref={list} style={{ '--n': sections.length } as CSSProperties}
        onPointerDown={e => setPeek(markAt(e))} onPointerMove={e => setPeek(markAt(e))}
        onPointerLeave={() => setPeek(null)} onPointerCancel={() => setPeek(null)}
        onPointerUp={e => {
          if (e.pointerType === 'mouse') return; // a mouse clicks the link itself
          list.current!.querySelectorAll('a')[markAt(e)].click();
          setPeek(null);
        }}>
        {sections.map((s, i) => (
          <li key={s.id} data-peek={i === peek || undefined}>
            <a href={`#${s.id}`} draggable={false} aria-current={i === current ? 'location' : undefined}><i></i><span>{s.label}</span></a>
          </li>
        ))}
      </ol>
      <a className="secnav-next" data-up={last || undefined} href={`#${next.id}`} aria-label={last ? 'Back to top' : `Next section: ${next.label}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6" /></svg>
      </a>
    </nav>
  );
}
