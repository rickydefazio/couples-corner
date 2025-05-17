'use client';

import PageContainer from '@/components/layout/PageContainer';
import { useUser } from '@clerk/nextjs';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { completeOnboarding } from './_action';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-primary hover:bg-primary/90 w-full rounded-md px-4 py-2 text-white disabled:opacity-70"
    >
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

export default function OnboardingPage() {
  const { user } = useUser();
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);

  const [startDate, setStartDate] = useState<string>('');

  const handleSubmit = async () => {
    setError(null);

    const { success, message } = await completeOnboarding(startDate);

    if (!success) {
      console.error(message);
      return;
    }

    await user?.reload();
    router.push('/dashboard');
  };

  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-md"
      >
        <div className="rounded-xl border border-pink-100 bg-white p-8 shadow-lg">
          <div className="mb-6 flex justify-center">
            <Heart />
          </div>

          <h2 className="font-primary text-primary mb-6 text-center text-3xl">
            When did your relationship begin?
          </h2>

          <p className="mb-8 text-center text-slate-600">
            This is an important date we&apos;ll use to track your journey
            together.
          </p>

          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          <form action={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="started_at"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Relationship Start Date
              </label>
              <input
                type="date"
                id="started_at"
                name="started_at"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="focus:border-primary focus:ring-primary w-full rounded-md border border-slate-300 p-2 shadow-sm focus:ring-1 focus:outline-none"
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <SubmitButton />
          </form>
        </div>
      </motion.div>
    </PageContainer>
  );
}
