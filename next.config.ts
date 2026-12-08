import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // 85 keeps the photos visually identical to the original webp/jpg files.
    qualities: [85],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Same 7-day cache as before (netlify.toml repeats it for the Netlify CDN).
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=604800' }] },
    ];
  },
  async redirects() {
    // Old static-site URLs.
    return [
      { source: '/index.html', destination: '/', statusCode: 301 },
      { source: '/combat.html', destination: '/combat', statusCode: 301 },
      { source: '/about-us.html', destination: '/about-us', statusCode: 301 },
      { source: '/contact-us.html', destination: '/contact-us', statusCode: 301 },
      { source: '/privacy-policy.html', destination: '/privacy-policy', statusCode: 301 },
      { source: '/terms-and-conditions.html', destination: '/terms-and-conditions', statusCode: 301 },
    ];
  },
};

export default nextConfig;
