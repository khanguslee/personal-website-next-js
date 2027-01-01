const isDev = process.env.NODE_ENV === 'development';
// Vercel injects its toolbar (served from vercel.live) into preview deployments.
const isPreview = process.env.VERCEL_ENV === 'preview';

const csp = {
  'default-src': ["'self'"],
  // 'unsafe-inline': Next.js emits inline scripts and styles, and a static page
  // has no per-request nonce to allow them with.
  // static.cloudflareinsights.com: Cloudflare injects its Web Analytics script.
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    'https://static.cloudflareinsights.com',
  ],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"],
};

if (isDev) {
  // React Refresh needs eval, and dev Analytics and Speed Insights load from
  // va.vercel-scripts.com.
  csp['script-src'].push("'unsafe-eval'", 'https://va.vercel-scripts.com');
  csp['connect-src'].push('ws:');
}

if (isPreview) {
  csp['script-src'].push('https://vercel.live');
  csp['style-src'].push('https://vercel.live');
  csp['img-src'].push('https://vercel.live', 'https://vercel.com', 'blob:');
  csp['font-src'].push('https://vercel.live', 'https://assets.vercel.com');
  csp['connect-src'].push('https://vercel.live', 'wss://ws-us3.pusher.com');
  csp['frame-src'] = ["'self'", 'https://vercel.live'];
}

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: Object.entries(csp)
      .map(([directive, sources]) => `${directive} ${sources.join(' ')}`)
      .join('; '),
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

module.exports = nextConfig;
