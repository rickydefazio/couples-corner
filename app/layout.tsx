import { getRelationship } from '@/app/actions/getRelationship';
import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { RelationshipProvider } from '@/contexts/RelationshipContext';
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

const loveLight = Love_Light({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-love-light',
  display: 'swap',
});

const giveYouGlory = Give_You_Glory({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-give-you-glory',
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const relationship = await getRelationship();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${pacifico.variable} ${loveLight.variable} ${giveYouGlory.variable}`}
    >
      <ClerkProvider>
        <body
          className="font-secondary flex min-h-screen flex-col overflow-x-hidden text-slate-900 antialiased"
          suppressHydrationWarning
        >
          <Header />

          <main className="flex-grow bg-gradient-to-b from-white via-slate-50 to-white">
            <div className="container mx-auto max-w-5xl overflow-hidden px-4 py-20">
              <FloatingHearts />

              <RelationshipProvider relationship={relationship}>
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
