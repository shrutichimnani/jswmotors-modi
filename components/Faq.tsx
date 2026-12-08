'use client';
import { useRef, type ReactNode } from 'react';
import { d } from '@/lib/reveal';

export type FaqItem = { q: string; a: ReactNode };

/** Questions and answers; one answer open at a time. */
export default function Faq({ items }: { items: FaqItem[] }) {
  const list = useRef<HTMLDivElement>(null);
  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const open = e.currentTarget;
    if (!open.open) return;
    list.current!.querySelectorAll('details').forEach(o => { if (o !== open) o.open = false; });
  };
  return (
    <div className="qa" data-r="" style={d(200)} ref={list}>
      {items.map(it => (
        <details key={it.q} onToggle={onToggle}><summary>{it.q}<i></i></summary><div className="a">{it.a}</div></details>
      ))}
    </div>
  );
}
