'use client';

import PageContainer from '@/components/layout/PageContainer';
import Logo from '@/components/Logo';
import { useUser } from '@clerk/nextjs';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useState } from 'react';
import { completeOnboarding } from '../actions/completeOnboarding';
import { INITIAL_STATE } from './constants';

export default function OnboardingPage() {
  const today = new Date().toISOString().split('T')[0];
  const router = useRouter();
  const { user } = useUser();

  const [state, formAction, isPending] = useActionState(
    completeOnboarding,
    INITIAL_STATE
  );

  const [isNavigating, setIsNavigating] = useState(false);
  const isLoading = isPending || isNavigating;

  useEffect(() => {
    if (state.success && !isNavigating) {
      setIsNavigating(true);
      const updateUserAndNavigate = async () => {
        try {
          if (user) {
            await user.reload();
          }

          router.push('/dashboard');
        } catch (error) {
          setIsNavigating(false);
          console.error('Error reloading user:', error);
        }
      };

      updateUserAndNavigate();
    }
  }, [state.success, router, user, isNavigating]);

  return (
    <PageContainer className="px-4 py-6 sm:py-12 md:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-xl"
      >
        <div className="relative rounded-xl border border-pink-100 bg-white p-5 shadow-lg md:p-10">
          {/* Loading Overlay */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-white/95 backdrop-blur-sm"
            >
              <div className="relative">
                {/* Central Loading Content */}
                <div className="flex flex-col items-center space-y-4 pt-8">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="text-4xl"
                  >
                    <Logo />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                  >
                    <h3 className="font-primary text-primary text-lg font-semibold">
                      {isNavigating
                        ? 'Redirecting to Dashboard...'
                        : 'Enhancing Your Love Story...'}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {isNavigating
                        ? 'Taking you to your new dashboard'
                        : 'Just a moment while we set everything up'}
                    </p>
                  </motion.div>

                  {/* Animated Progress Dots */}
                  <div className="flex space-x-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="bg-primary h-2 w-2 rounded-full"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div className="mb-6 flex flex-col items-center md:mb-10">
            <Logo />
          </div>

          <h2 className="font-primary text-primary mb-6 flex items-center justify-center gap-2 text-center text-2xl leading-normal sm:text-3xl">
            Just One More Thing!
          </h2>

          {state.message && !state.success && (
            <div className="mb-6 rounded-md bg-red-50 p-4 text-red-700">
              {state.message}
            </div>
          )}

          <form action={formAction} className="space-y-10">
            <div className="space-y-7">
              <div className="form-group">
                <label
                  htmlFor="relationshipStartDate"
                  className="mb-4 block text-center text-lg font-semibold text-slate-700"
                  id="relationshipStartDateLabel"
                >
                  When did your relationship begin?
                </label>
                <div className="relative flex flex-col items-center">
                  <div className="relative w-full md:max-w-xs">
                    <span
                      className="absolute top-1/2 left-3 -translate-y-1/2 text-lg text-pink-400"
                      aria-hidden="true"
                    >
                      ♥️
                    </span>
                    <input
                      type="date"
                      id="relationshipStartDate"
                      name="relationshipStartDate"
                      className="focus:border-primary focus:ring-primary w-full rounded-lg border border-slate-300 bg-pink-50 p-3.5 pl-10 text-slate-800 shadow-md focus:ring-1 focus:outline-none"
                      max={today}
                      defaultValue={state.formData?.relationshipStartDate}
                      required
                    />
                  </div>
                  <span className="mt-2 text-xs text-slate-400">
                    Don't worry, you can change this later!
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-primary hover:bg-primary/90 w-full cursor-pointer rounded-lg px-6 py-4 font-medium text-white shadow-lg transition-all duration-200 md:mx-auto md:max-w-xs"
              >
                {isLoading ? 'Submitting...' : 'Submit'}
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </PageContainer>
  );
}
