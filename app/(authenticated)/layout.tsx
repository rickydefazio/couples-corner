import { getCouple } from '@/app/_actions/getCouple';
import { CoupleProvider } from '@/contexts/CoupleContext';
import Link from 'next/link';

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const couple = await getCouple();

  if (!couple) {
    // This should never happen due to middleware, but if it does, it indicates a data integrity issue
    console.error(
      'Critical error: Authenticated user has no couple record. This indicates data corruption or a race condition.'
    );

    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-primary mb-4 text-2xl font-bold">
            Account Setup Error
          </h1>
          <p className="mb-6 max-w-2xl text-slate-600">
            There may have been an issue with your account setup. Please try
            signing out and completing onboarding again. If the issue persists,
            please contact support.
          </p>
          <Link
            href="/onboarding"
            className="bg-primary hover:bg-primary-dark rounded-lg px-6 py-2 text-white transition-colors"
          >
            Sign In Again
          </Link>
        </div>
      </div>
    );
  }

  return <CoupleProvider couple={couple}>{children}</CoupleProvider>;
}
