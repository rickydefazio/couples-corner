'use client';

import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';

export default function PricingHeading() {
  return (
    <div className="text-center">
      <h1 className="font-primary text-primary py-4 text-5xl leading-normal font-medium text-shadow-md md:text-6xl">
        <AnimatedText text="Choose Your Love Plan" />
      </h1>
      <motion.p
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
            },
          },
        }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto max-w-2xl py-4 text-lg text-slate-500 sm:pb-6 md:text-xl"
      >
        Invest in your relationship journey, celebrate milestones, and
        strengthen your relationship with thoughtful challenges designed just
        for couples.
      </motion.p>
    </div>
  );
}
