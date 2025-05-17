'use client';

import { ArrowRightIcon, HeartPulseIcon } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function LandingCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden px-2 py-8 sm:py-12 md:py-16"
    >
      <div className="relative mx-auto max-w-4xl">
        <div className="to-primary/10 rounded-3xl bg-gradient-to-br from-white p-8 shadow-xl sm:p-12 md:p-16">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{
                scale: 1,
                opacity: 1,
                transition: { duration: 0.5 },
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              viewport={{ once: true, amount: 0.5 }}
              className="bg-primary-lightest/70 border-primary-lighter mx-auto mb-6 flex h-18 w-18 items-center justify-center rounded-full border-1"
            >
              <HeartPulseIcon className="text-primary h-10 w-10" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true, amount: 0.5 }}
              className="font-primary text-primary mb-6 text-3xl sm:text-4xl md:text-5xl"
            >
              Start Your Love Journey Today
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true, amount: 0.5 }}
              className="mb-8 text-base text-slate-600 md:text-lg"
            >
              Create lasting memories and strengthen your bond every day. Your
              relationship deserves a special place to grow and celebrate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true, amount: 0.5 }}
              className="flex flex-col justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
            >
              <Link
                href="/sign-up"
                className="bg-primary hover:bg-primary-dark group flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
              >
                Get Started Free
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: 'easeInOut',
                    repeatDelay: 2,
                  }}
                >
                  <ArrowRightIcon size={16} />
                </motion.span>
              </Link>

              <Link
                href="/pricing"
                className="border-primary text-primary hover:bg-primary/5 flex items-center justify-center rounded-full border px-6 py-3 font-bold transition hover:-translate-y-1 active:scale-95"
              >
                View Pricing
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-6 text-sm text-slate-500"
            >
              No credit card required for free plan • Setup takes less than 2
              minutes
            </motion.p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
