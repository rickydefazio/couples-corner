import type { Metadata } from 'next';
import './globals.css';
import { Montserrat, Pacifico } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-blue-100 px-4 py-20 sm:px-6 md:px-8 lg:px-16">
          <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-lg bg-white p-4 py-10 text-center shadow-lg sm:p-6 md:p-8 lg:p-10">
            {children}
          </div>
        </div>
        <Footer />
      </body>
    </html>
  );
}
