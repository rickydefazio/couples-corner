'use client';

import { ArrowRightIcon } from 'lucide-react';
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
      <div className="relative mx-auto max-w-5xl">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl sm:p-12 md:p-16">
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true, amount: 0.5 }}
              className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              <span className="text-white">Ready to </span>
              <span className="from-primary to-primary-light bg-gradient-to-r bg-clip-text text-transparent">
                Escape the Routine
              </span>
              <span className="text-white">?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true, amount: 0.5 }}
              className="mx-auto mb-8 max-w-2xl text-base text-slate-300 md:text-lg"
            >
              Join couples who&apos;ve discovered that novel experiences create
              lasting memories and stronger bonds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true, amount: 0.5 }}
              className="mx-auto flex w-fit flex-col justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
            >
              <Link
                href="/sign-up"
                className="bg-primary hover:bg-primary-dark group flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
              >
                Create Your Account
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 sm:text-sm"
            >
              <span>Less than 30 seconds</span>
              <span className="mx-2 text-cyan-400">•</span>
              <span>No credit card required</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
