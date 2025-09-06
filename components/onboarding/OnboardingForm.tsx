'use client';

import {
  completeOnboarding,
  OnboardingFormState,
} from '@/app/_actions/completeOnboarding';
import PageContainer from '@/components/layout/PageContainer';
import Logo from '@/components/Logo';
import { useUser } from '@clerk/nextjs';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useState } from 'react';

export const INITIAL_STATE: OnboardingFormState = {
  success: false,
  message: '',
  coupleId: '',
};

export default function OnboardingForm() {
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
          console.log(
            'user?.publicMetadata.onboardingComplete',
            user?.publicMetadata.onboardingComplete
          );

          if (user) {
            await user.reload();
          }

          console.log(
            'user?.publicMetadata.onboardingComplete',
            user?.publicMetadata.onboardingComplete
          );

          router.push('/dashboard');
        } catch (error) {
          setIsNavigating(false);
          console.error('Error reloading user:', error);
        }
      };

      updateUserAndNavigate();
    }
  }, [
    state.success,
    router,
    user,
    isNavigating,
    user?.publicMetadata?.onboardingComplete,
  ]);

  return (
    <PageContainer className="px-4 py-6 sm:py-12 md:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-2xl"
      >
        <div className="relative rounded-xl border border-pink-100 bg-white p-6 py-12 shadow-lg md:p-10">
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
          <div className="mb-4 flex flex-col items-center">
            <Logo />
          </div>

          <div className="mb-10 text-center">
            <h2 className="font-primary text-primary mb-3 text-3xl leading-normal sm:text-4xl">
              One Last Step!
            </h2>
            <p className="mx-auto max-w-md text-sm text-slate-600 sm:text-base">
              Help us personalize your experience by sharing a few details about
              your relationship
            </p>
          </div>

          {state.message && !state.success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700"
            >
              <span className="mr-2 text-red-500">⚠️</span>
              {state.message}
            </motion.div>
          )}

          <form action={formAction} className="space-y-6">
            <div className="space-y-10">
              {/* Your First Name */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="form-group"
              >
                <label
                  htmlFor="firstName"
                  className="mb-3 block text-center text-base font-semibold text-slate-700 sm:text-lg"
                >
                  What&apos;s your first name?
                </label>
                <div className="relative flex flex-col items-center">
                  <div className="relative w-full max-w-md">
                    <span
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                      aria-hidden="true"
                    >
                      👋
                    </span>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="Your first name"
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border-2 border-slate-200 bg-gradient-to-r from-pink-50 to-rose-50 p-4 pl-12 text-slate-800 shadow-sm transition-all duration-200 hover:border-pink-300 focus:shadow-md focus:ring-2 focus:outline-none"
                      defaultValue={state.formData?.firstName}
                      required
                    />
                  </div>
                </div>
              </motion.div>

              {/* Partner's First Name */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="form-group"
              >
                <label
                  htmlFor="partnerFirstName"
                  className="mb-3 block text-center text-base font-semibold text-slate-700 sm:text-lg"
                >
                  What&apos;s your partner&apos;s first name?
                </label>
                <div className="relative flex flex-col items-center">
                  <div className="relative w-full max-w-md">
                    <span
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                      aria-hidden="true"
                    >
                      💕
                    </span>
                    <input
                      type="text"
                      id="partnerFirstName"
                      name="partnerFirstName"
                      placeholder="Your partner's first name"
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border-2 border-slate-200 bg-gradient-to-r from-rose-50 to-pink-50 p-4 pl-12 text-slate-800 shadow-sm transition-all duration-200 hover:border-pink-300 focus:shadow-md focus:ring-2 focus:outline-none"
                      defaultValue={state.formData?.partnerFirstName}
                      required
                    />
                  </div>
                </div>
              </motion.div>

              {/* Relationship Start Date */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="form-group"
              >
                <label
                  htmlFor="relationshipStartDate"
                  className="mb-3 block text-center text-base font-semibold text-slate-700 sm:text-lg"
                >
                  When did your relationship begin?
                </label>
                <div className="relative flex flex-col items-center">
                  <div className="relative w-full max-w-md">
                    <span
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                      aria-hidden="true"
                    >
                      📅
                    </span>
                    <input
                      type="date"
                      id="relationshipStartDate"
                      name="relationshipStartDate"
                      className="focus:border-primary focus:ring-primary w-full rounded-xl border-2 border-slate-200 bg-gradient-to-r from-pink-50 to-purple-50 p-4 pl-12 text-slate-800 shadow-sm transition-all duration-200 hover:border-pink-300 focus:shadow-md focus:ring-2 focus:outline-none"
                      max={today}
                      defaultValue={state.formData?.relationshipStartDate}
                      required
                    />
                  </div>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-3 rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-500"
                  >
                    💡 Don&apos;t worry, you can change this later!
                  </motion.span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center pt-6"
            >
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="from-primary hover:from-primary/90 group relative w-full max-w-sm cursor-pointer overflow-hidden rounded-xl bg-gradient-to-r to-rose-500 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:to-rose-500/90 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 md:mx-auto"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                      />
                      Creating your love story...
                    </>
                  ) : (
                    <>
                      Let&apos;s Begin!
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        ✨
                      </span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 group-hover:translate-x-[100%]" />
              </motion.button>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </PageContainer>
  );
}
