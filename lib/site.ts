import type { Viewport } from 'next';

/** Viewport for the main pages (the legal pages don't extend under the notch). */
export const mainViewport: Viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ebeae6',
};
export const legalViewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ebeae6' };
