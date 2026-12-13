import OnboardingForm from '@/components/onboarding/OnboardingForm';
import { hasCompletedOnboarding } from '@/lib/auth';
import { getOrCreateOnboardingProfileId } from '@/lib/supabase/onboarding';
import { auth } from '@clerk/nextjs/server';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Onboarding | Couples Corner',
};

export default async function OnboardingPage() {
  const { userId, sessionClaims } = await auth.protect();

  if (await hasCompletedOnboarding(userId, sessionClaims)) {
    redirect('/dashboard');
  }

  let profileId;
  try {
    profileId = await getOrCreateOnboardingProfileId(userId);
  } catch {
    return (
      <div className="relative mx-auto max-w-md px-4 py-16 text-center">
        <p role="alert">
          We couldn’t check whether you already have a profile.
        </p>
        <a
          href="/onboarding"
          className="text-primary mt-4 inline-block underline"
        >
          Try again
        </a>
      </div>
    );
  }
  return <OnboardingForm hasProfile={!!profileId} />;
}
