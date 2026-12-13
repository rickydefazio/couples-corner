import 'server-only';

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { cache } from 'react';

export const requireOnboardedUser = cache(async () => {
  const { userId, sessionClaims } = await auth.protect();

  if (!sessionClaims?.metadata?.onboardingComplete) {
    redirect('/onboarding');
  }

  return userId;
});
