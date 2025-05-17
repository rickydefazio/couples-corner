'use client';

import PageContainer from '@/components/layout/PageContainer';
import Logo from '@/components/Logo';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

export default function NotFoundPage() {
  const { isSignedIn } = useUser();

  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <section className="flex flex-col items-center justify-center">
        <Logo />

        <h1 className="py-4 text-center text-5xl text-slate-900 text-shadow-md">
          Page Not Found
        </h1>
        <h2 className="text-primary-dark text-lg font-bold text-shadow-md">
          404
        </h2>
        <p className="max-w-2/3 py-6 text-center text-xl text-slate-600">
          It seems like the page you&apos;re looking for has wandered off on its
          own love adventure.
        </p>
        <Link
          href={isSignedIn ? '/dashboard' : '/'}
          className="bg-primary hover:bg-primary-dark flex max-w-xs items-center justify-center rounded-full px-8 py-3 text-center font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:outline active:scale-95 sm:mx-0"
        >
          Return to Home
        </Link>
      </section>
    </PageContainer>
  );
}
