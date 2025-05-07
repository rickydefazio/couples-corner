'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export default function HowItWorks() {
  return (
    <motion.section
      id="how-it-works"
      className="py-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="font-primary text-primary mb-6 text-center text-3xl text-shadow-md md:text-4xl">
          How It Works
        </h2>

        <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
          Getting started with Couples Corner is easy. Follow these simple steps
          to begin your love journey.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              1
            </div>
            <h3 className="mb-4 text-xl font-bold">Create Your Account</h3>
            <p className="text-slate-600">
              Sign up for free and create your couple profile with basic
              information about your relationship.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              2
            </div>
            <h3 className="mb-4 text-xl font-bold">Add Your Milestones</h3>
            <p className="text-slate-600">
              Document your special moments, from your first date to your
              biggest achievements together.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 border-primary/20 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              3
            </div>
            <h3 className="mb-4 text-xl font-bold">Start Challenges</h3>
            <p className="text-slate-600">
              Explore our relationship challenges designed to bring you closer
              and create new memories together.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/sign-up"
            className="bg-primary hover:bg-primary-dark rounded-full px-8 py-3 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
