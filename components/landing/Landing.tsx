'use client';

import { createCheckoutSession } from '@/app/_actions/createCheckoutSession';
import FAQ from '@/components/FAQ';
import FeatureGrid from '@/components/landing/FeatureGrid';
import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import PageContainer from '@/components/layout/PageContainer';

import TestimonialGrid from '@/components/TestimonialGrid';
import { type MomentType } from '@/lib/data/types';
import { CheckCircle, Loader2, StarIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useActionState } from 'react';

type CheckoutFormState = {
  success: boolean;
  message: string;
};

const INITIAL_STATE: CheckoutFormState = {
  success: false,
  message: '',
};

export default function Landing({
  featuredMoment,
}: {
  featuredMoment: MomentType;
}) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: CheckoutFormState, formData: FormData) => {
      try {
        await createCheckoutSession(formData);
        return { success: true, message: '' };
      } catch (error) {
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : 'Something went wrong. Please try again.',
        };
      }
    },
    INITIAL_STATE
  );

  return (
    <PageContainer className="py-20">
      <Hero featuredMoment={featuredMoment} />

      <Divider />

      {/* Features Section */}
      <section className="relative overflow-hidden py-24">
        <div className="relative z-10 container mx-auto px-4">
          <div className="mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="mb-8 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:text-4xl md:text-5xl">
                From{' '}
                <span className="text-slate-500/60 line-through">Routine</span>{' '}
                to <span className="text-primary underline">Romance</span>
              </h2>
              <p className="mx-auto max-w-2xl text-slate-500 sm:text-lg">
                Curated experiences to strength your relationship and create a
                habit of building in novelty.
              </p>
            </motion.div>
          </div>

          <FeatureGrid />
        </div>
      </section>

      <Divider />

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:mb-8 sm:text-4xl md:text-5xl"
          >
            Couples Are <span className="text-primary">Loving </span>It
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-1 sm:text-lg"
          >
            <div className="flex">
              <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
              <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
              <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
              <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
              <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
            </div>
            <p className="text-slate-500">4.9/5 from early users</p>
          </motion.div>
        </div>

        <TestimonialGrid />
      </section>

      <Divider />

      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl sm:text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-6 text-center text-4xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:mb-8 md:text-5xl"
            >
              <span className="text-primary">Simple</span> Pricing
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center text-lg text-slate-500"
            >
              <span className="font-bold">Start free</span>, add on when you&apos;re
              ready for more
            </motion.p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-slate-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-3xl font-semibold tracking-tight text-slate-900">
                Core Collection Access
              </h3>
              <p className="mt-6 text-base/7 text-slate-600">
                For couples who want to choose their own adventure
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="text-primary flex-none text-sm/6 font-semibold">
                  What’s included
                </h4>
                <div className="h-px flex-auto bg-slate-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm/6 text-slate-600 sm:grid-cols-2 sm:gap-6"
              >
                {[
                  'Instant lifetime access to all 30+ curated adventures',
                  'Filter by budget, duration, location, and time of day',
                ].map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckCircle
                      aria-hidden="true"
                      className="text-primary h-6 w-5 flex-none"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:shrink-0">
              <div className="relative h-full rounded-2xl bg-slate-50 py-10 text-center ring-1 ring-slate-900/5 ring-inset lg:flex lg:flex-col lg:justify-center lg:py-16">
                {/* Loading Overlay */}
                <AnimatePresence>
                  {isPending && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/95 backdrop-blur-sm"
                    >
                      <motion.div
                        className="flex flex-col items-center space-y-4"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          className="border-primary/20 border-t-primary h-8 w-8 rounded-full border-2"
                        />
                        <div className="text-center">
                          <h3 className="text-lg font-semibold text-slate-800">
                            Redirecting to Checkout...
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            Please wait while we prepare your purchase
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mx-auto max-w-xs px-8">
                  <p className="text-base font-semibold text-slate-600">
                    Pay once, own it forever
                  </p>
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-semibold tracking-tight text-slate-900">
                      $19.99
                    </span>
                    <span className="text-sm/6 font-semibold tracking-wide text-slate-600">
                      USD
                    </span>
                  </p>

                  {/* Error Message */}
                  <AnimatePresence>
                    {!state.success && state.message && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700"
                        role="alert"
                        aria-live="polite"
                      >
                        {state.message}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form action={formAction}>
                    <input type="hidden" name="price" value={1999} />
                    <input type="hidden" name="name" value="Core Collection" />
                    <input
                      type="hidden"
                      name="description"
                      value="Instant lifetime access to all 30+ curated adventures"
                    />
                    <button
                      type="submit"
                      disabled={isPending}
                      className="bg-primary focus-visible:outline-primary hover:bg-primary/90 mt-4 block w-full cursor-pointer rounded-md px-3 py-2 text-center text-sm font-semibold text-white shadow-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                      aria-describedby={
                        state.message ? 'error-message' : undefined
                      }
                    >
                      {isPending ? (
                        <div className="flex items-center justify-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Redirecting...</span>
                        </div>
                      ) : (
                        'Get Access'
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider />

      <LandingCTA />

      <FAQ />
    </PageContainer>
  );
}
