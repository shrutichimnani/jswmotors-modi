// Inline SVG icons used across the site.

/** Long arrow on solid buttons and the form submit button. */
export const ArrowLong = () => (
  <svg viewBox="0 0 30 11"><path d="M0 5.5h28M23 1l5 4.5-5 4.5" strokeWidth="1.2" /></svg>
);

/** Arrow on text CTAs ("Meet the Combat", "Read our story"). */
export const ArrowCta = () => (
  <svg viewBox="0 0 38 12"><path d="M0 6h36M31 1l5 5-5 5" strokeWidth="1.2" /></svg>
);

/** Diagonal "opens elsewhere" arrow (directions, external links). */
export const ArrowOut = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 20 4M8 4h12v12" /></svg>
);

export const SOCIAL = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/jswmotors_modi.thane?cnvx=dG9memxjNmYyZGh4&utm_source=qr',
    icon: <svg viewBox="0 0 24 24"><path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3ZM17 6a1.1 1.1 0 1 0 1.1 1.1A1.1 1.1 0 0 0 17 6Z" /><path d="M16 2H8a6 6 0 0 0-6 6v8a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6Zm4.3 14A4.3 4.3 0 0 1 16 20.3H8A4.3 4.3 0 0 1 3.7 16V8A4.3 4.3 0 0 1 8 3.7h8A4.3 4.3 0 0 1 20.3 8Z" /></svg>,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/jswmotors-modi-thane/',
    icon: <svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3Zm7 0h3.8v1.6h.1c.5-1 1.9-2 3.9-2 4.1 0 4.9 2.7 4.9 6.2V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4Z" /></svg>,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1KvKfsXPmi/?mibextid=wwXIfr',
    icon: <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" /></svg>,
  },
  {
    label: 'JSW Motors on YouTube',
    href: 'https://www.youtube.com/@jswmotorsindia',
    icon: <svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.7 3Z" /></svg>,
  },
];
