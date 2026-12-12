import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Onboarding | Couples Corner',
};

import OnboardingForm from '@/components/onboarding/OnboardingForm';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function OnboardingPage() {
  const { sessionClaims } = await auth.protect();

  if (sessionClaims?.metadata?.onboardingComplete === true) {
    redirect('/dashboard');
  }

  return <OnboardingForm />;
}
