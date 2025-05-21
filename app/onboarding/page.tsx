'use client';

import PageContainer from '@/components/layout/PageContainer';
import Logo from '@/components/Logo';
import { useUser } from '@clerk/nextjs';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';
import { completeOnboarding } from '../actions/completeOnboarding';
import { INITIAL_STATE, SHARED_ACTIVITIES } from './constants';

export default function OnboardingPage() {
  const today = new Date().toISOString().split('T')[0];
  const router = useRouter();
  const { user } = useUser();

  const [state, formAction, isPending] = useActionState(
    completeOnboarding,
    INITIAL_STATE
  );

  useEffect(() => {
    if (state.success) {
      const updateUserAndNavigate = async () => {
        if (user) {
          await user.reload();
        }
        router.push('/dashboard');
      };

      updateUserAndNavigate();
    }
  }, [state.success, router, user]);

  return (
    <PageContainer className="px-4 py-6 sm:py-12 md:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-3xl"
      >
        <div className="rounded-xl border border-pink-100 bg-white p-5 shadow-lg md:p-10">
          <div className="mb-6 flex justify-center md:mb-10">
            <Logo />
          </div>

          <h2 className="font-primary text-primary mb-3 text-center text-2xl leading-normal sm:text-3xl">
            Tell us about your relationship
          </h2>

          <p className="mb-8 text-center text-slate-600">
            This information helps us personalize your experience
          </p>

          {state.message && !state.success && (
            <div className="mb-6 rounded-md bg-red-50 p-4 text-red-700">
              {state.message}
            </div>
          )}

          <form action={formAction} className="space-y-10">
            <div className="space-y-7">
              <div className="form-group">
                <label
                  htmlFor="startDate"
                  className="mb-2.5 block text-base font-bold text-slate-700"
                >
                  Relationship Start Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    className="focus:border-primary focus:ring-primary w-full rounded-lg border border-slate-300 p-3.5 text-slate-800 shadow-sm focus:ring-1 focus:outline-none md:max-w-xs"
                    max={today}
                    defaultValue={state.formData?.startDate}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <fieldset className="mb-5">
                  <legend className="mb-3 block text-base font-bold text-slate-700">
                    Relationship Status
                  </legend>
                  <div className="flex flex-wrap gap-3">
                    {[
                      'Dating',
                      'Committed',
                      'Engaged',
                      'Married',
                      'Life Partners',
                    ].map((status) => (
                      <label
                        key={status}
                        className="relative flex cursor-pointer items-center"
                      >
                        <input
                          type="radio"
                          name="relationshipStatus"
                          value={status.toLowerCase()}
                          className="peer sr-only"
                          defaultChecked={
                            state.formData?.relationshipStatus ===
                            status.toLowerCase()
                          }
                          required
                        />
                        <div className="peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-focus:ring-primary/60 peer-focus:outline-primary/50 flex h-12 min-w-24 items-center justify-center rounded-full border-2 border-slate-200 px-4 font-medium text-slate-600 transition-all outline-none peer-focus:ring-2 peer-focus:outline-offset-2">
                          {status}
                        </div>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="form-group">
                <fieldset className="mb-5">
                  <legend className="mb-3 block text-base font-bold text-slate-700">
                    Children
                  </legend>
                  <div className="flex gap-3">
                    {['Yes', 'No'].map((option) => (
                      <label
                        key={option}
                        className="relative flex cursor-pointer items-center"
                      >
                        <input
                          type="radio"
                          name="hasChildren"
                          value={option === 'Yes' ? 'true' : 'false'}
                          className="peer sr-only"
                          defaultChecked={
                            String(state.formData?.hasChildren) ===
                            (option === 'Yes' ? 'true' : 'false')
                          }
                          required
                        />
                        <div className="peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-focus:ring-primary/60 peer-focus:outline-primary/50 flex h-12 min-w-20 items-center justify-center rounded-full border-2 border-slate-200 px-4 font-medium text-slate-600 transition-all outline-none peer-focus:ring-2 peer-focus:outline-offset-2">
                          {option}
                        </div>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="form-group pt-2">
                <fieldset>
                  <legend className="mb-4 block text-base font-bold text-slate-700">
                    Shared Activities
                  </legend>
                  <p className="mb-4 text-sm text-slate-500">
                    Select all that apply
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                    {SHARED_ACTIVITIES.map((activity) => (
                      <label
                        key={activity.name}
                        className="relative flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-slate-200 p-3 transition-all hover:bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          name="sharedActivities"
                          value={activity.name}
                          className="peer sr-only"
                          defaultChecked={state.formData?.sharedActivities.includes(
                            activity.name
                          )}
                        />
                        <span className="mb-2 text-2xl">{activity.icon}</span>
                        <span className="peer-checked:text-primary text-center text-sm peer-checked:font-medium">
                          {activity.name}
                        </span>
                        <div className="border-primary bg-primary/10 pointer-events-none absolute inset-0 rounded-lg border-2 opacity-0 transition-opacity peer-checked:opacity-100"></div>
                        <div className="peer-focus:ring-primary/60 absolute inset-0 rounded-lg opacity-0 ring-0 transition-opacity peer-focus:opacity-100 peer-focus:ring-2 peer-focus:ring-offset-2"></div>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="bg-primary hover:bg-primary/90 w-full cursor-pointer rounded-lg px-6 py-4 font-medium text-white shadow-sm transition-colors duration-200 hover:scale-105 active:scale-95 disabled:opacity-70 md:mx-auto md:max-w-xs"
              >
                {isPending ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </PageContainer>
  );
}
