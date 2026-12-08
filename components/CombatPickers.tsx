'use client';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { d } from '@/lib/reveal';

type Shot = { src: string; alt: string; w: number; h: number };
const SIZES = '(max-width: 1500px) 100vw, 1500px';
const HALF = '(max-width: 900px) 100vw, 50vw';

/** Once the picker is near, load the hidden photos too, so the first switch is instant. */
function useEagerNear() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver((es, o) => {
      if (es[0].isIntersecting) { el.querySelectorAll('img').forEach(im => { im.loading = 'eager'; }); o.disconnect(); }
    }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return box;
}

const COLOURS: (Shot & { name: string; c: string })[] = [
  { name: 'Nilgiri Green', c: '#7b8771', src: '/assets/combat/ext-nilgiri-green.webp', alt: 'JSW Combat in Nilgiri Green', w: 2000, h: 1126 },
  { name: 'Kinnaur Silver', c: '#b2b4b6', src: '/assets/combat/ext-kinnaur-silver.webp', alt: 'JSW Combat in Kinnaur Silver', w: 2000, h: 1126 },
  { name: 'Tawang White', c: '#eeede9', src: '/assets/combat/ext-tawang-white.webp', alt: 'JSW Combat in Tawang White', w: 2000, h: 1126 },
  { name: 'Arakan Black', c: '#1c1d1f', src: '/assets/combat/ext-arakan-black.webp', alt: 'JSW Combat in Arakan Black', w: 2000, h: 1126 },
  { name: 'Nubra Grey', c: '#5f6366', src: '/assets/combat/ext-nubra-grey.webp', alt: 'JSW Combat in Nubra Grey', w: 2000, h: 1126 },
];

/** Exterior colour picker: crossfades the photos. */
export function ColourPicker() {
  const [sel, setSel] = useState(0);
  const box = useEagerNear();
  return (
    <>
      <div className="paint" id="paint" data-r="" style={d(200)} ref={box}>
        {COLOURS.map((s, i) => (
          <Image key={s.src} className={i === sel ? 'on' : undefined} src={s.src} alt={s.alt} width={s.w} height={s.h} sizes={SIZES} quality={85} />
        ))}
      </div>
      <div className="swatches" role="group" aria-label="Exterior colour" data-r="" style={d(260)}>
        {COLOURS.map((s, i) => (
          <button key={s.name} className="sw" type="button" aria-pressed={i === sel} style={{ '--c': s.c } as CSSProperties} onClick={() => setSel(i)}><i></i>{s.name}</button>
        ))}
      </div>
    </>
  );
}

const TRIMS: (Shot & { name: string })[] = [
  { name: 'Black & Red', src: '/assets/combat/int-black-red.webp', alt: 'Combat cabin in black with red stitching, under the panoramic sunroof', w: 2000, h: 1125 },
  { name: 'Blue & White', src: '/assets/combat/int-blue-white.webp', alt: 'Combat cabin in blue and white', w: 2000, h: 1125 },
];

/** Interior trim picker. */
export function TrimPicker() {
  const [sel, setSel] = useState(0);
  const box = useEagerNear();
  return (
    <div>
      <div className="paint trim" id="trim" data-r="" style={d(200)} ref={box}>
        {TRIMS.map((s, i) => (
          <Image key={s.src} className={i === sel ? 'on' : undefined} src={s.src} alt={s.alt} width={s.w} height={s.h} sizes={HALF} quality={85} />
        ))}
      </div>
      <div className="seg" role="group" aria-label="Interior trim" data-r="" style={d(260)}>
        {TRIMS.map((s, i) => <button key={s.name} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>{s.name}</button>)}
      </div>
    </div>
  );
}
