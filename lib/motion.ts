// Page behaviour shared by the main pages (was the inline <script> in each HTML file).
// Every init function takes an AbortSignal and cleans up after itself when it aborts.

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T & Element>(s)] as unknown as T[];

/** Reveal [data-r] elements as they scroll in; the hero heading's mask lines reveal straight away. */
export function initReveal(signal: AbortSignal, heroMasks: string) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: 0, rootMargin: '0px 0px 4% 0px' });
  $$('[data-r]').forEach(el => io.observe(el));
  const raf = requestAnimationFrame(() => $$(heroMasks).forEach(m => m.classList.add('show')));
  signal.addEventListener('abort', () => { io.disconnect(); cancelAnimationFrame(raf); });
}

/** Smooth, inertial scrolling for the mouse wheel / trackpad (touch and keyboard stay native),
 *  and in-page links glide to their section. */
export function initSmoothScroll(signal: AbortSignal) {
  const reduce = reducedMotion();
  const opts = { signal } as const;
  let cur = scrollY, tgt = scrollY, raf = 0;
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  function step() {
    cur += (tgt - cur) * .085;
    if (Math.abs(tgt - cur) < .4) cur = tgt;
    scrollTo({ top: cur, behavior: 'instant' });
    raf = cur !== tgt ? requestAnimationFrame(step) : 0;
  }
  function goTo(y: number) {
    tgt = clamp(y, 0, maxY());
    if (reduce) { scrollTo({ top: tgt, behavior: 'instant' }); cur = tgt; return; }
    if (!raf) raf = requestAnimationFrame(step);
  }
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    addEventListener('wheel', e => {
      if (e.ctrlKey) return;
      e.preventDefault();
      if (!raf) cur = tgt = scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      goTo(tgt + d);
    }, { passive: false, signal });
  }
  addEventListener('scroll', () => { if (!raf) cur = tgt = scrollY; }, { passive: true, signal });
  document.addEventListener('click', e => {
    const a = (e.target as Element).closest?.('a[href^="#"]');
    if (!a) return;
    const t = document.querySelector<HTMLElement>(a.getAttribute('href')!);
    if (!t) return;
    e.preventDefault();
    if (!raf) cur = tgt = scrollY;
    const header = document.querySelector<HTMLElement>('header')!;
    goTo(t.id === 'hero' ? 0 : t.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(t).paddingTop) - header.offsetHeight - 32);
  }, opts);
  signal.addEventListener('abort', () => cancelAnimationFrame(raf));
}

/** Runs `render` on scroll, resize and window load (and once now). */
export function onScrollRender(signal: AbortSignal, render: () => void, { load = true } = {}) {
  addEventListener('scroll', render, { passive: true, signal });
  addEventListener('resize', render, { signal });
  if (load) addEventListener('load', render, { signal });
  render();
}

/** Home: hero fades as you scroll; each section's content drifts gently as it passes the centre of the screen. */
export function initHomeScenes(signal: AbortSignal) {
  const reduce = reducedMotion();
  const heroSec = document.getElementById('hero')!;
  const scenes = $$('main section:not(#hero):not(#close) > .in');
  scenes.forEach(el => el.classList.add('scene-in'));
  const deep = () => !reduce && innerWidth > 900;
  onScrollRender(signal, () => {
    const vh = innerHeight;
    heroSec.style.setProperty('--hp', clamp(scrollY / (vh * .85)).toFixed(4));
    scenes.forEach(el => {
      if (!deep()) { el.style.transform = ''; el.style.opacity = ''; return; }
      const r = el.parentElement!.getBoundingClientRect();
      const d = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
      el.style.transform = `translate3d(0,${(d * 36).toFixed(1)}px,0)`;
      el.style.opacity = '';
    });
  });
}

/** Combat: the hero copy fades as you scroll. */
export function initHeroFade(signal: AbortSignal) {
  const heroSec = document.getElementById('hero')!;
  onScrollRender(signal, () => heroSec.style.setProperty('--hp', clamp(scrollY / (innerHeight * .85)).toFixed(4)));
}

/** Contact: the hero photo drifts as the hero scrolls away. */
export function initContactHero(signal: AbortSignal) {
  const reduce = reducedMotion();
  const cHero = document.getElementById('c-hero')!;
  onScrollRender(signal, () => {
    if (!reduce) cHero.style.setProperty('--cp', Math.min(1, scrollY / cHero.offsetHeight).toFixed(4));
  }, { load: false });
}

/** About: the pinned, scroll-driven scenes. */
export function initAboutScenes(signal: AbortSignal) {
  const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
  const heroStage = $('#hero').querySelector<HTMLElement>('.stage')!;
  const mani = $('#manifesto'), people = $('#people'), photo = $('#photo'), photoImg = photo.querySelector('img')!;
  const peopleCopy = $('#peopleCopy'), frameLabel = $('#frameLabel');
  const words = $$('#maniText .w');
  const cards = $$('.card');
  const prog = (el: HTMLElement) => {
    const r = el.getBoundingClientRect(), d = r.height - innerHeight;
    return d > 0 ? clamp(-r.top / d) : (r.top < 0 ? 1 : 0);
  };
  const render = () => {
    // hero
    heroStage.style.setProperty('--hp', clamp(scrollY / (innerHeight * .85)).toFixed(4));
    // manifesto words
    const mp = prog(mani), lit = Math.floor(clamp(mp * 1.4) * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
    // people: window opens to full bleed
    const pp = prog(people), open = clamp(pp / .55), ease = 1 - Math.pow(1 - open, 3);
    const iy = (1 - ease) * 22, ix = (1 - ease) * 28, rad = (1 - ease) * 18;
    photo.style.clipPath = `inset(${iy}% ${ix}% round ${rad}px)`;
    photoImg.style.transform = `scale(${1.22 - ease * .22}) translateY(${(pp - .5) * -3}%)`;
    frameLabel.style.opacity = String(clamp(1 - open * 2.5));
    peopleCopy.classList.toggle('show', pp > .4);
    // values: earlier cards recede as the next one stacks on top
    cards.forEach((c, i) => {
      const nx = cards[i + 1];
      if (!nx) { c.style.transform = ''; c.style.filter = ''; return; }
      const r = nx.getBoundingClientRect(), k = clamp(1 - (r.top - innerHeight * .14) / (innerHeight * .6));
      c.style.transform = `scale(${1 - k * .06})`;
      c.style.filter = `brightness(${1 - k * .45})`;
    });
  };
  onScrollRender(signal, render);
  document.fonts?.ready.then(() => { if (!signal.aborted) render(); });

  // Hero copy fades out first, then the "Since 1932" paragraph fades in; one scroll position drives both.
  const m = $('#maniText'), hc = $('#hero .hero-copy');
  let t = 0;
  const u = () => {
    t = 0;
    const v = innerHeight, start = v * .85 / 2.5;
    hc.style.opacity = Math.max(0, 1 - scrollY / start).toFixed(3);
    m.style.opacity = Math.min(1, Math.max(0, (scrollY - start) / (v * .15))).toFixed(3);
  };
  addEventListener('scroll', () => { if (!t) t = requestAnimationFrame(u); }, { passive: true, signal });
  addEventListener('resize', u, { signal });
  u();
  signal.addEventListener('abort', () => cancelAnimationFrame(t));
}
