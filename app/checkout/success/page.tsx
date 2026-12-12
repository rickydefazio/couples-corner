import { requireOnboardedUser } from '@/lib/auth';
import Link from 'next/link';

export default async function SuccessPage() {
  await requireOnboardedUser();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="mb-4 text-3xl font-bold text-green-500">
        Payment Successful!
      </h1>
      <p className="mb-6 text-lg">
        Thank you for your purchase. Your order is being processed.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">
        Return to Homepage
      </Link>
    </div>
  );
}
