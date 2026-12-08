import type { CSSProperties } from 'react';

/** Reveal delay for a [data-r] element, in the units the CSS expects (see `--d` in the page styles). */
export const d = (n: number) => ({ '--d': n }) as CSSProperties;
