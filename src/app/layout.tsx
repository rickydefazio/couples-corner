import type { Metadata } from 'next';
import './globals.css';
import { Montserrat, Pacifico } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingHearts from '@/components/FloatingHearts';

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
  title: '50 More Years',
  description: 'Countdown to Freedom',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${pacifico.variable}`}>
      <body className="font-secondary antialiased">
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
          <FloatingHearts />
          <div className="py-12 md:py-20">
            <div className="container mx-auto max-w-5xl px-4">{children}</div>
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
