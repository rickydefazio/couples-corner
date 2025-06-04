'use client';

import AnimatedText from '@/components/AnimatedText';
import TimeBoxContainer from '@/components/dashboard/TimeBoxContainer';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { motion } from 'motion/react';

export default function TimeTrackerCard() {
  const couple = useCoupleContext();

  // TODO: Place a loading indicator here?
  if (!couple) return 'Loading...';

  return (
    <div className="flex w-full justify-center">
      <div className="relative mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-white to-rose-50 p-8 shadow-lg sm:mb-16 md:mb-18 md:p-12 lg:mb-20 xl:mb-22">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-rose-100/50"></div>
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-rose-100/50"></div>

        <div className="relative flex flex-col items-center justify-center p-2">
          <section className="text-center">
            <h1 className="font-love text-5xl leading-tight text-slate-800 drop-shadow-lg text-shadow-lg sm:text-8xl">
              <AnimatedText text={couple?.coupleName ?? 'Time in Love'} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="p-2 text-slate-500 italic sm:text-lg md:max-w-2xl md:text-lg"
            >
              <span className="font-bold">A lifetime in love</span> is a
              collection of ordinary days made extraordinary by the person we
              choose to share them with.
            </motion.p>
          </section>

          <TimeBoxContainer
            relationshipStartDate={couple?.relationshipStartDate}
          />
        </div>
      </div>
    </div>
  );
}
