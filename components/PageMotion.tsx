'use client';
import { useEffect } from 'react';
import { initAboutScenes, initContactHero, initHeroFade, initHomeScenes, initReveal, initSmoothScroll } from '@/lib/motion';

export type PageName = 'home' | 'combat' | 'about' | 'contact';

/** Reveal animations, smooth scrolling and each page's scroll-driven scenes. Renders nothing. */
export default function PageMotion({ page }: { page: PageName }) {
  useEffect(() => {
    const ac = new AbortController();
    const signal = ac.signal;
    initReveal(signal, page === 'contact' ? '#c-hero .mask' : '#hero .mask');
    initSmoothScroll(signal);
    if (page === 'home') initHomeScenes(signal);
    else if (page === 'combat') initHeroFade(signal);
    else if (page === 'about') initAboutScenes(signal);
    else initContactHero(signal);
    return () => ac.abort();
  }, [page]);
  return null;
}
