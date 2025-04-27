import type { Metadata } from 'next';
import { Montserrat, Pacifico } from 'next/font/google';
import './globals.css';

import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { RelationshipProvider } from '@/contexts/RelationshipContext';

import { ClerkProvider } from '@clerk/nextjs';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Couples Corner',
  description:
    'Track your love journey, celebrate milestones, and strengthen your relationship with thoughtful challenges designed just for couples.',
  icons: {
    icon: '/heart.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${montserrat.variable} ${pacifico.variable}`}>
        <body
          className="font-secondary overflow-x-hidden antialiased"
          suppressHydrationWarning
        >
          <Header />

          <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
            <FloatingHearts />

            <section className="container mx-auto max-w-5xl px-4 py-20">
              {/* TODO: get start date from DB */}
              <RelationshipProvider initialStartDate="2022-07-30">
                {children}
              </RelationshipProvider>
            </section>
          </main>

          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
