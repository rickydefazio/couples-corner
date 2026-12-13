import 'server-only';

import { auth, clerkClient } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { cache } from 'react';

// The session token can predate the metadata update. Share the fallback
// lookup across the page, layout and profile read during this render.
const readOnboardingStatus = cache(async (userId: string) => {
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  return user.id === userId && user.publicMetadata.onboardingComplete === true;
});

export async function hasCompletedOnboarding(
  userId: string,
  sessionClaims: CustomJwtSessionClaims | null
) {
  if (sessionClaims?.metadata?.onboardingComplete === true) return true;
  return readOnboardingStatus(userId);
}

export const requireOnboardedUser = cache(async () => {
  const { userId, sessionClaims } = await auth.protect();

  if (!(await hasCompletedOnboarding(userId, sessionClaims))) {
    redirect('/onboarding');
  }

  return userId;
});
