'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

type NetInfo = { downlink?: number; saveData?: boolean; effectiveType?: string };

/** The home hero footage.
 *  1. Slow connection, data saver or reduced motion: show a still frame, never download the film.
 *  2. Otherwise wait for the page itself to finish loading, then fetch the film (lighter "sd" encode on
 *     phones/tablets or middling connections, "hd" on fast desktops; both 720p, the source is 720p).
 *  3. Only start playing once the browser expects to reach the end without stalling. */
export default function HeroFilm() {
  const vid = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState<string>();
  const [stillOnly, setStillOnly] = useState(false);
  const [showStill, setShowStill] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const net: NetInfo = (navigator as Navigator & { connection?: NetInfo }).connection || {};
    const small = innerWidth <= 900 || (!!net.downlink && net.downlink < 8);
    setStill(`url("/assets/jsw-film-still${small ? '-sd' : ''}.webp")`);
    if (reduce || net.saveData || /(^|-)2g$/.test(net.effectiveType || '')) {
      setShowStill(true);
      setStillOnly(true);
      return;
    }

    const v = vid.current!;
    const heroSec = v.closest('section')!;
    let heroVisible = true, filmReady = false, timer = 0;
    const play = () => {
      if (!filmReady) return;
      if (heroVisible && !document.hidden) v.play().catch(() => {}); else v.pause();
    };
    const start = () => {
      v.muted = true;
      v.src = `/assets/jsw-film-${small ? 'sd' : 'hd'}.mp4`;
      v.preload = 'auto';
      v.load();
      let shown = false;
      const go = () => { if (shown) return; shown = true; filmReady = true; setReady(true); play(); };
      v.addEventListener('canplaythrough', go, { once: true, signal });
      // a cautious browser may never report "can play through" on a slow link: show the still, start anyway after 8s
      timer = window.setTimeout(() => {
        if (shown) return;
        setShowStill(true);
        if (v.readyState >= 3) go(); else v.addEventListener('canplay', go, { once: true, signal });
      }, 8000);
    };
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true, signal });
    const io = new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; play(); });
    io.observe(heroSec);
    document.addEventListener('visibilitychange', play, { signal });
    return () => {
      ac.abort(); io.disconnect(); clearTimeout(timer);
      v.pause(); v.removeAttribute('src'); v.load();
    };
  }, []);

  return (
    <div className={showStill ? 'hero-video still' : 'hero-video'} aria-hidden="true" style={still ? ({ '--still': still } as CSSProperties) : undefined}>
      {!stillOnly && <video id="heroVid" ref={vid} className={ready ? 'ready' : undefined} muted loop playsInline preload="none"></video>}
    </div>
  );
}
