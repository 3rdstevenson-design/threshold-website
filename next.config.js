/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a local production build use its own folder (NEXT_DIST_DIR=.next-build) without disturbing a
  // running dev server. Unset on Vercel, so deploys use the default .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // The guide email attaches the PDF from public/guides (lib/email/start-sequence.ts), so the signup function must
  // ship with the file.
  experimental: {
    outputFileTracingIncludes: { '/api/guide': ['./public/guides/**/*'] },
  },
  // thresholdhp.com, the old address, forwards every page to the same page on larsstevenson.com (Lars, 2026-12-16;
  // the domain stays registered so it can host a Threshold site again later). /api and /guides stay served on the old
  // host: emails already sent carry its unsubscribe links and guide links, and the guide-signups Apps Script posts its
  // alerts there (apps-script/guide-signups/Code.gs, ALERT_URL). New emails fetch the guide PDF from larsstevenson.com
  // (lib/email/sheet-sequence.ts). permanent = 308, which Google treats as a 301.
  async redirects() {
    return [
      {
        source: '/:path((?!api/|guides/).*)',
        has: [{ type: 'host', value: '(?:www\\.)?thresholdhp\\.com' }],
        destination: 'https://www.larsstevenson.com/:path',
        permanent: true,
      },
    ]
  },
  // The guide PDF is delivered by email only; tell search engines never to index it.
  async headers() {
    return [{ source: '/guides/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
  },
}

module.exports = nextConfig
