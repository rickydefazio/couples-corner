import { hasCompletedOnboarding } from '@/lib/auth';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId, sessionClaims } = await auth();
  if (userId && !(await hasCompletedOnboarding(userId, sessionClaims))) {
    redirect('/onboarding');
  }
  return children;
}
