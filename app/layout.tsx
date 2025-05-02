import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { RelationshipProvider } from '@/contexts/RelationshipContext';
import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import { Montserrat, Pacifico } from 'next/font/google';
import './globals.css';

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
    <html lang="en" className={`${montserrat.variable} ${pacifico.variable}`}>
      <ClerkProvider>
        <body
          className="font-secondary overflow-x-hidden text-gray-900 antialiased"
          suppressHydrationWarning
        >
          <Header />

          <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
            <div className="container mx-auto my-auto max-w-5xl px-4 py-20">
              <FloatingHearts />
              {/* TODO: get start date from DB */}
              <RelationshipProvider initialStartDate="2022-07-30">
                {children}
              </RelationshipProvider>
            </div>
          </main>

          <Footer />
        </body>
      </ClerkProvider>
    </html>
  );
}
