'use client';

import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';

export default function TimeHeading() {
  return (
    <section className="text-center">
      <h1 className="font-primary text-primary text-5xl leading-tight font-medium text-shadow-md sm:text-6xl lg:text-7xl">
        <AnimatedText text="Time in Love" />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="px-2 py-4 text-lg text-slate-500 italic sm:text-xl md:max-w-2xl"
      >
        <span className="font-bold">A lifetime in love</span> is a collection of
        ordinary days made extraordinary by the person we choose to share them
        with.
      </motion.p>
    </section>
  );
}
