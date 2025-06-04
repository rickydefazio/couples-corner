import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Onboarding | Couples Corner',
};

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sessionClaims } = await auth();

  if (sessionClaims?.metadata?.onboardingComplete === true) {
    redirect('/dashboard');
  }

  return <>{children}</>;
}
