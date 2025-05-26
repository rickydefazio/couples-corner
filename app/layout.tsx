import { getCouple } from '@/app/actions/getCouple';
import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { MouseFollower } from '@/components/layout/MouseFollower';
import { CoupleProvider } from '@/contexts/CoupleContext';
import { ClerkProvider } from '@clerk/nextjs';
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
  description: '',
  icons: {
    icon: '/logo.png',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const couple = await getCouple();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${pacifico.variable} ${giveYouGlory.variable} ${loveLight.variable}`}
    >
      <ClerkProvider>
        <body
          className="font-secondary flex min-h-screen flex-col overflow-x-hidden text-slate-900 antialiased"
          suppressHydrationWarning
        >
          <MouseFollower />
          <Header />

          <main className="flex-grow bg-gradient-to-b from-white via-slate-50 to-white">
            <FloatingHearts />

            <CoupleProvider couple={couple}>{children}</CoupleProvider>
          </main>

          <Footer />
        </body>
      </ClerkProvider>
    </html>
  );
}
