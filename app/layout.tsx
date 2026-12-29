import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './styles/contact-actions.css';
import './styles/theme-dark.css';
import { WhatsAppIcon } from '@/components/icons';
import SideDock from '@/components/SideDock';
import TestDriveDialog from '@/components/TestDriveDialog';
import CookieBanner from '@/components/CookieBanner';
import { CONSENT_KEY, consentState } from '@/lib/consent';
import { WHATSAPP } from '@/lib/locations';
import { THEME_SCRIPT } from '@/lib/theme';

const GTM_ID = 'GTM-PZ66J28J';
const GOOGLE_TAG = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', ${JSON.stringify(consentState('denied'))});
  try {
    if (localStorage.getItem('${CONSENT_KEY}') === 'granted') gtag('consent', 'update', ${JSON.stringify(consentState('granted'))});
  } catch (e) {}
  gtag('js', new Date());
  (function(d){
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
    d.head.appendChild(s);
  })(document);
`;

// Browser tab icon: the emblem with no background, white in dark mode and near-black in light mode.
// The apple icon keeps its tile, because iPhones fill see-through icons with black.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/icons/favicon-dark-mode.ico', sizes: 'any', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon.ico', sizes: 'any', media: '(prefers-color-scheme: light)' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Google tag: in the shared layout so every page gets it exactly once. Don't add it to individual pages.
            It loads gtm.js itself so the cookie choice is always set first: denied until the visitor accepts. */}
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Official site uses Adobe "New Science" (licensed). Anek Latin is the open fallback JSW itself specifies; width axis gives the extended look. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- variable width axis isn't supported the same way by next/font */}
        <link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,100..800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <SideDock />
        <a className="wa" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" aria-label={`Chat with us on WhatsApp, ${WHATSAPP.label}`}><WhatsAppIcon /></a>
        <CookieBanner />
        <TestDriveDialog />
      </body>
    </html>
  );
}
