'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

import AnimatedText from '@/components/AnimatedText';
import Logo from '@/components/Logo';
import { ArrowRightIcon } from 'lucide-react';

export default function Hero() {
  return (
    <section className="overflow-hidden py-16 text-center">
      <div className="flex flex-col items-center pb-4 sm:pb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="pb-3 md:pb-4"
        >
          <Logo />
        </motion.div>

        <h1 className="font-primary text-primary text-5xl leading-tight text-shadow-md sm:text-6xl md:text-7xl">
          <AnimatedText text="Couples Corner" />
        </h1>
      </div>

      <h2 className="pb-4 text-3xl leading-tight text-slate-700 text-shadow-md sm:pb-6 sm:text-4xl lg:text-5xl">
        <AnimatedText
          text="Turning Moments Into Memories"
          animationVariant="typing"
        />
      </h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto max-w-2xl pb-8 text-lg text-slate-500 sm:pb-10 md:text-xl"
      >
        Break out of date night routine with carefully curated monthly
        experiences. Science shows that{' '}
        <span className="font-bold">novelty keeps relationships thriving</span>{' '}
        — we make it effortless.
      </motion.p>

      <div className="flex flex-col items-center justify-center gap-4">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link
            href="/sign-up"
            className="bg-primary hover:bg-primary-dark focus:ring-primary mx-auto flex h-full w-full items-center justify-center rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:outline-none active:scale-95 sm:text-xl"
          >
            Get This Month's Experience Free
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: 'easeInOut',
                repeatDelay: 2,
              }}
              className="ml-2"
            >
              <ArrowRightIcon size={20} />
            </motion.span>
          </Link>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-sm text-slate-500"
        >
          Join couples creating memories every month
        </motion.p>
      </div>
    </section>
  );
}
