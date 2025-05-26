'use client';

import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';

export default function TimeHeading({ coupleName }: { coupleName: string }) {
  return (
    <section className="text-center">
      <h1 className="font-love text-5xl leading-tight text-slate-800 drop-shadow-lg text-shadow-lg sm:text-8xl">
        <AnimatedText text={coupleName} />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="p-2 text-lg text-slate-500 italic sm:text-xl md:max-w-2xl"
      >
        <span className="font-bold">A lifetime in love</span> is a collection of
        ordinary days made extraordinary by the person we choose to share them
        with.
      </motion.p>
    </section>
  );
}
