import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Source_Code_Pro } from 'next/font/google';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { SITE_URL } from '@/lib/site';

const sourceCodeProFont = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-source-code-pro',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sourceCodeProFont.variable}>
      <body>
        <main className="font-sans bg-dracula-darker">{children}</main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
