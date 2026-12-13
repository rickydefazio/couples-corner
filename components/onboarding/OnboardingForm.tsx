'use client';

import {
  completeOnboarding,
  OnboardingFormState,
} from '@/app/_actions/completeOnboarding';
import PageContainer from '@/components/layout/PageContainer';
import Logo from '@/components/Logo';
import { useLocalDateBounds } from '@/hooks/useLocalDateBounds';
import { useUser } from '@clerk/nextjs';
import { motion } from 'motion/react';
import { useActionState } from 'react';

export const INITIAL_STATE: OnboardingFormState = {
  success: false,
  message: '',
  coupleId: '',
};

type FormState = OnboardingFormState & { refreshOnly?: boolean };

export default function OnboardingForm({
  hasProfile = false,
}: {
  hasProfile?: boolean;
}) {
  const { min: minStartDate, max: maxStartDate } = useLocalDateBounds(100);

  const { user } = useUser();

  const [state, formAction, isPending] = useActionState(
    async (previous: FormState, data: FormData): Promise<FormState> => {
      let result = previous;
      if (!previous.refreshOnly) {
        data.set('timeZone', Intl.DateTimeFormat().resolvedOptions().timeZone);
        try {
          result = await completeOnboarding(previous, data);
        } catch {
          return {
            ...INITIAL_STATE,
            message:
              'We lost the connection. Try again or reload to check what was saved.',
            resume: previous.resume,
            formData: {
              firstName: String(data.get('firstName') ?? ''),
              partnerFirstName: String(data.get('partnerFirstName') ?? ''),
              relationshipStartDate: String(
                data.get('relationshipStartDate') ?? ''
              ),
            },
          };
        }
        if (!result.success) return result;
      }

      try {
        if (!user) throw new Error('Session unavailable');
        await user.reload();
      } catch {
        return {
          ...INITIAL_STATE,
          message:
            'Setup is complete. Try again to refresh your session, or sign in again.',
          refreshOnly: true,
          resume: true,
        };
      }
      // A dashboard link may have prefetched a redirect before setup finished.
      // Request a fresh document with the refreshed Clerk session.
      window.location.replace('/dashboard');
      return { ...result, success: true, resume: true, refreshOnly: true };
    },
    INITIAL_STATE
  );
  const isNavigating = state.success;
  const isLoading = isPending || isNavigating;
  const resume = hasProfile || state.resume;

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
              {resume ? 'Finish setup' : 'One Last Step!'}
            </h2>
            <p className="mx-auto max-w-md text-sm text-slate-600 sm:text-base">
              {resume
                ? 'Your profile is saved. Continue with your existing details.'
                : 'Help us personalize your experience by sharing a few details about your relationship'}
            </p>
          </div>

          {state.message && !state.success && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700"
            >
              <span className="mr-2 text-red-500">⚠️</span>
              {state.message}
              <a href="/onboarding" className="mt-2 block underline">
                Reload setup
              </a>
            </motion.div>
          )}

          <form action={formAction} className="space-y-6">
            {resume && <input type="hidden" name="intent" value="resume" />}
            <fieldset
              className="space-y-10"
              disabled={isLoading || resume}
              hidden={resume}
            >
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
                      max={maxStartDate}
                      min={minStartDate}
                      defaultValue={state.formData?.relationshipStartDate}
                      required
                    />
                  </div>
                </div>
              </motion.div>
            </fieldset>

            {!resume && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex justify-center"
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-500"
                >
                  ⚠️ This information can&apos;t be changed later.
                </motion.span>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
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
                  ) : resume ? (
                    state.message && !state.success ? (
                      'Try again'
                    ) : (
                      'Continue to dashboard'
                    )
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
