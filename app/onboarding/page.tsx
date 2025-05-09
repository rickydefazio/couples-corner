'use client';

import { useUser } from '@clerk/nextjs';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { completeOnboarding } from './_actions';

export default function OnboardingPage() {
  const { user } = useUser();
  const router = useRouter();

  const handleSubmit = async () => {
    await completeOnboarding();
    await user?.reload();
    router.push('/dashboard');
  };

  const [startDate, setStartDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  return (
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
          This is an important date we'll use to track your journey together.
        </p>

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
              max={startDate}
              required
            />
          </div>

          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 w-full rounded-md px-4 py-2 text-white"
          >
            Submit
          </button>
        </form>
      </div>
    </motion.div>
  );
}
