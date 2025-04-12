import type { Metadata } from 'next';
import './globals.css';
import { Montserrat, Pacifico } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
  display: 'swap'
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap'
});

export const metadata: Metadata = {
  title: '50 More Years',
  description: 'Countdown to Freedom'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${montserrat.variable} ${pacifico.variable}`}>
      <body className='antialiased'>
        <Header />
        <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-blue-100 py-20 px-4 sm:px-6 md:px-8 lg:px-16'>
          <div className='w-full max-w-5xl bg-white mx-auto p-4 sm:p-6 md:p-8 lg:p-10 shadow-lg relative text-center overflow-hidden rounded-lg'>
            {children}
          </div>
        </div>
        <Footer />
      </body>
    </html>
  );
}
