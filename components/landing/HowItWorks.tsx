'use client';

import { HeartPulse, Lightbulb, Repeat } from 'lucide-react';
import { motion } from 'motion/react';

export default function HowItWorks() {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="font-primary text-primary mb-6 text-center text-3xl text-shadow-md sm:text-4xl md:text-5xl">
          How It Works
        </h2>

        <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
          Here&apos;s how to begin creating moments that matter.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              <Lightbulb className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-xl font-bold">Get Monthly Inspiration</h3>
            <p className="text-slate-600">
              Receive a new, thoughtfully curated experience on the 1st of every
              month.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              <HeartPulse className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-xl font-bold">Capture The Moment</h3>
            <p className="text-slate-600">
              Follow the detailed guide with optional intimate extras for deeper
              connection.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-primary to-primary/10 border-primary/20 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-2xl font-bold shadow-md">
              <Repeat className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-xl font-bold">Build In Novelty</h3>
            <p className="text-slate-600">
              Expand your horizons with new experiences and memories.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
