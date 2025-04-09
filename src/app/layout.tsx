import type { Metadata } from 'next';
import './globals.css';
import { Montserrat, Pacifico } from 'next/font/google';
import Navigation from '@/components/Navigation';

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
        <Navigation />
        {children}
      </body>
    </html>
  );
}
