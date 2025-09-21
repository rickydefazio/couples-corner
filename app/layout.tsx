import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { MouseFollower } from '@/components/layout/MouseFollower';
import { ClerkProvider } from '@clerk/nextjs';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';

import {
  Give_You_Glory,
  Love_Light,
  Pacifico,
  Poppins,
} from 'next/font/google';
import './globals.css';

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const giveYouGlory = Give_You_Glory({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-give-you-glory',
  display: 'swap',
});

const loveLight = Love_Light({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-love-light',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Couples Corner',
  description:
    'Break out of date night routine with carefully curated experiences. Science shows that novelty is what keeps relationships thriving — we provide the spark.',
  icons: {
    icon: '/logo.png',
  },
  keywords: [
    'couples activities',
    'date night ideas',
    'relationship building',
    'romantic experiences',
    'couple bonding',
    'relationship activities',
    'date ideas',
    'couples corner',
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${poppins.variable} ${pacifico.variable} ${giveYouGlory.variable} ${loveLight.variable}`}
      >
        <body
          className="font-secondary flex min-h-screen flex-col overflow-x-hidden text-slate-900 antialiased"
          suppressHydrationWarning
        >
          <MouseFollower />
          <Header />

          <main className="flex-grow bg-gradient-to-b from-white via-slate-50 to-white">
            <FloatingHearts />

            {children}
          </main>

          <Footer />

          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ClerkProvider>
  );
}
