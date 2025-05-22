'use client';

import { motion } from 'motion/react';

type HowItWorksProps = {
  ref: React.RefObject<HTMLElement | null>;
};

export default function HowItWorks({ ref }: HowItWorksProps) {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
      ref={ref}
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="font-primary text-primary mb-6 text-center text-3xl text-shadow-md sm:text-4xl md:text-5xl">
          How It Works
        </h2>

        <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
          Getting started is easy—here&apos;s how to begin making Moments that
          matter.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              1
            </div>
            <h3 className="mb-4 text-xl font-bold">Create Your Account</h3>
            <p className="text-slate-600">
              Sign up for free and create your profile with basic information
              about your relationship.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              2
            </div>
            <h3 className="mb-4 text-xl font-bold">Capture The Moment</h3>
            <p className="text-slate-600">
              Participate in the monthly Moment, or choose a side quest to
              enhance your relationship.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 border-primary/20 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              3
            </div>
            <h3 className="mb-4 text-xl font-bold">Start Making Memories</h3>
            <p className="text-slate-600">
              Each month, dive into a new Moment and create stories you&apos;ll
              look back on forever.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
