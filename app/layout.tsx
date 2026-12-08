import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Official site uses Adobe "New Science" (licensed). Anek Latin is the open fallback JSW itself specifies; width axis gives the extended look. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- variable width axis isn't supported the same way by next/font */}
        <link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,100..800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
