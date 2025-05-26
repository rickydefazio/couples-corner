'use client';

import { motion } from 'motion/react';

import Logo from '@/components/Logo';
import MomentCard from '@/components/moment/MomentCard';
import { coreCollection } from '@/data/coreCollection';
import { getDaysUntilNextMonth } from '@/lib/utils';
import { ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  const daysUntilNextMonth = getDaysUntilNextMonth();

  return (
    <section className="mb-8 overflow-hidden py-16 sm:mb-12">
      {/* Mobile/Tablet: Single column, center-aligned */}
      <div className="text-center lg:hidden">
        <div className="flex flex-col items-center pb-4 sm:pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="pb-3 md:pb-4"
          >
            <Logo />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="pb-4 text-4xl leading-tight text-slate-700 text-shadow-md sm:text-5xl lg:text-6xl"
          >
            Turning{' '}
            <span className="text-primary font-semibold drop-shadow-lg text-shadow-lg">
              Moments
            </span>{' '}
            Into{' '}
            <span className="text-primary font-semibold drop-shadow-lg text-shadow-lg">
              Memories
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mb-12 max-w-2xl text-lg text-slate-500 sm:mb-16 md:text-xl"
        >
          Break out of date night routine with carefully curated experiences.
          Science shows that{' '}
          <span className="font-bold">
            novelty keeps relationships thriving
          </span>{' '}
          — we provide the spark.
        </motion.p>

        <div className="mb-32 flex flex-col items-center justify-center gap-4 sm:mb-36">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-2"
          >
            <Link
              href="/sign-up"
              className="bg-primary hover:bg-primary-dark focus:ring-primary mx-auto flex h-full w-full items-center justify-center rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:outline-none active:scale-95 sm:text-xl"
            >
              Get Started Now{' '}
              <motion.span
                animate={{ x: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: 'easeInOut',
                  repeatDelay: 2,
                }}
                className="ml-2"
              >
                <ArrowRight size={20} />
              </motion.span>
            </Link>
          </motion.div>
          {/* Urgency Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="flex w-fit items-center justify-center rounded-full font-semibold text-cyan-700"
          >
            <span className="flex items-center justify-center">
              <Zap className="mr-2 h-4 w-4" fill="currentColor" />
            </span>
            <span className="text-sm sm:text-base">{`${daysUntilNextMonth} Days Left`}</span>
          </motion.div>
        </div>

        <div className="mx-auto max-w-xs flex-1 [@media(min-width:500px)]:max-w-none">
          <MomentCard moment={coreCollection[0]} />
        </div>
      </div>

      {/* Desktop: Two column layout */}
      <div className="hidden lg:block">
        <div className="px-4 md:px-6 xl:container">
          <div className="flex items-start gap-12 xl:gap-16">
            {/* Left Column - Hero Content */}
            <div className="flex-1 py-12 text-left">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="pb-3 md:pb-4"
              >
                <Logo />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="pb-4 text-4xl leading-tight text-slate-700 sm:text-5xl lg:text-6xl"
              >
                Turning{' '}
                <span className="text-primary font-semibold drop-shadow-lg text-shadow-lg">
                  Moments
                </span>{' '}
                Into{' '}
                <span className="text-primary font-semibold drop-shadow-lg text-shadow-lg">
                  Memories
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="max-w-2xl pb-8 text-lg text-slate-500 sm:pb-10 md:text-xl"
              >
                Break out of date night routine with carefully curated
                experiences. Science shows that{' '}
                <span className="font-bold">
                  novelty is what keeps relationships thriving
                </span>{' '}
                — we provide the spark.
              </motion.p>

              <div className="mb-8 flex flex-col gap-4">
                <div className="flex items-center gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <Link
                      href="/sign-up"
                      className="bg-primary hover:bg-primary-dark focus:ring-primary inline-flex h-full items-center justify-center rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:outline-none active:scale-95 sm:text-xl"
                    >
                      Get Started Now{' '}
                      <motion.span
                        animate={{ x: [0, 10, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.5,
                          ease: 'easeInOut',
                          repeatDelay: 2,
                        }}
                        className="ml-2"
                      >
                        <ArrowRight size={20} />
                      </motion.span>
                    </Link>
                  </motion.div>

                  {/* Urgency Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="flex w-fit items-center justify-center rounded-full font-semibold text-cyan-700"
                  >
                    <span className="flex items-center justify-center">
                      <Zap className="mr-2 h-4 w-4" fill="currentColor" />
                    </span>
                    <span className="text-sm sm:text-base">{`${daysUntilNextMonth} Days Left`}</span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Right Column - Moment Card */}
            <div className="flex-1">
              <MomentCard moment={coreCollection[0]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
