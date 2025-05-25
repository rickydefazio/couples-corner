import { getProfile } from '@/app/actions/getProfile';
import FloatingHearts from '@/components/layout/FloatingHearts';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { MouseFollower } from '@/components/layout/MouseFollower';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import { Give_You_Glory, Pacifico, Poppins } from 'next/font/google';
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
  const profile = await getProfile();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${pacifico.variable} ${giveYouGlory.variable}`}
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

            <ProfileProvider profile={profile}>{children}</ProfileProvider>
          </main>

          <Footer />
        </body>
      </ClerkProvider>
    </html>
  );
}
